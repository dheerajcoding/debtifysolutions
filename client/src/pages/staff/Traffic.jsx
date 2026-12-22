import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { Empty, Notice, PageHeader, Section, Stat, Stats, Table, int, pct } from "./ui.jsx";

// Website traffic from Google Analytics 4, plus contact forms from our own records.
const RANGES = [[1, "Today"], [7, "7 days"], [30, "30 days"], [90, "90 days"]];
const EVENTS = { page_view: "Page viewed", session_start: "Visit started", first_visit: "First visit", user_engagement: "Stayed on a page", scroll: "Scrolled to the bottom", click: "Clicked a link to another site", form_start: "Started a form", form_submit: "Form submit (automatic)", apply_step: "Moved to an application step", generate_lead: "Reached the contact form", apply_complete: "Finished the application", file_download: "Downloaded a file" };
const shortDay = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" });
const duration = (s) => `${Math.floor((s || 0) / 60)}m ${Math.round((s || 0) % 60)}s`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function DailyChart({ daily }) {
  const [on, setOn] = useState(null);
  const max = Math.max(...daily.map((d) => d.visitors));
  const best = daily.find((d) => d.visitors === max);
  const shown = on || best;
  if (!max) return <Empty title="No visitors recorded in this period" />;
  return (
    <>
      <p className="tr-read" aria-live="polite"><b>{int(shown.visitors)}</b> {shown.visitors === 1 ? "visitor" : "visitors"} · {shortDay(shown.date)}{!on && " (busiest day)"}</p>
      <div className={"tr-chart" + (daily.length > 31 ? " dense" : "")} onMouseLeave={() => setOn(null)}>
        {daily.map((d) => (
          <div key={d.date} className={"tr-col" + (on === d ? " on" : "")} onMouseEnter={() => setOn(d)} onClick={() => setOn(d)}>
            <i style={{ height: `${(d.visitors / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="tr-axis small"><span>{shortDay(daily[0].date)}</span><span>{shortDay(daily[daily.length - 1].date)}</span></div>
      <details><summary className="small">Show as a table</summary>
        <Table><thead><tr><th>Day</th><th className="r">Visitors</th></tr></thead>
          <tbody>{[...daily].reverse().map((d) => <tr key={d.date}><td>{shortDay(d.date)}</td><td className="r">{int(d.visitors)}</td></tr>)}</tbody></Table>
      </details>
    </>
  );
}

const List = ({ title, note, head, rows, cols, label = (n) => n, empty = "Nothing recorded yet." }) => (
  <Section title={title} note={note}>
    <Table>
      <thead><tr><th>{head}</th>{cols.map(([k, l]) => <th key={k} className="r">{l}</th>)}</tr></thead>
      <tbody>{rows.length ? rows.map((r) => <tr key={r.name}><td className="tr-name">{label(r.name)}</td>{cols.map(([k]) => <td key={k} className="r">{int(r[k])}</td>)}</tr>) : <tr><td colSpan={cols.length + 1} className="small">{empty}</td></tr>}</tbody>
    </Table>
  </Section>
);

const VISITS = [["sessions", "Visits"], ["activeUsers", "Visitors"]];
const PEOPLE = [["activeUsers", "Visitors"], ["sessions", "Visits"]];

export default function Traffic() {
  const [days, setDays] = useState(7);
  const [d, setD] = useState(null);
  const [err, setErr] = useState(null);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    let alive = true;
    const load = () => api.traffic(days).then((r) => alive && (setD(r), setErr(r.error || null))).catch((e) => alive && setErr(e.message)).finally(() => alive && setBusy(false));
    setBusy(true);
    load();
    const t = setInterval(load, 60000);
    return () => { alive = false; clearInterval(t); };
  }, [days]);

  const head = (
    <PageHeader
      title="Website traffic"
      sub="From Google Analytics. Counts only visitors who accepted cookies, so real traffic is higher. Recent hours can take a day or two to fill in."
      right={d?.configured !== false && <div className="tabs" role="group" aria-label="Period">{RANGES.map(([n, l]) => <button key={n} type="button" aria-pressed={days === n} onClick={() => setDays(n)}>{l}</button>)}</div>}
    />
  );

  if (d?.configured === false) return (
    <div className="stack">{head}
      <Notice title="Google Analytics is not connected yet">
        <p>Add these two settings to the server, then deploy again:</p>
        <ul>
          <li><code>GA_PROPERTY_ID</code>: the numeric Property ID from GA4 (Admin → Property details).</li>
          <li><code>GA_SERVICE_ACCOUNT_KEY</code>: the key of a Google Cloud service account that is a Viewer on that property.</li>
        </ul>
      </Notice>
    </div>
  );
  if (err) return <div className="stack">{head}<Notice tone="stop" title="Could not load website traffic">{err}</Notice></div>;
  if (!d) return <div className="stack">{head}<p className="small">Loading…</p></div>;

  const t = d.totals;
  return (
    <div className="stack">
      {head}
      <div className={"stack tr-body" + (busy ? " busy" : "")} aria-busy={busy}>
        <Section title="Overview">
          <Stats>
            <Stat label="On the site now" value={int(d.live)} sub="Last 30 minutes" />
            <Stat label="Visitors" value={int(t.activeUsers)} sub={`${int(t.newUsers)} new`} />
            <Stat label="Visits" value={int(t.sessions)} />
            <Stat label="Pages viewed" value={int(t.screenPageViews)} />
            <Stat label="Average visit" value={duration(t.averageSessionDuration)} />
            <Stat label="Engaged visits" value={pct(t.engagementRate, 0)} sub="Stayed 10+ seconds or viewed 2+ pages" />
          </Stats>
        </Section>

        <Section title="Leads from the website" note="These two use different sources, so don't divide one by the other.">
          <Stats>
            <Stat label="Reached the contact form" value={int(d.reachedContact)} sub="Google Analytics, accepted cookies only" />
            <Stat label="Submitted the contact form" value={int(d.formsSubmitted)} sub="Your own records, everyone" />
          </Stats>
        </Section>

        {d.daily.length > 1 && <Section title="Visitors per day"><DailyChart key={d.days} daily={d.daily} /></Section>}

        <div className="cols">
          <List title="Where visits come from" head="Channel" rows={d.channels} cols={VISITS} />
          <List title="Source and medium" head="Source / medium" rows={d.sources} cols={VISITS} />
        </div>
        <List title="Campaigns" note="Shows ads and links that carry a campaign name (utm_campaign)." head="Campaign" rows={d.campaigns} cols={VISITS} empty="No campaign visits yet." />
        <List title="Most viewed pages" head="Page" rows={d.pages} cols={[["screenPageViews", "Views"], ["activeUsers", "Visitors"]]} />
        <div className="cols">
          <List title="Countries" head="Country" rows={d.countries} cols={PEOPLE} />
          <List title="Cities" head="City" rows={d.cities} cols={PEOPLE} />
        </div>
        <div className="cols">
          <List title="Devices" head="Device" rows={d.devices} cols={PEOPLE} label={cap} />
          <List title="What visitors did" head="Action" rows={d.events} cols={[["eventCount", "Times"], ["totalUsers", "Visitors"]]} label={(n) => EVENTS[n] || n} />
        </div>
        <p className="small">Updated {new Date(d.updatedAt).toLocaleTimeString("en-US", { timeStyle: "short" })}, refreshed every 5 minutes. Days follow your Google Analytics time zone ({d.timeZone}).</p>
      </div>
    </div>
  );
}
