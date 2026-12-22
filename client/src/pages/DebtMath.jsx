import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { SiteLayout } from "../components/Layout.jsx";

const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");
const MAX_MONTHS = 1200;

// Month-by-month payoff. Minimum = 1% of the balance plus that month's interest, $35 floor.
export function payoff(balance, apr, mode, fixed, extra) {
  const rate = apr / 100 / 12;
  let b = balance, months = 0, paid = 0;
  while (b > 0.005 && months < MAX_MONTHS) {
    const interest = b * rate;
    const due = (mode === "min" ? Math.max(b * 0.01 + interest, 35) : fixed) + extra;
    if (due <= interest) return null;
    const pay = Math.min(due, b + interest);
    b = b + interest - pay;
    paid += pay;
    months++;
  }
  return months >= MAX_MONTHS ? null : { months, paid, interest: paid - balance };
}

const C = {
  en: {
    title: "Debt Math: credit card payoff calculator", eyebrow: "Debt Math · free, no sign-up",
    h1: "How long will your card debt actually take?", sub: "Most people have never run this number. It takes thirty seconds, and there's nothing to sign up for.",
    bal: "Balance", apr: "Interest rate (APR)", aprHint: "It's on your statement. The US card average sits around 22–24%.",
    mode: "What do you pay each month?", min: "The minimum", fixed: "A set amount", pay: "Monthly payment",
    time: "Time to clear the balance", total: "Total you pay", interest: "Of that, interest",
    enter: "Enter a balance and payment to see your result.",
    neverH: "At that payment the balance never clears.", never: "The monthly payment is at or below the interest being charged, so the debt doesn't shrink. Try a higher amount.",
    boostH: "What if you paid a little more?", boostL: "Extra each month", drag: "Drag to add to the monthly payment.",
    boost: (extra, time, sooner, saved) => <>Paying <b>{extra} more</b> a month clears it in <b>{time}</b>, {sooner} sooner, and saves <b className="dm-save">{saved}</b> in interest.</>,
    span: (m) => {
      const y = Math.floor(m / 12), r = m % 12;
      if (!y) return `${r} month${r === 1 ? "" : "s"}`;
      return r ? `${y} yr ${r} mo` : `${y} year${y === 1 ? "" : "s"}`;
    },
    cta: "See your options in about five minutes →",
    note: "This is arithmetic, not advice. It assumes a fixed interest rate, no new spending on the card and no fees. The minimum payment is modelled the common US way: 1% of the balance plus that month's interest, with a $35 floor. Your card's terms may differ, so check your statement.",
    about: "Debtify is a technology platform. We don't run debt settlement programs, and nothing here is a recommendation to enter one.",
  },
  es: {
    title: "Calculadora de pago de tarjetas de crédito", eyebrow: "Calculadora de deuda · gratis, sin registro",
    h1: "¿Cuánto tardarás realmente en pagar tu tarjeta?", sub: "La mayoría de las personas nunca ha hecho este cálculo. Toma treinta segundos y no tienes que registrarte.",
    bal: "Saldo", apr: "Tasa de interés (APR)", aprHint: "Aparece en tu estado de cuenta. El promedio de las tarjetas en EE. UU. ronda el 22–24%.",
    mode: "¿Cuánto pagas cada mes?", min: "El mínimo", fixed: "Una cantidad fija", pay: "Pago mensual",
    time: "Tiempo para pagar el saldo", total: "Total que pagas", interest: "De eso, intereses",
    enter: "Escribe un saldo y un pago para ver tu resultado.",
    neverH: "Con ese pago, el saldo nunca se termina de pagar.", never: "El pago mensual es igual o menor que los intereses, así que la deuda no baja. Prueba con una cantidad mayor.",
    boostH: "¿Y si pagaras un poco más?", boostL: "Extra cada mes", drag: "Arrastra para aumentar el pago mensual.",
    boost: (extra, time, sooner, saved) => <>Si pagas <b>{extra} más</b> al mes, terminas en <b>{time}</b>, {sooner} antes, y ahorras <b className="dm-save">{saved}</b> en intereses.</>,
    span: (m) => {
      const y = Math.floor(m / 12), r = m % 12;
      const ys = `${y} año${y === 1 ? "" : "s"}`, ms = `${r} mes${r === 1 ? "" : "es"}`;
      return !y ? ms : r ? `${ys} y ${ms}` : ys;
    },
    cta: "Ve tus opciones en unos cinco minutos →",
    note: "Esto es aritmética, no asesoría. Supone una tasa de interés fija, sin compras nuevas en la tarjeta y sin cargos. El pago mínimo se calcula de la forma habitual en EE. UU.: 1% del saldo más los intereses del mes, con un mínimo de $35. Los términos de tu tarjeta pueden ser distintos, así que revisa tu estado de cuenta.",
    about: "Debtify es una plataforma tecnológica. No administramos programas de liquidación de deudas, y nada de esto es una recomendación para inscribirte en uno.",
  },
};

function Money({ id, label, value, onChange, prefix, suffix, hint, ...rest }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <div className={"dm-inp" + (prefix ? " pre" : "") + (suffix ? " suf" : "")}>
        {prefix && <span>{prefix}</span>}
        <input id={id} type="number" inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
        {suffix && <span>{suffix}</span>}
      </div>
      {hint && <p className="dm-hint">{hint}</p>}
    </div>
  );
}

export default function DebtMath() {
  const { lang } = useApp();
  const t = C[lang];
  const [bal, setBal] = useState("6000");
  const [apr, setApr] = useState("22.9");
  const [mode, setMode] = useState("min");
  const [pay, setPay] = useState("200");
  const [extra, setExtra] = useState(50);
  useEffect(() => { document.title = `${t.title} · Debtify`; }, [t.title]);

  const b = +bal || 0, r = Math.min(99, Math.max(0, +apr || 0)), p = +pay || 0;
  const ready = b > 0 && (mode === "min" || p > 0);
  const base = ready ? payoff(b, r, mode, p, 0) : null;
  const more = base && extra > 0 ? payoff(b, r, mode, p, extra) : null;

  return (
    <SiteLayout>
      <div className="dm">
        <p className="s-eyebrow">{t.eyebrow}</p>
        <h1>{t.h1}</h1>
        <p className="sub">{t.sub}</p>

        <div className="dm-card">
          <div className="dm-grid">
            <Money id="dm-bal" label={t.bal} prefix="$" value={bal} onChange={setBal} min="1" step="100" />
            <Money id="dm-apr" label={t.apr} suffix="%" value={apr} onChange={setApr} min="0" max="99" step="0.1" hint={t.aprHint} />
          </div>
          <fieldset>
            <legend>{t.mode}</legend>
            <div className="dm-radios">
              {["min", "fixed"].map((m) => (
                <label key={m} className={mode === m ? "on" : ""}>
                  <input type="radio" name="dm-mode" checked={mode === m} onChange={() => setMode(m)} /> {t[m]}
                </label>
              ))}
            </div>
            {mode === "fixed" && <div className="dm-pay"><Money id="dm-pay" label={t.pay} prefix="$" value={pay} onChange={setPay} min="1" step="10" /></div>}
          </fieldset>
        </div>

        <div aria-live="polite">
          {!ready && <p className="dm-card">{t.enter}</p>}
          {ready && !base && <p className="dm-never"><b>{t.neverH}</b><br />{t.never}</p>}
          {base && (
            <div className="dm-card dm-result">
              <p className="s-eyebrow">{t.time}</p>
              <p className="dm-big">{t.span(base.months)}</p>
              <div className="dm-stats">
                <div><span>{t.total}</span><b>{usd(base.paid)}</b></div>
                <div><span>{t.interest}</span><b className="acc">{usd(base.interest)}</b></div>
              </div>
            </div>
          )}
        </div>

        {base && (
          <div className="dm-card">
            <h2>{t.boostH}</h2>
            <div className="dm-slide">
              <input type="range" min="0" max="300" step="10" value={extra} onChange={(e) => setExtra(+e.target.value)} aria-label={t.boostL} aria-valuetext={usd(extra)} />
              <b>+{usd(extra)}</b>
            </div>
            <p className="dm-out">{more ? t.boost(usd(extra), t.span(more.months), t.span(base.months - more.months), usd(base.interest - more.interest)) : t.drag}</p>
          </div>
        )}

        <Link className="dm-cta" data-cta="cta_debt_math" to="/apply">{t.cta}</Link>
        <p className="dm-foot">{t.note}<br /><br />{t.about}</p>
      </div>
    </SiteLayout>
  );
}
