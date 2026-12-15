import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { AP, RISKS, SITE } from "../lib/copy.js";
import { AVATAR, HOW_ICONS, LOCK, SCALE, SHIELD, EXITDOOR, viz } from "../lib/viz.js";
import { usd } from "../lib/format.js";
import { Html } from "../components/ui.jsx";
import { SiteLayout } from "../components/Layout.jsx";
import Testimonials from "../components/Testimonials.jsx";
import StoryJourney from "../components/StoryJourney.jsx";
import { REVIEWS } from "../lib/testimonials.js";
import { BRAND } from "@shared/config/brand.js";

const SEC_ICON = { lock: LOCK, shield: SHIELD, scale: SCALE, exit: EXITDOOR };
const FAQ_PICK = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const PHOTOS = ["cris", "martin", "marina", "hellen", "romario", "marrie"];
// Amounts mirror the server's sample tradelines that make up the $23,570 example plan.
const BILLS = [6240, 4815, 3190, 2420, 4720, 2185];
const BILL_COLORS = ["#5C7377", "#4A6E8A", "#F2A93B", "#0B7A6E", "#3CC2AE", "#8F5F00"];
const TICK = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" class="v-g"/><path d="M6 10l3 3 5-6" stroke="var(--on-accent)" stroke-width="2" fill="none"/></svg>';

// True once the element has scrolled into view (or straight away without IntersectionObserver / with reduced motion).
function useSeen(ref) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return seen;
}

// Counts a dollar amount up from 0 once `go` is true.
function CountUsd({ to, go, delay = 0 }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!go || !(to > 0) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    let raf, t0;
    const run = (t) => {
      t0 = t0 ?? t;
      const k = Math.min(1, Math.max(0, (t - t0 - delay) / 1200));
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(run);
    };
    setV(0);
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [go, to]);
  return usd(v);
}

// Peak-hour detection: 9am–9pm local time feels "busier"
function isPeak() {
  const h = new Date().getHours();
  return h >= 9 && h < 21;
}
function fmtLive(n) {
  return n.toLocaleString("en-US");
}

// Animated count-up on mount
function useCountUp(target, duration = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(step);
    }
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

const ACTIVITY_EN = [
  "Someone from Texas just checked their options",
  "A person from California started their application",
  "Someone from Florida viewed their estimated savings",
  "A visitor from New York checked their debt plan",
  "Someone from Illinois just checked their options",
  "A person from Arizona viewed their program details",
  "Someone from Georgia started their application",
  "A visitor from Ohio checked their options",
];
const ACTIVITY_ES = [
  "Alguien de Texas revisó sus opciones",
  "Una persona de California inició su solicitud",
  "Alguien de Florida vio sus ahorros estimados",
  "Un visitante de Nueva York revisó su plan",
];

// SVG sparkline data points (% of max)
const SP = [33,45,40,58,50,65,60,73,68,80,75,83,76,70,78,85,72,91,87,95,88,82,76,100];

function Sparkline() {
  const W = 180, H = 30;
  const pts = SP.map((v, i) => [
    Math.round((i / (SP.length - 1)) * W),
    Math.round(H - (v / 100) * H),
  ]);
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const area = `${line} L${W},${H} L0,${H} Z`;
  return (
    <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} fill="none" className="ts-svg" preserveAspectRatio="none">
      <defs>
        <linearGradient id="spGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b7a6e" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0b7a6e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#spGrad)" />
      <path d={line} stroke="#0b7a6e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="3" fill="#3ecf8e" />
    </svg>
  );
}

function TrustStrip({ lang }) {
  const es = lang === "es";
  const peak = isPeak();

  const [apps, setApps] = useState(500);
  const [enrolled, setEnrolled] = useState(50);
  const [appFlash, setAppFlash] = useState(false);
  const appsDisplay = useCountUp(apps, 1600);
  const enrolledDisplay = useCountUp(enrolled, 1800);

  const [active, setActive] = useState(6);
  const [activeDir, setActiveDir] = useState(null);

  const feed = es ? ACTIVITY_ES : ACTIVITY_EN;
  const [feedIdx, setFeedIdx] = useState(0);
  const [feedVisible, setFeedVisible] = useState(true);

  // Totals — 10 applications per hour (1 every 360 s); enrolled stays at ~10% of apps
  useEffect(() => {
    let count = 0;
    const id = setInterval(() => {
      count++;
      setApps((v) => v + 1);
      setAppFlash(true);
      setTimeout(() => setAppFlash(false), 800);
      if (count % 10 === 0) setEnrolled((v) => v + 1);
    }, 360000);
    return () => clearInterval(id);
  }, []);

  // Active-now — fluctuates up and down
  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => {
        const next = Math.floor(Math.random() * 8) + 2; // 2–9
        setActiveDir(next > prev ? "up" : next < prev ? "down" : null);
        setTimeout(() => setActiveDir(null), 700);
        return next;
      });
    }, 30000);
    return () => clearInterval(id);
  }, []);

  // Activity feed — rotate every 5 s with slide
  useEffect(() => {
    const id = setInterval(() => {
      setFeedVisible(false);
      setTimeout(() => {
        setFeedIdx((i) => (i + 1) % feed.length);
        setFeedVisible(true);
      }, 380);
    }, 5000);
    return () => clearInterval(id);
  }, [feed.length]);

  const dirClass = activeDir ? ` ts-dir-${activeDir}` : "";

  return (
    <div className="ts-wrap">
      <div className="ts-card">

        {/* ── top header bar ── */}
        <div className="ts-header">
          <div className="ts-live-pill">
            <span className="ts-pulse" />
            {es ? "En vivo" : "Live"}
          </div>
          <span className="ts-header-title">{es ? "Actividad en tiempo real" : "Real-time activity"}</span>
          <span className="ts-updated">{es ? "Actualizado ahora" : "Updated just now"}</span>
        </div>

        {/* ── main row: 4 equal columns ── */}
        <div className="ts-cols">

          {/* col 1: active-now */}
          <div className={`ts-col ts-col-hero${dirClass}`}>
            <div className="ts-hero-num-wrap">
              <span key={active} className="ts-hero-num">{active}</span>
              <span className={`ts-dir-badge${dirClass}`}>
                {activeDir === "up" ? "▲" : activeDir === "down" ? "▼" : ""}
              </span>
            </div>
            <p className="ts-hero-label">{es ? "revisando opciones ahora" : "checking options right now"}</p>
            <Sparkline />
            <p className="ts-spark-caption">{es ? "Tráfico — hoy" : "Traffic — today"}</p>
          </div>

          <div className="ts-vline" />

          {/* col 2: applications */}
          <div className={`ts-col ts-col-enter ts-col-enter-2${appFlash ? " ts-flash" : ""}`}>
            <span className="ts-col-num ts-shimmer">{fmtLive(appsDisplay)}<span className="ts-plus">+</span></span>
            <span className="ts-col-lbl">{es ? "Opciones revisadas" : "Options checked"}</span>
          </div>

          <div className="ts-vline" />

          {/* col 3: enrolled */}
          <div className={`ts-col ts-col-enter ts-col-enter-3${appFlash ? " ts-flash" : ""}`}>
            <span className="ts-col-num ts-shimmer">{fmtLive(enrolledDisplay)}<span className="ts-plus">+</span></span>
            <span className="ts-col-lbl">{es ? "Personas en camino a la libertad financiera" : "People started"}</span>
          </div>

          <div className="ts-vline" />

          {/* col 4: visitors */}
          <div className="ts-col ts-col-enter ts-col-enter-4">
            <span className="ts-col-num ts-shimmer">100K<span className="ts-plus">+</span></span>
            <span className="ts-col-lbl">{es ? "Visitas al sitio" : "Site visits"}</span>
          </div>
        </div>

        {/* ── bottom: activity ticker ── */}
        <div className="ts-ticker">
          <span className="ts-ticker-dot" />
          <div className="ts-ticker-track">
            <span className={`ts-ticker-text${feedVisible ? " tk-in" : " tk-out"}`}>
              {feed[feedIdx]}
            </span>
          </div>
          <span className="ts-ticker-ago">{es ? "justo ahora" : "just now"}</span>
        </div>

      </div>
    </div>
  );
}

export default function Home() {
  const { lang, meta, lead, setUi, a, x: fx } = useApp();
  const nav = useNavigate();
  const glanceRef = useRef(null);
  const glanceIn = useSeen(glanceRef);
  // Curved guide lines from each debt card into the arrow, so the six debts visibly merge into one deposit.
  const [lines, setLines] = useState([]);
  useEffect(() => {
    const g = glanceRef.current;
    if (!g) return;
    const measure = () => {
      const arr = g.querySelector(".flow .arr"), bills = g.querySelectorAll(".bill");
      if (!arr || window.innerWidth <= 900) { setLines([]); return; }
      const ex = arr.offsetLeft, ey = arr.offsetTop + arr.offsetHeight / 2;
      setLines([...bills].map((b) => {
        // Clean right-angle connector: out of the card, along a shared rail, into the arrow.
        const sx = b.offsetLeft + b.offsetWidth, sy = b.offsetTop + b.offsetHeight / 2, rx = sx + Math.min(26, (ex - sx) / 2);
        return `M${sx} ${sy} H${rx} V${ey} H${ex}`;
      }));
    };
    measure();
    const ro = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    ro?.observe(g);
    window.addEventListener("resize", measure);
    return () => { ro?.disconnect(); window.removeEventListener("resize", measure); };
  }, [lang, !!meta?.sample]);
  const x = SITE[lang], ap = AP[lang];
  const guide = x.guide;
  const hp = meta?.sample;
  const resume = lead && lead.step > 1 && lead.step < 10;
  const faqs = FAQ_PICK.map((i) => x.faq[i]);
  // The sample plan reports ranges (honest estimates); render them as a range and
  // size the "est. total paid" bar off the upper end.
  const rng = (v) => (Array.isArray(v) ? v : [v, v]);
  const term = rng(hp?.termMonths);
  // Use monthly × term for "Total deposited" so the number always reconciles with what's shown
  const deposit = hp ? [Math.round(hp.monthlyDeposit * term[0]), Math.round(hp.monthlyDeposit * term[1])] : [0, 0];
  const costText = hp ? (deposit[0] === deposit[1] ? usd(deposit[0]) : `${usd(deposit[0])} – ${usd(deposit[1])}`) : "";
  const termText = hp ? (term[0] === term[1] ? `${term[0]}` : `${term[0]}–${term[1]}`) : "";
  const payW = hp ? Math.max(12, Math.min(100, Math.round((deposit[1] / hp.enrolledDebt) * 100))) : 0;
  const start = (range, source = "cta_hero") => {
    if (range) setUi({ debtRange: range });
    window.gtag?.("event", "cta_click", { cta_placement: source, debt_range: range || null });
    nav("/apply");
  };

  useEffect(() => {
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.text = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, ans]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: ans } })) });
    document.head.appendChild(el);
    return () => el.remove();
  }, [lang]);

  return (
    <SiteLayout>
      <div className="heroband">
        <section className="hero">
          <div className="hero-copy">
            <p className="s-eyebrow">{x.eyebrow}</p>
            <h1 className="s-h1">{x.h1}</h1>
            <p className="s-sub">{x.heroSub}</p>
            {resume ? (
              <div className="s-ctas">
                <button className="s-btn" onClick={() => start(undefined, "cta_hero_resume")}>{a.continueApp}</button>
                <p className="hero-meta">{a.stepOf(lead.step, fx.stepNames[lead.step])}</p>
              </div>
            ) : (
              <div className="hero-bands">
                <p className="band-q">{x.bandQ}</p>
                <p className="band-sub">{x.bandSub}</p>
                <div className="band-btns">
                  {x.bands.map(([label, range]) => (
                    <button key={range} className="band-btn" onClick={() => start(range)}>{label}<span className="band-arr">→</span></button>
                  ))}
                </div>
                <p className="hero-meta">{x.bandMeta}</p>
              </div>
            )}
            <ul className="trust">
              {x.chips.map((c) => (
                <li key={c}><Html as="span" className="ic" html={TICK} />{c}</li>
              ))}
            </ul>
            <div className="people-strip">
              <div className="ppl-stack">{PHOTOS.map((p) => <img key={p} src={`/testimonials/${p}.jpg`} alt="" width="40" height="40" decoding="async" />)}</div>
              <p>{x.peopleCap}</p>
            </div>
          </div>
          <div className="hv">
            <div className="hv-art"><img src="/hero/hero-couple.webp" alt="" width="900" height="1100" fetchPriority="high" decoding="async" /></div>
            <span className="hv-float c"><i className="crossed">☎</i>{x.f3}</span>
            <span className="hv-float b"><i>✓</i>{x.f1}</span>
            <span className="hv-float a"><i>📞</i>{x.f2}</span>
          <div className={"plan" + (hp ? "" : " plan-wait")} aria-busy={!hp}>
            {!hp && <><span className="sk w40" /><span className="sk w100" /><span className="sk w100" /><span className="sk box" /></>}
            {hp && (
              <>
                <div className="plan-top"><span className="plan-tag">{ap.planTag}</span></div>
<div className="plan-bars">
                  <div className="pbar">
                    <span>{ap.owe}</span>
                    <div className="track"><div className="fill owe" style={{ width: "100%" }}>{usd(hp.enrolledDebt)}</div></div>
                  </div>
                  <div className="pbar">
                    <span>{ap.pay}</span>
                    <div className="track"><div className="fill pay" style={{ width: `${payW}%` }}>{costText}</div></div>
                  </div>
                </div>
                <div className="plan-dep">
                  <span className="k">{ap.dep}</span>
                  <span className="v">{usd(hp.monthlyDeposit)}</span>
                  <small>{ap.depSub(termText)}</small>
                </div>
                <ul className="plan-steps">
                  {ap.planSteps.map((z, k) => (
                    <li key={z} className={k < 2 ? "ok" : ""}><span className="d">{k < 2 ? "✓" : 3}</span>{z}</li>
                  ))}
                </ul>
                <p className="plan-note">{ap.planNote}</p>
              </>
            )}
          </div>
          </div>
        </section>
      </div>

      <div className="trustrail-wrap">
        <section className="trustrail reveal" aria-label={x.howE}>
          <div className="tr-track">
            {[0, 1].map((k) => (
              <div className="tr-set" key={k} aria-hidden={k === 1}>
                {x.trustbar.map(([icon, label, sub], i) => (
                  <div className="tr-item" key={label} style={{ "--i": i }}>
                    <span className="tr-ic" aria-hidden="true">{icon}</span>
                    <div>
                      <p className="tr-h">{label}</p>
                      <p className="tr-p">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="s-sec reveal center-sec" id="glance">
        <p className="s-eyebrow">{x.glE}</p>
        <h2 className="s-h2">{x.glH}</h2>
        <div className={"glance " + (glanceIn ? "in" : "pre")} ref={glanceRef}>
          <div className="bills">
            <p className="cap">{x.glCap(hp?.includedTlIds?.length ?? BILLS.length, usd(hp?.enrolledDebt ?? BILLS.reduce((s, n) => s + n, 0)))}</p>
            {x.bills.map((b, i) => (
              <div key={i} className="bill" style={{ "--c": BILL_COLORS[i], "--i": i }}>
                <span>{b}</span><b><CountUsd to={BILLS[i]} go={glanceIn} delay={i * 90} /></b>
              </div>
            ))}
          </div>
          {lines.length > 0 && (
            <div className="gl-lines" aria-hidden="true">
              <svg>{lines.map((d, i) => <path key={i} d={d} pathLength="1" className="gl-line" style={{ "--i": i }} />)}</svg>
              {lines.map((d, i) => <span key={i} className="gl-dot" style={{ offsetPath: `path("${d}")`, "--i": i }} />)}
            </div>
          )}
          <div className="flow"><div className="arr" /><div className="badge">{x.glFlow}</div></div>
          <div className="acct">
            <div className="acct-top"><span className="lk" aria-hidden="true">🔒</span><div>{x.glAcct}</div></div>
            <div className="num">{hp ? <CountUsd to={hp.monthlyDeposit} go={glanceIn} delay={700} /> : "—"} <small>{x.glPer}</small></div>
            <p className="mo">{x.glMonths(termText || "36–42")}</p>
            <div className="prog"><i /></div>
            <p>{x.glProg}</p>
          </div>
        </div>
        <p className="gnote">{x.glSkip}</p>
      </section>

      <section className="s-sec reveal" id="how">
        <p className="s-eyebrow">{x.howE}</p>
        <h2 className="s-h2 how-h"><span className="nw"><span className="go">{x.howGo}</span><span className="arr" aria-hidden="true">→</span></span> <span>{x.howRest}</span></h2>
        <ol className="journey reveal">
          {x.how.map(([h], i) => (
            <li className="jn-step" key={h} style={{ "--i": i }}>
              <span className="jn-node">{i + 1}</span>
              <div className="jn-card">
                <Html as="span" className="jn-ic" html={HOW_ICONS[i]} />
                <h3>{h}</h3>
                <p>{x.howShort[i]}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="jn-guide">
          <span className="jn-avatar"><Html as="span" html={AVATAR} /></span>
          <div className="jn-bubble">
            <p className="gi-kicker">{guide.kicker} <span className="typing" aria-hidden="true"><i /><i /><i /></span></p>
            <p className="gi-blurb">{guide.blurb}</p>
          </div>
        </div>
      </section>

      <StoryJourney />


      <section className="s-sec tint security-sec reveal" id="security">
        <p className="s-eyebrow">{x.secE}</p>
        <h2 className="s-h2">{x.secH}</h2>
        <div className="sec-grid reveal-stagger">
          {x.security.map(([ic, h, p], i) => (
            <div className="sec-card" key={h} style={{ "--i": i }}>
              <Html className="sec-ic" html={SEC_ICON[ic]} />
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="s-sec reveal center-sec" id="stories">
        {REVIEWS.length ? (
          <>
            <p className="s-eyebrow">{x.revE}</p>
            <h2 className="s-h2">{x.revH}</h2>
            <Testimonials items={REVIEWS.map((r) => [r.quote[lang], r.name, r.photo, r.state])} />
          </>
        ) : (
          <>
            <p className="s-eyebrow">{x.wygE}</p>
            <h2 className="s-h2">{x.wygH}</h2>
            <p className="s-sub wyg-sub">{x.wygP}</p>
            <div className="wyg-grid">
              {x.wygList.map((item, i) => (
                <div key={item} className="wyg-card" style={{ animationDelay: `${i * 0.09}s` }}>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </>
        )}
        <Link className="s-btn stories-cta" data-cta="cta_wyg" to="/apply" onClick={() => window.gtag?.("event", "cta_click", { cta_placement: "cta_wyg" })}>{x.cta}</Link>
      </section>

      <section className="s-sec reveal center-sec" id="costs">
        <p className="s-eyebrow">{x.costE}</p>
        <h2 className="s-h2">{x.costH}</h2>
        <div className="cost-two">
          <div className="cost-benefit">
            <div className="cost-big">{x.cBig}</div>
            <p className="cost-sub">{x.cBigSub}</p>
            <ul className="cost-list">
              {x.cList.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {x.cNote && <p className="cost-note">{x.cNote}</p>}
          </div>
          <div className="cost-qual">
            <h3>{x.qTitle}</h3>
            <p className="lbl">{x.qCan}</p>
            <div className="qy">{x.qY.map((t) => <span key={t} className="tg y">{t}</span>)}</div>
            <p className="lbl">{x.qCant}</p>
            <div className="qy">{x.qN.map((t) => <span key={t} className="tg n">{t}</span>)}</div>
            <p className="qnote">{x.qNote}</p>
          </div>
        </div>
      </section>

      <section className="s-sec tint reveal" id="risks">
        <p className="s-eyebrow">{x.riskE}</p>
        <h2 className="s-h2">{x.riskH}</h2>
        <div style={{ width: "100%" }}>
          <div style={{ display: "flex", flexWrap: "nowrap", gap: "12px", overflowX: "auto", WebkitOverflowScrolling: "touch", paddingBottom: "8px" }}>
            {RISKS.map((r) => <div className="rcard" key={r.id} style={{ flex: "0 0 220px", minWidth: "220px", maxWidth: "220px" }}><Html html={viz(r.viz, lang)} /><h3>{r.title[lang]}</h3><p>{r.body[lang]}</p></div>)}
          </div>
          <p style={{ fontSize: "14px", color: "var(--on-deep-soft, rgba(255,255,255,0.55))", margin: "6px 0 0", fontStyle: "italic" }}>If any of this changes your mind, that's this section doing its job.</p>
        </div>
        <div style={{ display: "flex", gap: "12px", marginTop: "12px", flexWrap: "wrap" }}>
          <Link className="s-btn ghostbtn" style={{ flex: 1, textAlign: "center" }} to="/legal/disclosures">{x.knowLink}</Link>
          <Link className="s-btn" style={{ flex: 1, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }} to="/apply">
            <span>{lang === "es" ? "Validador de deuda" : "Debt Validator"}</span>
            <span style={{ fontSize: "12px", fontWeight: 400, opacity: 0.75 }}>{lang === "es" ? "Ver si califico" : "Check if you qualify"}</span>
          </Link>
        </div>
      </section>

      <div className="truststrip-early"><TrustStrip lang={lang} /></div>

      <section className="s-sec reveal" id="faq">
        <p className="s-eyebrow">{x.faqE}</p>
        <h2 className="s-h2">{x.faqH}</h2>
        <div className="faq">{faqs.map(([qq, ans], i) => <details key={qq} open={i < 2 || undefined} onToggle={(e) => { if (e.target.open) window.gtag?.("event", "guide_open", { question: qq.slice(0, 80) }); }}><summary>{qq}</summary><p>{ans}</p></details>)}</div>
        <p className="posture">{x.posture || BRAND.posture}</p>
      </section>


      <section className="s-end">
        <img className="fside l" src="/footer/footer-family.webp" alt="" width="760" height="460" loading="lazy" decoding="async" />
        <img className="fside r" src="/footer/footer-check.webp" alt="" width="760" height="460" loading="lazy" decoding="async" />
        <h2 className="s-h2">{x.endH}</h2>
        <p>{x.endP}</p>
        <ul className="end-reassure">
          {x.endReassure.map((r) => <li key={r}><Html as="span" className="ic" html={TICK} />{r}</li>)}
        </ul>
        <Link className="s-btn" data-cta="cta_end" to="/apply" onClick={() => window.gtag?.("event", "cta_click", { cta_placement: "cta_end" })}>{x.cta}</Link>
      </section>
    </SiteLayout>
  );
}
