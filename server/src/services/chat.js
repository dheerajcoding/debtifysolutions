import { BRAND } from "../../../shared/config/brand.js";
import { STEP_NAMES } from "../../../shared/config/flow.js";

// Jay, the enrollment guide. Answers from approved facts only.
// Uses Claude when ANTHROPIC_API_KEY is set; otherwise falls back to the approved FAQ.

const PHONE = BRAND.supportPhone;
const BTN = { en: "Talk to a debt counsellor", es: "Hablar con una persona" };

// Patterns run on normalized text: lowercase, no accents, straight apostrophes.
const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u2018\u2019]/g, "'");

// First match wins, so specific topics come before broad ones.
const FAQ = [
  [/\b(is|are) (jay|you|this) (a |an )?(real|human|person|bot|robot|ai)\b|\b(robot|chatbot)\b|\b(jay|eres|es) (es )?(una? )?(persona|humano|real)\b/, { en: `No, I'm an automated guide, not a person. I explain each step in plain English or Spanish. If you'd like a person, tap "${BTN.en}" or call ${PHONE}.`, es: `No, soy una guía automatizada, no una persona. Explico cada paso en inglés o español. Si prefieres una persona, toca "${BTN.es}" o llama al ${PHONE}.` }],
  [/\b(talk|speak|chat) (to|with)\b|\b(phone|contact) (number|you|us)\b|\bcall (you|me|someone)\b|\b(human|agent|representative)\b|\b(hablar|comunicarme) con\b|\bnumero de telefono\b|\b(telefono|contacto|llamenme)\b/, { en: `Of course. Tap "${BTN.en}" below, or call us at ${PHONE}.`, es: `Claro. Toca "${BTN.es}" aquí abajo o llámanos al ${PHONE}.` }],
  [/\b(scam|legit|legitimate|fraud|trust|licensed?|estafa|fraude|confiable|confiar|legitim[oa]|licencia)\b/, { en: "It's fair to ask. Debtify is a technology platform. Your program is run by a licensed partner company, named on screen before you sign. No fee is charged until a debt is settled, and your deposits stay in an account in your own name.", es: "Es una buena pregunta. Debtify es una plataforma tecnológica. Tu programa lo maneja una empresa asociada con licencia, que aparece en pantalla antes de firmar. No se cobra tarifa hasta liquidar una deuda, y tus depósitos están en una cuenta a tu nombre." }],
  [/\b(won't|refuse|refuses|doesn't) (settle|negotiate|agree)\b|\bno (quiere|acepta|acepte) (negociar|liquidar)?\b/, { en: "Some don't. Creditors aren't obliged to negotiate, and a program can end with a debt unsettled.", es: "Algunos no lo hacen. Los acreedores no están obligados a negociar, y un programa puede terminar con una deuda sin liquidar." }],
  [/\b(sue|sued|suing|lawsuit|court|garnish\w*|collectors?|harass\w*|demanda\w*|demanden|embarg\w*|cobradores)\b|\b(stop|keep|still) (calling|calls|call)\b|\b(calls|calling|llamar|llamando|llamadas)\b/, { en: "Creditors can keep calling and can sue while debts are being negotiated. If you're sued, tell your program company straight away. For legal questions, speak to a licensed attorney.", es: "Los acreedores pueden seguir llamando y pueden demandarte mientras se negocian las deudas. Si te demandan, avisa de inmediato a la empresa de tu programa. Para preguntas legales, consulta a un abogado con licencia." }],
  [/\b(guarantee\w*|promise|garanti\w*|prometen)\b/, { en: "No. Savings are estimates and depend on your creditors and on keeping up your deposits.", es: "No. Los ahorros son estimaciones y dependen de tus acreedores y de que mantengas tus depósitos." }],
  [/\b(bankruptcy|bankrupt|bancarrota|quiebra)\b/, { en: "Bankruptcy is a separate court process that discharges or restructures debt, and it affects your credit for years. A bankruptcy attorney can tell you whether it fits your situation.", es: "La bancarrota es un proceso judicial aparte que elimina o reestructura deudas y afecta tu crédito durante años. Un abogado de bancarrota puede decirte si te conviene." }],
  [/\b(ssn|social security|seguro social)\b/, { en: "Your SSN finds the right credit file and confirms your identity. It's used only for those checks and the full number is never stored.", es: "Tu número de Seguro Social encuentra el historial correcto y confirma tu identidad. Solo se usa para eso y nunca se guarda completo." }],
  [/\b(safe|secure|security|privacy|private|encrypt\w*|segur[oa]s?|privacidad|privad[oa])\b|\bmy (data|information|info)\b|\bmis datos\b/, { en: "What you enter is encrypted, and your full Social Security number is never stored. Our Privacy Policy, linked at the bottom of the site, explains who sees what.", es: "Lo que escribes va encriptado y nunca guardamos tu número de Seguro Social completo. La Política de privacidad, al final del sitio, explica quién ve qué." }],
  [/\b(cancel\w*|quit|refund|money back|withdraw|recuperar|reembols\w*|retirar)\b/, { en: "You can cancel any time. The money in your dedicated account is yours, less fees the administrator has already charged. Fees on settlements already completed aren't refunded.", es: "Puedes cancelar cuando quieras. El dinero de tu cuenta dedicada es tuyo, menos los cargos que el administrador ya haya cobrado. Las tarifas de liquidaciones ya completadas no se reembolsan." }],
  [/\b(miss|missed|skip|late)\b.*\b(deposit|payment)s?\b|\b(falta|falto|salto|atraso)\b.*\b(deposito|pago)s?\b/, { en: "A missed deposit slows your settlements down, and repeated ones can end the program. Tell your program company as early as you can.", es: "Un depósito perdido retrasa tus liquidaciones, y varios seguidos pueden terminar el programa. Avisa a la empresa de tu programa lo antes posible." }],
  [/\b(change|move|cambiar|mover)\b.*\b(date|day|amount|fecha|dia|monto)\b/, { en: "Dates and amounts can usually be changed. Tell your program company as early as you can.", es: "Las fechas y los montos generalmente se pueden cambiar. Avisa a la empresa de tu programa lo antes posible." }],
  [/\bhow long\b|\b(months|years|timeline|meses|anos)\b|\bcuanto (tiempo|dura|tarda)\b/, { en: "Most programs take 24 to 48 months. Your own estimate is shown before you sign.", es: "La mayoría de los programas duran de 24 a 48 meses. Tu propia estimación aparece antes de firmar." }],
  [/\b(is|isn't) (this|it|that|debt settlement) (just )?(a )?loan\b|\bborrow\w*\b|\bes (esto )?un prestamo\b/, { en: "No, it isn't a loan. You save in your own account and the program company negotiates with your creditors.", es: "No, no es un préstamo. Ahorras en tu propia cuenta y la empresa del programa negocia con tus acreedores." }],
  [/\b(qualify|qualifies|eligible|eligibility|minimum|calific\w*|elegible|minimo)\b/, { en: "It depends on your state, your debts and your budget. Most programs need at least $7,500 to $15,000 of eligible unsecured debt. The check takes about 5 minutes and doesn't affect your credit score.", es: "Depende de tu estado, tus deudas y tu presupuesto. La mayoría de los programas piden al menos entre $7,500 y $15,000 de deuda elegible sin garantía. La revisión toma unos 5 minutos y no afecta tu puntaje." }],
  [/\b(forgiven|1099\w*|taxed|taxable|perdonada)\b|\b(owe|pay|pagar|pago|paga)\b.*\b(tax|taxes|impuestos?)\b|^\W*(tax|taxes|impuestos?)\W*$/, { en: "Forgiven debt can count as income, and you could receive a 1099-C. There are exceptions. We don't give tax advice, so please ask a tax professional.", es: "La deuda perdonada puede contar como ingreso y podrías recibir un 1099-C. Hay excepciones. No damos asesoría fiscal, así que consulta a un profesional de impuestos." }],
  [/\b(include|enroll|which debts|what debts|credit cards?|medical|student|mortgage|car loans?|auto loans?|personal loans?|collections|child support|tax debt|incluir|inscribir|tarjetas?|medicas?|estudiantil\w*|hipotecas?|prestamos?|cobranzas?|manutencion)\b/, { en: "Credit cards, unsecured personal loans, medical bills and collections can usually be enrolled. Mortgages, car loans, other secured loans, federal student loans, taxes and child support can't.", es: "Normalmente se pueden inscribir tarjetas de crédito, préstamos personales sin garantía, facturas médicas y cobranzas. No se pueden incluir hipotecas, préstamos de auto u otros con garantía, préstamos estudiantiles federales, impuestos ni manutención infantil." }],
  [/\b(debtify|you|ustedes)\b.*\b(make money|get paid|ganan?)\b/, { en: "Partner companies pay us when someone enrolls. That doesn't change what you pay.", es: "Las empresas asociadas nos pagan cuando alguien se inscribe. Eso no cambia lo que tú pagas." }],
  [/\b(holds?|keeps?|guarda) (my|mi) (money|dinero)\b|\b(dedicated account|cuenta dedicada)\b/, { en: "Not us. Your deposits go into an account in your own name, run by an independent administrator. You can withdraw at any time.", es: "Nosotros no. Tus depósitos van a una cuenta a tu nombre, administrada por un operador independiente. Puedes retirar en cualquier momento." }],
  [/\b(credit|score|credito|puntaje|historial)\b/, { en: "Checking uses a soft inquiry, so it won't affect your score. During the program your score usually drops, because you stop paying creditors while you save.", es: "La revisión usa una consulta suave, así que no afecta tu puntaje. Durante el programa tu puntaje suele bajar, porque dejas de pagar a los acreedores mientras ahorras." }],
  [/\b(fees?|costs?|charges?|price|pay|free|tarifas?|cuesta|costos?|cobran?|precio|pagar|pago|gratis)\b/, { en: "Checking is free. No fee is charged until a debt is settled and you've made a payment on it. The fee is a percentage of the debt you enroll, shown before you sign.", es: "Revisar es gratis. No se cobra ninguna tarifa hasta que se liquide una deuda y hayas hecho un pago. La tarifa es un porcentaje de la deuda inscrita y la ves antes de firmar." }],
  [/\b(my state|states?|available in|live in|work in|mi estado|estados?|disponible|vivo en)\b/, { en: `It isn't available everywhere, because the rules differ state by state. To confirm yours, tap "${BTN.en}" or call ${PHONE}.`, es: `No está disponible en todas partes, porque las reglas varían según el estado. Para confirmar el tuyo, toca "${BTN.es}" o llama al ${PHONE}.` }],
  [/\b(company|who are you|who runs|what is debtify|empresa|quienes son|que es debtify)\b/, { en: "Debtify is a technology platform, not a debt settlement company. Your program is run by a licensed partner company, named on screen before you sign.", es: "Debtify es una plataforma tecnológica, no una empresa de liquidación. Tu programa lo maneja una empresa asociada con licencia, que aparece en pantalla antes de firmar." }],
  [/\b(debt settlement|how (does|do|will) (it|this|that) work|how it works|what happens|next|liquidacion|como funciona|que pasa|que sigue)\b/, { en: "You save each month in an account in your own name. As it builds, a licensed company negotiates with each creditor to settle for less than the full balance, if they agree. Your credit score usually drops during the program.", es: "Ahorras cada mes en una cuenta a tu nombre. A medida que crece, una empresa con licencia negocia con cada acreedor para liquidar por menos del saldo total, si aceptan. Tu puntaje de crédito suele bajar durante el programa." }],
  [/\b(stress\w*|anxious|overwhelm\w*|scared|worried|estresad[oa]|estres|preocupad[oa]|ansiedad)\b/, { en: `I'm sorry, that's a lot to carry. There's no pressure here: you can look at your options at your own pace. To talk it through, tap "${BTN.en}" or call ${PHONE}.`, es: `Lo siento, es una carga pesada. Aquí no hay presión: puedes ver tus opciones a tu ritmo. Para hablarlo, toca "${BTN.es}" o llama al ${PHONE}.` }],
  [/\b(thanks|thank you|thx|gracias)\b/, { en: "You're welcome. Ask me anything else whenever you like.", es: "De nada. Pregúntame lo que quieras cuando quieras." }],
  [/^\W*(hi|hello|hey|good (morning|afternoon|evening)|hola|buen[oa]s?( (dias|tardes|noches))?)\b/, { en: "Hi! I can explain costs, credit impact, timing, which debts can be included, and what happens next. What would you like to know?", es: "¡Hola! Puedo explicarte costos, efecto en el crédito, plazos, qué deudas se pueden incluir y qué sigue. ¿Qué te gustaría saber?" }],
];

const NOT_SURE = {
  en: `I'm not sure about that one. Tap "${BTN.en}" or call us at ${PHONE} and our team will help.`,
  es: `No estoy seguro de eso. Toca "${BTN.es}" o llámanos al ${PHONE} y nuestro equipo te ayudará.`,
};

const DISTRESS = /(kill(ing)? myself|suicid|end my life|hurt(ing)? myself|want to die|can'?t go on|quitarme la vida|matarme|quiero morir|no puedo mas)/;
const DISTRESS_REPLY = {
  en: `I'm really sorry you're going through this. If you're in danger or thinking about harming yourself, please call or text 988 now (US). You can also tap "${BTN.en}" to reach our team.`,
  es: `Siento mucho lo que estás pasando. Si estás en peligro o piensas hacerte daño, llama o envía un mensaje al 988 ahora (EE. UU.). También puedes tocar "${BTN.es}" para comunicarte con nuestro equipo.`,
};

// Output guardrail: replies that make forbidden promises are replaced by the FAQ answer.
const FORBIDDEN = [/guarantee(?!d)/i, /cut your debt in half/i, /stop (all )?(the )?(collection )?calls/i, /won'?t (be )?sue/i, /no impact on your credit/i, /government (program|backed)/i, /garantizamos/i, /reducir(á|emos) tu deuda a la mitad/i];

const APPROVED = `- Debtify helps you see if you qualify for a debt settlement program run by a licensed partner company. The partner holds your agreement and negotiates with creditors.
- Checking uses a soft credit inquiry. It does not affect your credit score. The SSN is used only for the credit and identity check and is never stored in full.
- No program fee is charged until a debt is settled and at least one payment is made under that settlement. The fee is a percentage of the debt you enroll; the exact percentage is shown before you sign.
- It is not a loan. You make one monthly deposit into a dedicated account in your own name. You own it and can withdraw at any time, less account fees.
- Programs usually take 24 to 48 months. Savings are estimates and are not guaranteed. Missed deposits slow settlements.
- Your credit score will usually drop, because you stop paying creditors while you save.
- Creditors may keep calling, add fees and interest, and may sue.
- Forgiven debt may be taxable; a tax professional can advise you.
- Usually enrollable: credit cards, unsecured personal loans, medical bills, collections. Not enrollable: mortgages, car loans, secured loans, federal student loans, taxes, child support.
- You can cancel at any time. For changes like deposit dates, or anything else, use the "${BTN.en}" button or call ${PHONE}.`;

const systemPrompt = (lang, step) =>
  `You are Jay, Debtify's enrollment guide for US consumers considering a debt settlement program. Reply ONLY in ${
    lang === "es" ? `Spanish (US), warm and simple, and call the button "${BTN.es}"` : `English, and call the button "${BTN.en}"`
  }. Answer ONLY from APPROVED_FACTS. If the answer is not there, say you are not sure and suggest the person button. Never promise savings, a settlement amount, a timeline, or that creditors will stop calling or suing. Never give legal or tax advice; suggest a licensed professional and the person button. When fees come up, say no fee is charged until a debt is settled and fees are a percentage of enrolled debt. The person is on screen ${step}: ${
    STEP_NAMES[step] || "decline"
  }. Keep answers under 70 words, plain words, no markdown.\n\nAPPROVED_FACTS:\n${APPROVED}`;

async function askClaude(messages, lang, step) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
        max_tokens: 300,
        system: systemPrompt(lang, step),
        messages: messages.slice(-8).map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: String(m.content).slice(0, 500) })),
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data.content || []).map((c) => c.text || "").join("").trim() || null;
  } catch {
    return null;
  }
}

export async function answer({ messages, lang = "en", step = 1 }) {
  const L = lang === "es" ? "es" : "en";
  // Chat history must start with a user turn for the API.
  const turns = messages.filter((m, i) => !(i === 0 && m.role !== "user"));
  const q = String(turns.filter((m) => m.role === "user").pop()?.content || "");
  const text = normalize(q);
  const events = [];
  if (DISTRESS.test(text)) {
    events.push(["GUARD", "distress detected → care response + 988"]);
    return { reply: DISTRESS_REPLY[L], source: "care", events };
  }
  const ai = await askClaude(turns, L, step);
  if (ai) {
    if (FORBIDDEN.some((r) => r.test(ai))) events.push(["GUARD", "Claude reply blocked by output guardrail → approved FAQ"]);
    else {
      events.push(["AI", `Claude answered in ${L === "es" ? "Spanish" : "English"} from approved facts · guardrail passed`]);
      return { reply: ai, source: "claude", events };
    }
  }
  const hit = FAQ.find(([r]) => r.test(text));
  events.push(["AI", hit ? "answered from approved FAQ" : "no FAQ match → suggested a person"]);
  return { reply: hit ? hit[1][L] : NOT_SURE[L], source: "faq", events };
}
