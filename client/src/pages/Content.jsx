import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { SiteLayout } from "../components/Layout.jsx";
import { NotFound } from "./Legal.jsx";
import { BRAND } from "@shared/config/brand.js";
import { DISCLOSURES } from "@shared/config/disclosures.js";
import { CONSENTS } from "@shared/config/consents.js";
import { CONSENTS_ES, DISCLOSURES_ES } from "@shared/config/es.js";
import { OPTIONS, AUTOMATIC_STAY_NOTE } from "@shared/content/alternatives.js";
import { CLUSTERS, GUIDES, guideBySlug, guidesInCluster, relatedGuides } from "@shared/content/guides/index.js";
import { tocOf, readingMinutesOf, formatReviewDate } from "@shared/content/types.js";
import { allStateProfiles, stateProfile, GARNISHMENT_LABEL, STATE_LAW_CAVEAT } from "@shared/content/states.js";
import { HOW_PHASES, HOW_FAQS, ALT_FAQS, STATES_FAQS, buildStateFaqs, feeCapLabel, PAGE_META } from "@shared/content/pages.js";

function useMeta(title, description, path) {
  useEffect(() => {
    document.title = `${title} · ${BRAND.name}`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc && description) desc.setAttribute("content", description);
    // OG title/description per page
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", `${title} · ${BRAND.name}`);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) ogDesc.setAttribute("content", description);
    // Canonical + og:url per page
    const canonical = `https://${BRAND.domain}${path || ""}`;
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
    link.href = canonical;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", canonical);
  }, [title, description, path]);
}

const EnglishOnly = () => {
  const { lang } = useApp();
  return lang === "es" ? <p className="alert info">Esta página está en inglés por ahora. La solicitud y tu panel están en español.</p> : null;
};

export function FAQ({ items, title = "Questions" }) {
  return (
    <section className="c-sec">
      <h2>{title}</h2>
      <div className="faq one">{items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    </section>
  );
}

function CTA({ title, sub }) {
  const { lang } = useApp();
  const es = lang === "es";
  return (
    <section className="s-end c-end">
      <h2 className="s-h2">{title || (es ? "Ve tus opciones reales" : "See your real options")}</h2>
      <p>{sub || (es ? "Gratis. Sin compromiso. Nada marcado de antemano." : "Free to check. No obligation. Nothing pre-checked.")}</p>
      <div className="row-wrap center-row">
        <Link className="s-btn" to="/apply">{es ? "Comenzar la consulta" : "Start the check"}</Link>
        <Link className="s-btn ghostbtn-dark" to="/alternatives">{es ? "Comparar todas las opciones primero" : "Compare all options first"}</Link>
      </div>
    </section>
  );
}

const Posture = () => <p className="posture">{BRAND.posture}</p>;

// Renders typed article blocks. There is no raw-HTML path: the renderer owns the markup.
function Prose({ blocks }) {
  return blocks.map((b, i) => {
    switch (b.kind) {
      case "p": return <p key={i}>{b.text}</p>;
      case "h2": return <h2 key={i} id={b.id}>{b.text}</h2>;
      case "h3": return <h3 key={i}>{b.text}</h3>;
      case "ul": return <ul key={i}>{b.items.map((t, j) => <li key={j}>{t}</li>)}</ul>;
      case "ol": return <ol key={i}>{b.items.map((t, j) => <li key={j}>{t}</li>)}</ol>;
      case "note": return <div key={i} className={"note note-" + b.tone}>{b.title && <b>{b.title}</b>}{b.body.map((t, j) => <p key={j}>{t}</p>)}</div>;
      case "definition": return <p key={i} className="definition"><b>{b.term}.</b> {b.text}</p>;
      case "table":
        return (
          <figure key={i} className="tbl"><table>
            {b.caption && <caption>{b.caption}</caption>}
            <thead><tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody>
          </table></figure>
        );
      default: return null;
    }
  });
}

// ------------------------------------------------------------------ how it works
export function HowItWorks() {
  const m = PAGE_META.how;
  const { lang } = useApp();
  useMeta(m.title, m.description, "/how-it-works");
  useEffect(() => {
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.text = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: HOW_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
    document.head.appendChild(el);
    return () => el.remove();
  }, []);
  return (
    <SiteLayout>
      <article className="page doc content">
        <p className="s-eyebrow">{lang === "es" ? "Cómo funciona" : "How it works"}</p>
        <h1>{m.title}</h1>
        <p className="lede">{m.description}</p>
        <EnglishOnly />
        <Posture />
        <ol className="phase-list reveal-stagger">
          {HOW_PHASES.map((p) => {
            const [lead, ...rest] = p.body;
            const hasMore = rest.length > 0 || p.points.length > 0 || p.exit;
            return (
              <li key={p.n} className="card phase">
                <div className="row-between"><h2>{p.n}. {p.name}</h2><span className="chip c-info">{p.minutes}</span></div>
                <p>{lead}</p>
                {hasMore && (
                  <details className="more">
                    <summary>{lang === "es" ? "Qué ocurre en este paso" : "What happens in this step"}</summary>
                    <div className="more-body">
                      {rest.map((t, i) => <p key={i}>{t}</p>)}
                      {p.points.length > 0 && <ul>{p.points.map((t, i) => <li key={i}>{t}</li>)}</ul>}
                      {p.exit && <p className="note note-warn"><b>{lang === "es" ? "Dónde puede detenerse:" : "Where it can stop:"}</b> {p.exit}</p>}
                    </div>
                  </details>
                )}
              </li>
            );
          })}
        </ol>
        <FAQ items={HOW_FAQS} />
      </article>
      <CTA />
    </SiteLayout>
  );
}

// ------------------------------------------------------------------ alternatives
export function Alternatives() {
  const m = PAGE_META.alternatives;
  const { lang } = useApp();
  const es = lang === "es";
  useMeta(m.title, m.description, "/alternatives");
  const rows = es
    ? [["Qué es", "what"], ["Qué cuesta", "cost"], ["Crédito", "credit"]]
    : [["What it is", "what"], ["What it costs", "cost"], ["Credit", "credit"]];
  const moreRows = es
    ? [["Plazo", "timeline"], ["Suele convenir a", "suits"], ["La desventaja", "downside"], ["Dónde ir", "where"]]
    : [["Timeline", "timeline"], ["Tends to suit", "suits"], ["The downside", "downside"], ["Where to go", "where"]];
  return (
    <SiteLayout>
      <article className="page doc content wide">
        <p className="s-eyebrow">{es ? "Tus opciones" : "Your options"}</p>
        <h1>{m.title}</h1>
        <p className="lede">{m.description}</p>
        <EnglishOnly />
        <div className="note note-stop"><b>{es ? "La diferencia más importante" : "The one difference that matters most"}</b><p>{AUTOMATIC_STAY_NOTE}</p></div>
        <div className="opt-grid reveal-stagger">
          {OPTIONS.map((o, i) => (
            <section key={o.id} className="card opt" id={o.id}>
              <span className="chip c-info">{i + 1} {es ? "de" : "of"} {OPTIONS.length}</span>
              <h2>{o.name}</h2>
              <dl>{rows.map(([label, k]) => <div key={k}><dt>{label}</dt><dd>{o[k]}</dd></div>)}</dl>
              <details className="more">
                <summary>{es ? "Plazo, ventajas y desventajas, y dónde ir" : "Timeline, trade-offs and where to go"}</summary>
                <dl>{moreRows.map(([label, k]) => <div key={k}><dt>{label}</dt><dd>{o[k]}</dd></div>)}</dl>
              </details>
            </section>
          ))}
        </div>
        <FAQ items={ALT_FAQS} />
      </article>
      <CTA />
    </SiteLayout>
  );
}

// ------------------------------------------------------------------ guides
export function GuidesIndex() {
  const m = PAGE_META.guides;
  const { lang } = useApp();
  const es = lang === "es";
  useMeta(m.title, m.description, "/guides");
  return (
    <SiteLayout>
      <article className="page doc content">
        <p className="s-eyebrow">{es ? "Guías" : "Guides"}</p>
        <h1>{m.title}</h1>
        <p className="lede">{m.description}</p>
        <EnglishOnly />
        {CLUSTERS.map((c) => {
          const gs = guidesInCluster(c.id);
          if (!gs.length) return null;
          return (
            <section key={c.id} className="c-sec">
              <h2>{c.title}</h2>
              <p className="small">{c.blurb}</p>
              <div className="guide-grid reveal-stagger">
                {gs.map((g) => (
                  <Link key={g.slug} to={`/guides/${g.slug}`} className="card guide-card">
                    <h3>{g.title}</h3>
                    <p className="small">{g.summary}</p>
                    <span className="small">{readingMinutesOf(g)} {es ? "min de lectura · Revisado" : "min read · Reviewed"} {formatReviewDate(g.lastReviewedISO)}</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </article>
    </SiteLayout>
  );
}

function Byline({ g, lang }) {
  const es = lang === "es";
  return (
    <div className="byline">
      <p><b>{g.author.name}</b>, {g.author.role}{g.reviewedBy ? <> · {es ? "Revisado por" : "Reviewed by"} <b>{g.reviewedBy.name}</b>, {g.reviewedBy.role}</> : null}</p>
      <p className="small">{es ? "Publicado" : "Published"} {formatReviewDate(g.publishedISO)} · {es ? "Última revisión" : "Last reviewed"} {formatReviewDate(g.lastReviewedISO)} · {readingMinutesOf(g)} {es ? "min de lectura" : "min read"}</p>
    </div>
  );
}

export function GuidePage() {
  const { slug } = useParams();
  const { lang } = useApp();
  const es = lang === "es";
  const g = guideBySlug(slug);
  useMeta(g ? g.metaTitle : "Not found", g?.metaDescription, g ? `/guides/${g.slug}` : null);
  useEffect(() => {
    if (!g) return;
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.text = JSON.stringify([
      { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.metaDescription, datePublished: g.publishedISO, dateModified: g.lastReviewedISO, author: { "@type": "Person", name: g.author.name } },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ]);
    document.head.appendChild(el);
    return () => el.remove();
  }, [g]);
  if (!g) return <NotFound />;
  const toc = tocOf(g);
  const clusterTitle = CLUSTERS.find((c) => c.id === g.cluster)?.title;
  return (
    <SiteLayout>
      <article className="page doc content guide">
        <div className="guide-header">
          <nav className="crumbs"><Link to="/guides">{es ? "Guías" : "Guides"}</Link>{clusterTitle && <> / <span>{clusterTitle}</span></>}</nav>
          <h1>{g.title}</h1>
          <p className="lede">{g.summary}</p>
          <Byline g={g} lang={lang} />
          <div className="guide-trust-bar">
            <span>{es ? "Verificado" : "Fact-checked"}</span>
            <span>{es ? "Fuentes citadas" : "Sources cited"}</span>
            <span>{es ? "Revisado por experto" : "Expert reviewed"}</span>
          </div>
          <EnglishOnly />
        </div>
        <div className="guide-body">
          {toc.length > 2 && (
            <aside className="guide-sidebar">
              <nav className="guide-toc">
                <p className="gtoc-label">{es ? "En esta página" : "On this page"}</p>
                <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol>
              </nav>
            </aside>
          )}
          <div className="guide-main">
            <div className="prose"><Prose blocks={g.blocks} /></div>
            {g.faqs.length > 0 && <FAQ items={g.faqs} />}
            <section className="c-sec guide-sources">
              <h2>{es ? "Por qué podemos respaldar esta página" : "How we can stand behind this page"}</h2>
              <ul className="small">{g.substantiation.map((s, i) => <li key={i}>{s}</li>)}</ul>
              {g.sources.length > 0 && <><h3>{es ? "Fuentes" : "Sources"}</h3><ul className="small">{g.sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul></>}
            </section>
            <div className="guide-author-box">
              <div className="gab-avatar">{g.author.name.charAt(0)}</div>
              <div>
                <p className="gab-label">{es ? "Escrito por" : "Written by"}</p>
                <b className="gab-name">{g.author.name}</b>
                <p className="gab-role">{g.author.role}</p>
                <p className="small">{g.author.bio}</p>
              </div>
              {g.reviewedBy && (
                <>
                  <div className="gab-avatar gab-reviewer">{g.reviewedBy.name.charAt(0)}</div>
                  <div>
                    <p className="gab-label">{es ? "Revisado por" : "Reviewed by"}</p>
                    <b className="gab-name">{g.reviewedBy.name}</b>
                    <p className="gab-role">{g.reviewedBy.role}</p>
                    <p className="small">{g.reviewedBy.bio}</p>
                  </div>
                </>
              )}
            </div>
            {relatedGuides(g).length > 0 && (
              <section className="c-sec">
                <h2>{es ? "Leer a continuación" : "Read next"}</h2>
                <div className="guide-grid reveal-stagger">{relatedGuides(g).map((r) => <Link key={r.slug} to={`/guides/${r.slug}`} className="card guide-card"><h3>{r.title}</h3><p className="small">{r.summary}</p></Link>)}</div>
              </section>
            )}
            <Posture />
          </div>
        </div>
      </article>
      <CTA />
    </SiteLayout>
  );
}

// ------------------------------------------------------------------ states
export function StatesIndex() {
  const m = PAGE_META.states;
  const { lang } = useApp();
  const es = lang === "es";
  useMeta(m.title, m.description, "/states");
  const all = allStateProfiles();
  const open = all.filter((s) => s.open), closed = all.filter((s) => !s.open);
  const Grid = ({ list }) => (
    <div className="state-grid reveal-stagger">{list.map((s) => (
      <Link key={s.code} to={`/states/${s.code.toLowerCase()}`} className={"card state-card" + (s.open ? "" : " closed")}>
        <b>{s.name}</b>
        <span className="small">{s.open ? `${s.providers.length} ${es ? (s.providers.length === 1 ? "socio" : "socios") : (s.providers.length === 1 ? "partner" : "partners")} · ${es ? "tarifa" : "fee"} ${feeCapLabel(s)}` : (es ? "Sin socio en nuestro panel" : "No partner on our panel")}</span>
      </Link>
    ))}</div>
  );
  return (
    <SiteLayout>
      <article className="page doc content wide">
        <p className="s-eyebrow">{es ? "Por estado" : "By state"}</p>
        <h1>{m.title}</h1>
        <p className="lede">{m.description}</p>
        <EnglishOnly />
        <section className="c-sec"><h2>{es ? `Donde hay un socio con licencia disponible (${open.length})` : `Where a licensed partner is available (${open.length})`}</h2><Grid list={open} /></section>
        <section className="c-sec"><h2>{es ? `Donde no tenemos nada que ofrecer (${closed.length})` : `Where we have nothing to offer (${closed.length})`}</h2><p className="small">{es ? "Lo decimos aquí en lugar de recopilar tus datos. Cada página sigue explicando las reglas de tu estado." : "We say so here rather than collecting your details. Each page still explains your state's rules."}</p><Grid list={closed} /></section>
        <FAQ items={STATES_FAQS} />
      </article>
    </SiteLayout>
  );
}

export function StatePage() {
  const { code } = useParams();
  const { lang } = useApp();
  const es = lang === "es";
  const p = stateProfile(String(code || "").toUpperCase());
  useMeta(p ? `Debt settlement in ${p.name}` : "Not found", p ? `Whether a licensed partner serves ${p.name}, the fee cap, the limitation period on credit card debt and what a judgment can reach in ${p.name}.` : "", p ? `/states/${p.code.toLowerCase()}` : null);
  if (!p) return <NotFound />;
  const { name, facts, open, providers } = p;
  const garn = facts.wageGarnishment === "prohibited"
    ? `${name} does not permit wage garnishment for ordinary consumer debt, which makes a judgment less dangerous here than in most states. It is not harmless: a judgment can still reach your bank accounts and attach as a lien to property you own.`
    : facts.wageGarnishment === "stricter"
      ? `${name} permits wage garnishment after judgment but limits it more tightly than federal law. That reduces the monthly bite without removing the risk, and a bank levy or a property lien is still available to a judgment creditor.`
      : `${name} permits wage garnishment after judgment at the federal ceiling, which is the most exposed position. If you are considering stopping payments, this is the risk to weigh most heavily.`;
  const sol = facts.solYears <= 3 ? "at the short end of the national range" : facts.solYears >= 8 ? "at the long end of the national range" : "in the middle of the national range";
  return (
    <SiteLayout>
      <article className="page doc content">
        <nav className="crumbs"><Link to="/states">{es ? "Estados" : "States"}</Link> / <span>{name}</span></nav>
        <div className="row-wrap"><h1>{es ? `Liquidación de deudas en ${name}` : `Debt settlement in ${name}`}</h1><span className={"chip " + (open ? "c-good" : "c-warn")}>{open ? (es ? "Socio disponible" : "Partner available") : (es ? "No disponible" : "Not available")}</span></div>
        <EnglishOnly />
        {open ? (
          <div className="note note-info"><p>{es ? `Al menos un proveedor de nuestro panel tiene licencia para contratar con un residente de ${name}. La tarifa es ` : `At least one provider on our panel is licensed to contract with a ${name} resident. The fee is `}<b>{feeCapLabel(p)}</b>{es ? `, cobrada sobre la deuda que inscribes. Nada es pagadero hasta que se liquide una deuda, la hayas aceptado y hayas hecho un pago.` : `, charged on the debt you enroll rather than on anything a negotiation achieves. Nothing is payable until a debt has been settled, you have agreed to it and you have paid on it.`}</p></div>
        ) : (
          <div className="note note-stop"><b>{es ? "No hay ningún programa aquí para ti" : "There is no program here for you"}</b><p>{es ? `Ningún proveedor de nuestro panel tiene la licencia o registro requerido para ofrecer un programa de liquidación a un residente de ${name}. Te lo decimos aquí en lugar de recopilar tus datos.` : `No provider on our panel holds the licence or registration required to offer a settlement program to a ${name} resident. We tell you that here rather than collecting your details.`}</p>{facts.closedNote && <p>{facts.closedNote}</p>}<p>{es ? "El resto de esta página sigue siendo relevante para ti." : "The rest of this page still applies to you."}</p></div>
        )}
        <section className="c-sec">
          <h2>{es ? `Lo que la ley de ${name} significa para ti` : `What ${name} law means for you`}</h2>
          <figure className="tbl"><table><tbody>
            <tr><th scope="row">{es ? "Socio con licencia en nuestro panel" : "Licensed partner on our panel"}</th><td>{open ? `${es ? "Sí" : "Yes"} (${providers.length})` : "No"}</td></tr>
            <tr><th scope="row">{es ? "Límite de tarifa legal" : "Statutory fee cap"}</th><td>{feeCapLabel(p)}</td></tr>
            <tr><th scope="row">{es ? "Período de prescripción en una tarjeta impagada" : "Limitation period on an unpaid card"}</th><td>{es ? "Aproximadamente" : "About"} {facts.solYears} {es ? "años" : "years"}{facts.solNote ? ` — ${facts.solNote}` : ""}</td></tr>
            <tr><th scope="row">{es ? "Embargo de salario tras sentencia" : "Wage garnishment after judgment"}</th><td><b>{GARNISHMENT_LABEL[facts.wageGarnishment]}</b>. {facts.garnishmentNote}</td></tr>
            <tr><th scope="row">{es ? "Dónde se tramita una demanda de cobro" : "Where a collection suit is heard"}</th><td>{es ? "Normalmente en" : "Typically the"} {facts.court}.</td></tr>
            <tr><th scope="row">{es ? "Con quién verificar una licencia" : "Who to check a licence with"}</th><td>{facts.regulator}</td></tr>
          </tbody></table></figure>
          <p>{facts.context}</p>
          <div className="note note-warn"><p>{STATE_LAW_CAVEAT}</p></div>
        </section>
        <section className="c-sec">
          <h2>{es ? "En resumen" : "What that adds up to"}</h2>
          <ul>
            <li><b>{es ? "Exposición a demandas." : "Lawsuit exposure."}</b> {garn}</li>
            <li><b>{es ? "Deudas antiguas." : "Old debts."}</b> {es ? `Con aproximadamente ${facts.solYears} años, ${name} está ${sol}. En la mayoría de los estados un pago parcial o un reconocimiento escrito reinicia el reloj, así que verifica la fecha de última actividad antes de hacer un pago de buena voluntad en una cuenta antigua.` : `At about ${facts.solYears} years, ${name} sits ${sol}. In most states a partial payment or a written acknowledgement restarts the clock, so check the date of last activity before making a goodwill payment on an old account.`}</li>
          </ul>
        </section>
        {open && (
          <section className="c-sec">
            <h2>{es ? `Socios con licencia en ${name}` : `Partners licensed in ${name}`}</h2>
            <figure className="tbl"><table><thead><tr><th>{es ? "Proveedor (tu contraparte)" : "Provider (your counterparty)"}</th><th>{es ? "Administrador de cuenta" : "Account administrator"}</th><th className="r">{es ? "Tarifa que pagarías" : "Fee you'd pay"}</th></tr></thead>
              <tbody>{providers.map(({ provider, feePct }) => <tr key={provider.id}><td>{provider.legalName}</td><td>{provider.administrator}</td><td className="r">{Math.round(feePct * 100)}%</td></tr>)}</tbody></table></figure>
          </section>
        )}
        <FAQ items={buildStateFaqs(p)} />
        <Posture />
      </article>
      {open ? <CTA /> : <CTA title={es ? "Tus otras opciones" : "Your other options"} sub={es ? "Un consejero de crédito sin fines de lucro, un préstamo de consolidación o un abogado de quiebras puede ser una mejor opción." : "Nonprofit credit counselling, a consolidation loan or a bankruptcy attorney may fit better."} />}
    </SiteLayout>
  );
}

// ------------------------------------------------------------------ public disclosures
export function LegalDisclosures() {
  const m = PAGE_META.disclosures;
  useMeta(m.title, m.description, "/legal/disclosures");
  const { lang } = useApp();
  return (
    <SiteLayout>
      <article className="page doc content">
        <p className="s-eyebrow">{lang === "es" ? "Divulgaciones" : "Disclosures"}</p>
        <h1>{lang === "es" ? "Divulgaciones" : m.title}</h1>
        <p className="lede">{lang === "es" ? "Las cinco divulgaciones que se muestran dentro del proceso de inscripción, tomadas del mismo archivo de configuración para que la página pública y las pantallas del proceso no puedan decir cosas distintas." : m.description}</p>
        <p className="posture">{lang === "es" ? "Debtify es una plataforma tecnológica, no un proveedor de liquidación de deudas. Los programas son ofrecidos por empresas asociadas con licencia donde se requiere, que contratan contigo directamente." : BRAND.posture}</p>
        <p className="small">{lang === "es" ? "Estas son las cinco cosas que deberás leer y reconocer antes de unirte a un programa — una a la vez, cada una en su propia pantalla. El texto de abajo es exactamente lo que verás. Esto no es un resumen." : "These are the five things you'll be asked to read and acknowledge before you can join a program — one at a time, each on its own screen. The wording below is exactly what you'll see. Nothing here is a summary."}</p>
        {Object.values(DISCLOSURES).map((d) => {
          const t = lang === "es" ? { ...d, ...DISCLOSURES_ES[d.key] } : d;
          return (
            <section key={d.key} className="card c-card" id={d.key}>
              <h2>{t.title}</h2>
              {t.body.map((b, i) => <p key={i}>{b}</p>)}
              {t.acknowledgement && <p className="small"><b>{lang === "es" ? "Confirmas:" : "You confirm:"}</b> {t.acknowledgement}</p>}
              <p className="reg-meta">Version {d.version}{d.tsr ? ` · ${d.tsr}` : ""}{d.key === "credit_impact" ? (lang === "es" ? " · confirmado por una verificación de comprensión, no una casilla" : " · confirmed by a comprehension check, not a checkbox") : ""}</p>
            </section>
          );
        })}
        <p className="small">{lang === "es" ? "El texto anterior proviene de la misma fuente que usan las pantallas de inscripción, así que la página pública y las pantallas no pueden diferir. Cada versión se registra con una huella digital que se almacena junto con tu reconocimiento — quedando un registro permanente del texto exacto que se te mostró y cuándo." : "The text above is drawn from the same source the enrollment screens use, so the public page and the screens can't drift apart. Each version is recorded with a fingerprint, and that fingerprint is stored alongside your acknowledgement — so there's a permanent record of exactly which wording you were shown, and when."}</p>
        <p className="small">{lang === "es" ? "¿Preguntas?" : "Questions about any of this?"} <a href={`mailto:${BRAND.supportEmail}`}>{BRAND.supportEmail}</a></p>
        <section className="c-sec">
          <h2>{lang === "es" ? "Permisos que te pedimos" : "Permissions we ask for"}</h2>
          {CONSENTS.map((c) => {
            const t = lang === "es" ? CONSENTS_ES[c.key] : c;
            return <div key={c.key} className="card c-card"><b>{t.plain}</b> <span className={"chip " + (c.required ? "c-warn" : "c-good")}>{c.required ? (lang === "es" ? "obligatorio" : "required") : (lang === "es" ? "opcional" : "optional")}</span><p className="small">{t.legal}</p></div>;
          })}
        </section>
      </article>
    </SiteLayout>
  );
}
