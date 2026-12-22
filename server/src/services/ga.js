import jwt from "jsonwebtoken";

// Reads website traffic from Google Analytics 4 (Data API) for the staff console.
// Read-only and aggregate: no visitor-level data comes back. Needs two settings:
//   GA_PROPERTY_ID          the numeric property ID (not the G-... tag ID)
//   GA_SERVICE_ACCOUNT_KEY  the service account's JSON key file, base64-encoded (raw one-line JSON also works)
const API = "https://analyticsdata.googleapis.com/v1beta";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
export const RANGES = [1, 7, 30, 90];

// Expected failures, worded for the person setting this up. Never includes the key.
class GaError extends Error {}

function config() {
  const property = (process.env.GA_PROPERTY_ID || "").trim();
  const raw = (process.env.GA_SERVICE_ACCOUNT_KEY || "").trim();
  if (!property || !raw) return null;
  if (!/^\d+$/.test(property)) throw new GaError("GA_PROPERTY_ID must be the numeric Property ID, not the G-... tag ID.");
  let key;
  try { key = JSON.parse(raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8")); } catch { /* handled below */ }
  if (!key?.client_email || !key?.private_key) throw new GaError("GA_SERVICE_ACCOUNT_KEY is not a valid service account key file.");
  return { property, email: key.client_email, privateKey: key.private_key };
}

async function google(url, options) {
  let res;
  try { res = await fetch(url, { ...options, signal: AbortSignal.timeout(15000) }); } catch { throw new GaError("Could not reach Google Analytics. It will try again shortly."); }
  const data = await res.json().catch(() => ({}));
  if (res.ok) return data;
  const msg = data.error?.message || data.error_description || "";
  console.error(`[ga] ${res.status} ${msg}`);
  if (/has not been used|is disabled/i.test(msg)) throw new GaError("The Google Analytics Data API is not turned on in your Google Cloud project.");
  if (res.status === 403) throw new GaError("Google refused access. Add the service account's email as a Viewer in GA4 (Admin → Property access management) and check GA_PROPERTY_ID.");
  if (res.status === 429) throw new GaError("Google Analytics request limit reached. It will try again shortly.");
  if (url === TOKEN_URL) throw new GaError("Google did not accept the service account key. Create a new key and update GA_SERVICE_ACCOUNT_KEY.");
  throw new GaError(`Google Analytics returned an error (${res.status}).`);
}

let token = { value: null, until: 0, email: null };
async function accessToken({ email, privateKey }) {
  if (token.value && token.email === email && Date.now() < token.until) return token.value;
  let assertion;
  try {
    assertion = jwt.sign({ scope: "https://www.googleapis.com/auth/analytics.readonly" }, privateKey, { algorithm: "RS256", issuer: email, audience: TOKEN_URL, expiresIn: 3600 });
  } catch { throw new GaError("GA_SERVICE_ACCOUNT_KEY is not a valid service account key file."); }
  const r = await google(TOKEN_URL, { method: "POST", body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }) });
  token = { value: r.access_token, until: Date.now() + (r.expires_in - 120) * 1000, email };
  return token.value;
}

async function report(cfg, method, body) {
  const auth = await accessToken(cfg);
  return google(`${API}/properties/${cfg.property}:${method}`, { method: "POST", headers: { authorization: `Bearer ${auth}`, "content-type": "application/json" }, body: JSON.stringify(body) });
}

// [{ dimensionValues, metricValues }] → [{ name, <metric>: number }]
const rows = (r) => (r?.rows || []).map((row) => ({
  name: (row.dimensionValues || []).map((d) => d.value).join(" / "),
  ...Object.fromEntries((r.metricHeaders || []).map((h, i) => [h.name, Number(row.metricValues[i].value) || 0])),
}));

const table = (dimensions, metrics, limit = 10) => ({
  dimensions: dimensions.map((name) => ({ name })),
  metrics: metrics.map((name) => ({ name })),
  orderBys: [{ metric: { metricName: metrics[0] }, desc: true }],
  limit,
});

export const dayIn = (timeZone, date) => new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);

async function fetchTraffic(cfg, days) {
  const dateRanges = [{ startDate: days === 1 ? "today" : `${days - 1}daysAgo`, endDate: "today" }];
  // One batch holds at most five reports.
  const batch = (requests) => report(cfg, "batchRunReports", { requests: requests.map((q) => ({ ...q, dateRanges })) }).then((r) => r.reports || []);
  const [a, b] = await Promise.all([
    batch([
      { metrics: ["activeUsers", "newUsers", "sessions", "screenPageViews", "engagementRate", "averageSessionDuration"].map((name) => ({ name })) },
      { ...table(["date"], ["activeUsers"], days), orderBys: [{ dimension: { dimensionName: "date" } }] },
      table(["sessionDefaultChannelGroup"], ["sessions", "activeUsers"]),
      table(["sessionSource", "sessionMedium"], ["sessions", "activeUsers"]),
      table(["sessionCampaignName"], ["sessions", "activeUsers"]),
    ]),
    batch([
      table(["pagePath"], ["screenPageViews", "activeUsers"], 15),
      table(["country"], ["activeUsers", "sessions"]),
      table(["city"], ["activeUsers", "sessions"]),
      table(["deviceCategory"], ["activeUsers", "sessions"]),
      table(["eventName"], ["eventCount", "totalUsers"], 20),
    ]),
  ]);
  const timeZone = a[0]?.metadata?.timeZone || "UTC";
  // Google leaves out days with no visitors; put them back as zeros.
  const seen = new Map(rows(a[1]).map((r) => [r.name, r.activeUsers]));
  const today = Date.parse(dayIn(timeZone, new Date()) + "T00:00:00Z");
  const daily = Array.from({ length: days }, (_, i) => {
    const date = new Date(today - (days - 1 - i) * 864e5).toISOString().slice(0, 10);
    return { date, visitors: seen.get(date.replace(/-/g, "")) || 0 };
  });
  const events = rows(b[4]);
  return {
    timeZone, since: daily[0].date, totals: rows(a[0])[0] || {}, daily,
    channels: rows(a[2]), sources: rows(a[3]), campaigns: rows(a[4]).filter((r) => !/^\((not set|direct|organic|referral)\)$/.test(r.name)),
    pages: rows(b[0]), countries: rows(b[1]), cities: rows(b[2]), devices: rows(b[3]), events,
    reachedContact: events.find((e) => e.name === "generate_lead")?.totalUsers || 0,
    updatedAt: new Date().toISOString(),
  };
}

const fetchLive = async (cfg) => rows(await report(cfg, "runRealtimeReport", { metrics: [{ name: "activeUsers" }], minuteRanges: [{ startMinutesAgo: 29, endMinutesAgo: 0 }] }))[0]?.activeUsers || 0;

// Google limits how often reports can be asked for, so answers are shared between staff for a while.
const cache = new Map();
function cached(key, ttl, load) {
  const hit = cache.get(key);
  if (hit && Date.now() < hit.until) return hit.value;
  const entry = { until: Date.now() + ttl, value: load() };
  entry.value.catch(() => { entry.until = Math.min(entry.until, Date.now() + 20000); });
  cache.set(key, entry);
  return entry.value;
}

export async function traffic(days) {
  try {
    const cfg = config();
    if (!cfg) return { configured: false };
    const [data, live] = await Promise.all([
      cached(`${cfg.property}:${days}`, 5 * 60000, () => fetchTraffic(cfg, days)),
      cached(`${cfg.property}:live`, 45000, () => fetchLive(cfg)),
    ]);
    return { configured: true, days, live, ...data };
  } catch (e) {
    if (e instanceof GaError) return { configured: true, error: e.message };
    throw e;
  }
}
