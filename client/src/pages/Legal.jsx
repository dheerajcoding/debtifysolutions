import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { SiteLayout } from "../components/Layout.jsx";
import { BRAND } from "@shared/config/brand.js";

const MAIL = <a href={`mailto:${BRAND.supportEmail}`}>{BRAND.supportEmail}</a>;

// Drafted 15 December 2026. Bracketed items are decisions for US counsel — not gaps in drafting.
const UPDATED = "December 2026";

function Doc({ title, titleEs, children }) {
  const { lang } = useApp();
  const es = lang === "es";
  const displayTitle = es && titleEs ? titleEs : title;
  useEffect(() => { document.title = `${displayTitle} · Debtify`; }, [displayTitle]);
  return (
    <SiteLayout>
      <article className="page doc legal">
        <h1>{displayTitle}</h1>
        <p className="small">{es ? `Última actualización: ${UPDATED}` : `Last updated ${UPDATED}`}</p>
        {children}
      </article>
    </SiteLayout>
  );
}

export function Privacy() {
  const { lang } = useApp();
  const es = lang === "es";
  if (es) return (
    <Doc title="Privacy Policy" titleEs="Política de Privacidad">
      <h2>1. Quiénes somos</h2>
      <p>Debtify, Inc. ("Debtify", "nosotros"), 311 F St, Suite 105, Chula Vista, CA 91910. Somos una plataforma tecnológica. Te ayudamos a verificar si calificas para, e inscribirte en, programas de liquidación de deudas administrados por empresas asociadas con licencia. No somos un proveedor de liquidación de deudas, prestamista, bufete de abogados ni organización de reparación de crédito, y no negociamos con acreedores. Si te inscribes, tu programa lo administra una empresa asociada que contrata contigo directamente, y esa empresa tiene su propia política de privacidad. Esta política cubre lo que Debtify hace con tu información.</p>

      <h2>2. La versión corta</h2>
      <ul>
        <li>Puedes revisar tus opciones sin dar tu nombre. Primero te hacemos tres preguntas.</li>
        <li>Realizamos una consulta suave de crédito, que no afecta tu puntaje.</li>
        <li>Pedimos los últimos cuatro dígitos de tu número de Seguro Social. Nunca guardamos el número completo.</li>
        <li>Compartimos tu solicitud solo con la empresa asociada que elijas para inscribirte.</li>
        <li>Solo la compartimos con otros si das un permiso separado y opcional — y ese permiso nunca es obligatorio.</li>
        <li>Nuestro personal y proveedores de servicios están en Estados Unidos e [India].</li>
        <li>Puedes ver, corregir, descargar o eliminar tu información escribiéndonos.</li>
      </ul>

      <h2>3. Qué recopilamos</h2>
      <ul>
        <li><b>Antes de identificarte:</b> tu estado, deuda aproximada y situación de pago — para decirte rápidamente si hay un programa disponible donde vives.</li>
        <li><b>Datos de contacto:</b> nombre, correo electrónico, número de celular — para guardar tu progreso y contactarte sobre tu solicitud.</li>
        <li><b>Datos de la solicitud:</b> fecha de nacimiento, dirección, ingresos y gastos, las deudas que nos indicas — para conectarte con un programa y calcular un depósito que puedas mantener.</li>
        <li><b>Identificadores:</b> los últimos cuatro dígitos de tu número de Seguro Social — usados una vez para relacionarte con el expediente de crédito correcto. El número completo nunca se recopila ni almacena.</li>
        <li><b>Información crediticia:</b> las cuentas y saldos que devuelve la consulta suave que autorizas — para tener una imagen precisa de lo que podría inscribirse.</li>
        <li><b>Información bancaria:</b> si eliges vincular tu banco, información de depósito y saldo de solo lectura — para verificar ingresos y establecer un depósito que puedas mantener. Nunca vemos tu contraseña bancaria y no podemos mover dinero.</li>
        <li><b>Permisos:</b> un registro de cada permiso que diste o rechazaste, el texto exacto mostrado, la fecha, hora, tu dirección IP y navegador — para que haya un registro permanente de lo que aceptaste.</li>
        <li><b>Grabaciones de llamadas:</b> la llamada de bienvenida grabada y una transcripción escrita — para confirmar que entendiste lo que firmaste.</li>
        <li><b>Datos de uso:</b> páginas vistas, pasos completados, información del dispositivo y navegador — para identificar dónde el proceso es confuso y mejorarlo.</li>
      </ul>

      <h2>4. Dónde se maneja tu información</h2>
      <p>Debtify opera desde Estados Unidos e [India]. Tu información puede ser accedida y procesada por nuestro personal y proveedores de servicios en ambos países. Dondequiera que se maneje, está cubierta por contratos que exigen que se use solo bajo nuestras instrucciones y se proteja conforme a los estándares de la sección 11.</p>

      <h2>5. Cómo la usamos</h2>
      <ul>
        <li>Para verificar si calificas y conectarte con un programa asociado.</li>
        <li>Para obtener tu informe crediticio del consumidor, con tu permiso escrito, y evaluarlo.</li>
        <li>Para verificar tu identidad y protegerte contra fraudes.</li>
        <li>Para preparar tu estimación y los documentos que firmarías.</li>
        <li>Para enviar tu solicitud a la empresa asociada que elijas.</li>
        <li>Para enviarte correos sobre tu solicitud, y recordatorios de depósito por llamada o mensaje si das tu permiso.</li>
        <li>Para grabar y revisar la llamada de bienvenida.</li>
        <li>Para mejorar el servicio y cumplir con nuestras obligaciones legales.</li>
      </ul>
      <p>No usamos tu información para tomar decisiones automatizadas con efectos legales sin que una persona pueda revisarlas. Nuestro proceso de asignación usa reglas que podemos explicar; si eres rechazado, puedes preguntarnos por qué.</p>

      <h2>6. Con quién la compartimos</h2>
      <ul>
        <li><b>La empresa asociada que elijas:</b> tu solicitud, deudas confirmadas, cifras de asequibilidad y documentos firmados — cuando decides inscribirte. Se nombra en pantalla antes de que firmes.</li>
        <li><b>Proveedores de servicios que actúan por nosotros</b> — verificación de identidad, proveedor de crédito, verificación bancaria, firma electrónica, telefonía y transcripción — solo lo que cada uno necesita, bajo contrato y solo bajo nuestras instrucciones.</li>
        <li><b>El administrador de la cuenta:</b> lo necesario para abrir una cuenta a tu nombre — si te inscribes. Son independientes de tu empresa asociada y de nosotros.</li>
        <li><b>Otras empresas en nuestra lista de socios publicada:</b> tus datos de contacto y la información que nos diste — solo si das el permiso opcional de contacto. Podemos recibir un pago por la introducción. Nunca el contenido de tu informe crediticio.</li>
        <li><b>Autoridades, reguladores o en relación con una venta del negocio:</b> lo que la ley exige, o para proteger contra fraudes.</li>
      </ul>
      <p>El contenido de tu informe crediticio nunca se comparte con nadie más que la empresa asociada que elijas. El permiso que nos diste para obtener tu informe no se extiende a terceros.</p>

      <h2>7. Venta y transferencia de datos</h2>
      <p>Algunas leyes estatales de privacidad definen "venta" de forma amplia, incluyendo la divulgación de información personal a cambio de dinero u otra contraprestación. Bajo esa definición, cuando das el permiso opcional de contacto y recibimos un pago por la introducción, esa divulgación puede considerarse una venta. Nunca ocurre sin que des ese permiso. El permiso nunca es obligatorio, nunca está marcado por nosotros, y se te ofrece exactamente el mismo programa lo des o no. Puedes retirarlo en cualquier momento escribiéndonos. No vendemos tu información en ninguna otra circunstancia, y nunca vendemos el contenido de tu informe crediticio.</p>

      <h2>8. Tu informe crediticio</h2>
      <p>Obtenemos tu informe crediticio del consumidor solo con tu permiso escrito, que das por separado durante la consulta, y únicamente para evaluarte para un programa de liquidación de deudas. Es una consulta suave: no afecta tu puntaje de crédito y los prestamistas no la ven. Si te rechazamos, o lo hace una empresa asociada, y esa decisión se basa total o parcialmente en tu informe, te lo informaremos y te daremos el aviso que exige la Ley de Informe Justo de Crédito (FCRA), incluyendo cómo obtener una copia gratuita de tu informe y cómo disputar cualquier información.</p>

      <h2>9. Llamadas, mensajes y correos</h2>
      <p>Te enviamos correos sobre tu solicitud porque nos pediste ayuda. Eso no es mercadotecnia y puedes detenerlo pidiéndonos. Te llamamos o enviamos mensajes — y las empresas asociadas en nuestra lista publicada también pueden hacerlo — solo si das el permiso opcional de contacto. Esos mensajes pueden usar tecnología automatizada. Pueden aplicarse tarifas de mensajes y datos, y la frecuencia varía. Puedes detenerlos en cualquier momento respondiendo STOP a un mensaje, o informándonos de cualquier otra forma razonable, incluyendo por correo o teléfono.</p>

      <h2>10. Llamadas grabadas</h2>
      <p>Antes de que comience cualquier programa, hay una breve llamada de bienvenida grabada para confirmar que entendiste lo que firmaste. Se te informa al inicio de la llamada. Guardamos la grabación y una transcripción escrita como registro de lo dicho. Si no deseas ser grabado, la llamada no puede realizarse y no podrás completar la inscripción en línea.</p>

      <h2>11. Cómo la protegemos</h2>
      <p>Todo lo que ingresas está cifrado en tránsito. La fecha de nacimiento, dirección y los últimos cuatro dígitos de tu número de Seguro Social están cifrados en reposo con AES-256, usando claves en un servicio de gestión de claves. Las contraseñas se cifran con bcrypt. El acceso está limitado al personal que lo necesita para su trabajo, y cada acceso se registra. Nuestros proveedores de servicios están obligados contractualmente a una protección equivalente. Ningún sistema es perfectamente seguro. Si una brecha afecta tu información personal, te notificaremos a ti y a las autoridades pertinentes según lo exige la ley.</p>

      <h2>12. Cuánto tiempo la conservamos</h2>
      <ul>
        <li><b>Solicitudes sin inscripción:</b> [X] meses después de tu última actividad.</li>
        <li><b>Solicitudes con inscripción:</b> [X] años.</li>
        <li><b>Registros de permisos y confirmaciones de divulgación:</b> [X] años.</li>
        <li><b>Grabaciones de llamadas de bienvenida y transcripciones:</b> [X] años.</li>
        <li><b>Contenido del informe crediticio:</b> [X] meses.</li>
        <li><b>Registros de exclusión (opt-out):</b> indefinidamente, para nunca contactarte de nuevo por error.</li>
      </ul>
      <p>Después de esos períodos eliminamos los registros o quitamos todo lo que te identifica.</p>

      <h2>13. Tus derechos</h2>
      <ul>
        <li><b>Verlos</b> — pide una copia de lo que tenemos sobre ti.</li>
        <li><b>Corregirlos</b> — pídenos corregir cualquier error.</li>
        <li><b>Eliminarlos</b> — pídenos eliminarlos. Algunos registros deben conservarse por ley, y te diremos cuáles.</li>
        <li><b>Cambiar tus permisos</b> — en cualquier momento, escribiéndonos.</li>
        <li><b>Detener llamadas y mensajes</b> — responde STOP, o dínos de cualquier forma.</li>
        <li><b>Excluirte de venta o transferencia</b> — ver sección 7.</li>
        <li><b>Apelar</b> — si rechazamos una solicitud, puedes pedirnos reconsiderarla y te diremos cómo escalarla ante el fiscal general de tu estado.</li>
      </ul>
      <p>Escribe a {MAIL} o llama al {BRAND.supportPhone}. Respondemos en [45 días]. Nunca te trataremos de forma diferente por ejercer estos derechos. Puedes usar un agente autorizado, y podemos pedirte que confirmes que lo autorizaste.</p>

      <h2>14. Derechos específicos por estado</h2>
      <p>[El asesor legal deberá completar esto para cada estado activo — como mínimo: California (CCPA/CPRA), Texas, Virginia, Colorado, Connecticut, Oregón y cualquier otro donde haya programas disponibles.]</p>

      <h2>15. Menores de edad</h2>
      <p>Nuestro servicio es para adultos. No recopilamos a sabiendas información de personas menores de 18 años, y la consulta se detiene si nos indicas que eres menor. Si descubrimos que tenemos dicha información, la eliminamos.</p>

      <h2>16. Cookies y análisis</h2>
      <p>Siempre usamos las cookies y el almacenamiento del navegador necesarios para que el sitio funcione y para mantener tu solicitud abierta. Usamos cookies de medición solo si las aceptas en el aviso de cookies. Si las aceptas, usamos Google Analytics para entender cómo se usa el sitio. Recopila las páginas que ves, los botones que usas, el paso al que llegas en la consulta, el rango de deuda que eliges, tu idioma, tu dispositivo y navegador, y tu ubicación aproximada. No enviamos a Google tu nombre, correo electrónico, teléfono, número de Seguro Social ni nada de tu informe crediticio. No usamos cookies para publicidad. Puedes rechazarlas, o cambiar tu decisión en cualquier momento, en “Cookies” al final del sitio. Rechazarlas no afecta tu solicitud.</p>

      <h2>17. Cambios a esta política</h2>
      <p>Publicaremos cambios aquí con una nueva fecha y número de versión. Si un cambio es significativo, te lo informaremos por correo antes de que entre en vigor.</p>

      <h2>18. Contacto</h2>
      <p>{MAIL} · {BRAND.supportPhone} · {BRAND.address}</p>
    </Doc>
  );
  return (
    <Doc title="Privacy Policy">
      <h2>1. Who we are</h2>
      <p>Debtify, Inc. ("Debtify", "we", "us"), 311 F St, Suite 105, Chula Vista, CA 91910. We are a technology platform. We help you check whether you qualify for, and enrol in, debt settlement programs run by licensed partner companies. We are not a debt settlement provider, a lender, a law firm or a credit repair organization, and we do not negotiate with creditors. If you enrol, your program is run by a partner company that contracts with you directly, and that company has its own privacy policy. This policy covers what Debtify does with your information.</p>

      <h2>2. The short version</h2>
      <ul>
        <li>You can check your options without giving your name. We ask three questions first.</li>
        <li>We run a soft credit inquiry, which does not affect your credit score.</li>
        <li>We ask for the last four digits of your Social Security number. We never store the full number.</li>
        <li>We share your application with the one partner company you choose to enrol with.</li>
        <li>We only share it with anyone else if you give a separate, optional permission — and that permission is never required.</li>
        <li>Our staff and service providers are in the United States and [India].</li>
        <li>You can see, correct, download or delete your information by emailing us.</li>
      </ul>

      <h2>3. What we collect</h2>
      <ul>
        <li><b>Before you identify yourself:</b> your state, approximate debt and payment situation — to tell you quickly whether a program is available where you live.</li>
        <li><b>Contact details:</b> name, email, mobile number — to save your progress and to contact you about your application.</li>
        <li><b>Application details:</b> date of birth, address, income and outgoings, the debts you tell us about — to match you to a program and to work out an affordable deposit.</li>
        <li><b>Identifiers:</b> the last four digits of your Social Security number — used once to match you to the right credit file. The full number is never collected or stored.</li>
        <li><b>Credit information:</b> the accounts and balances returned by the soft inquiry you authorise — to build an accurate picture of what could be enrolled.</li>
        <li><b>Bank information:</b> if you choose to connect your bank, read-only deposit and balance information — to verify income and set a deposit you can keep up. We never see your banking password and cannot move money.</li>
        <li><b>Permissions:</b> a record of each permission you gave or declined, the exact wording shown, the date and time, your IP address and browser — so there is a permanent record of what you agreed to.</li>
        <li><b>Call recordings:</b> the recorded welcome call, and a written transcript — to confirm you understood what you were signing.</li>
        <li><b>Usage data:</b> pages viewed, steps completed, device and browser information — to find where the process is confusing and fix it.</li>
      </ul>

      <h2>4. Where your information is handled</h2>
      <p>Debtify is operated from the United States and [India]. Your information may be accessed and processed by our staff and our service providers in both countries. Wherever it is handled, it is covered by contracts requiring it to be used only on our instructions and protected to the standards described in section 11.</p>

      <h2>5. How we use it</h2>
      <ul>
        <li>To check whether you qualify and to match you with a partner program.</li>
        <li>To obtain your consumer report, with your written permission, and to assess it.</li>
        <li>To verify your identity and guard against fraud.</li>
        <li>To prepare your estimate and the documents you would sign.</li>
        <li>To pass your application to the partner company you choose to enrol with.</li>
        <li>To email you about your application, and to send deposit reminders by call or text if you opt in.</li>
        <li>To record and review the welcome call.</li>
        <li>To improve the service, and to meet our legal and record-keeping obligations.</li>
      </ul>
      <p>We do not use your information to make automated decisions that have a legal effect on you without a person being able to review them. Our matching uses rules we can explain; if you are declined, you can ask us why.</p>

      <h2>6. Who we share it with</h2>
      <ul>
        <li><b>The partner company you choose:</b> your application, your confirmed debts, your affordability figures and your signed documents — when you decide to enrol with them. They are named on screen before you sign.</li>
        <li><b>Service providers acting for us</b> — identity checks, the credit reseller, bank verification, e-signature, telephony and transcription — only what each needs for its task, throughout the check, under contract, and only on our instructions.</li>
        <li><b>The account administrator:</b> what is needed to open an account in your name — if you enrol. They are independent of your partner company and of us.</li>
        <li><b>Other companies on our published partner list:</b> your contact details and the information you gave us — only if you give the optional contact permission. We may be paid for the introduction. Never your credit report contents.</li>
        <li><b>Law enforcement, regulators, or in connection with a sale of the business:</b> what is legally required, or to protect against fraud.</li>
      </ul>
      <p>Your credit report contents are never passed to anyone other than the partner company you choose to enrol with. The permission you gave us to obtain your report does not extend to anyone else.</p>

      <h2>7. Selling and sharing</h2>
      <p>Some state privacy laws define a "sale" broadly, to include disclosing personal information for money or for other valuable consideration. Under that definition, where you give the optional contact permission and we are paid for the introduction, that disclosure may count as a sale. It never happens unless you give that permission. The permission is never required, it is never ticked for you, and you are offered exactly the same program whether you give it or not. You can withdraw it at any time by emailing us. We do not sell your information in any other circumstance, and we never sell your credit report contents.</p>

      <h2>8. Your credit report</h2>
      <p>We obtain your consumer report only with your written permission, which you give separately during the check, and only to assess you for a debt settlement program. This is a soft inquiry: it does not affect your credit score and lenders do not see it. If we decline you, or a partner company does, and that decision is based in whole or in part on your consumer report, we will tell you and give you the notice the Fair Credit Reporting Act requires, including how to get a free copy of your report and how to dispute anything in it.</p>

      <h2>9. Calls, texts and emails</h2>
      <p>We email you about your application because you asked us to help with it. That is not marketing and you can stop it by asking. We call or text you — and partner companies on our published list may call or text you — only if you give the optional contact permission. Those messages may use automated technology. Message and data rates may apply, and frequency varies. You can stop them at any time by replying STOP to a text, or by telling us in any other reasonable way, including by email or on the phone.</p>

      <h2>10. Recorded calls</h2>
      <p>Before any program starts, there is one short welcome call to confirm you understood what you are signing. That call is recorded, and you are told so at the start of it. We keep the recording and a written transcript as the record of what was said. If you do not want to be recorded, the call cannot go ahead and you will not be able to complete enrolment online.</p>

      <h2>11. How we protect it</h2>
      <p>Everything you enter is encrypted in transit. Date of birth, address and the last four digits of your Social Security number are encrypted at rest with AES-256, using keys held in a managed key service. Passwords are hashed with bcrypt. Access is limited to staff who need it for their job, and every access is logged. Our service providers are contractually bound to equivalent protection. No system is perfectly secure. If a breach affects your personal information, we will notify you and the relevant authorities as the law requires.</p>

      <h2>12. How long we keep it</h2>
      <ul>
        <li><b>Applications that did not result in an enrolment:</b> [X] months after your last activity.</li>
        <li><b>Applications that resulted in an enrolment:</b> [X] years.</li>
        <li><b>Permission records and disclosure acknowledgements:</b> [X] years — these are the record of what you agreed to.</li>
        <li><b>Welcome call recordings and transcripts:</b> [X] years.</li>
        <li><b>Credit report contents:</b> [X] months.</li>
        <li><b>Opt-out records:</b> indefinitely, so we never contact you again by mistake.</li>
      </ul>
      <p>After those periods we delete the records or remove everything that identifies you.</p>

      <h2>13. Your rights</h2>
      <ul>
        <li><b>See it</b> — ask for a copy of what we hold about you.</li>
        <li><b>Correct it</b> — ask us to fix anything wrong.</li>
        <li><b>Delete it</b> — ask us to delete it. Some records must be kept where the law requires, and we will tell you which.</li>
        <li><b>Change your permissions</b> — at any time, by emailing us.</li>
        <li><b>Stop calls and texts</b> — reply STOP, or tell us any other way.</li>
        <li><b>Opt out of sale or sharing</b> — see section 7.</li>
        <li><b>Appeal</b> — if we refuse a request, you can ask us to reconsider, and we will tell you how to escalate to your state attorney general.</li>
      </ul>
      <p>Email {MAIL} or call {BRAND.supportPhone}. We respond within [45 days]. We will never treat you differently for exercising any of these rights. You can use an authorised agent, and we may ask you to confirm that you authorised them.</p>

      <h2>14. State-specific rights</h2>
      <p>[Counsel to complete for each open state — at minimum: California (CCPA/CPRA), Texas, Virginia, Colorado, Connecticut, Oregon and any others where partner programs are available.]</p>

      <h2>15. Children</h2>
      <p>Our service is for adults. We do not knowingly collect information from anyone under 18, and the check stops if you tell us you are under 18. If we learn we hold such information, we delete it.</p>

      <h2>16. Cookies and analytics</h2>
      <p>We always use the cookies and browser storage needed to make the site work and to keep your application open. We use measurement cookies only if you accept them in the cookie notice. If you accept, we use Google Analytics to understand how the site is used. It collects the pages you view, the buttons you use, the step you reach in the check, the debt range you choose, your language, your device and browser, and your approximate location. We do not send Google your name, email address, phone number, Social Security number or anything from your credit report. We do not use cookies for advertising. You can decline, or change your choice at any time using “Cookie settings” at the bottom of the site. Declining does not affect your application.</p>

      <h2>17. Changes to this policy</h2>
      <p>We will post changes here with a new date and version number. If a change is significant, we will tell you by email before it takes effect.</p>

      <h2>18. Contact</h2>
      <p>{MAIL} · {BRAND.supportPhone} · {BRAND.address}</p>
    </Doc>
  );
}

export function Terms() {
  const { lang } = useApp();
  const es = lang === "es";
  if (es) return (
    <Doc title="Terms of Conditions" titleEs="Términos y Condiciones">
      <h2>1. Qué es Debtify y qué cubren estos términos</h2>
      <p>Debtify es una plataforma tecnológica. No somos prestamista, bufete de abogados, agencia de asesoría de crédito, organización de reparación de crédito ni empresa de liquidación de deudas, y no negociamos con acreedores. Estos términos cubren este sitio web y la consulta de elegibilidad. No rigen tu programa. Si te inscribes, tu programa se rige por un contrato separado entre tú y una empresa asociada con licencia, que se nombra en pantalla antes de que firmes. Si algo en estos términos entra en conflicto con ese contrato, ese contrato rige tu programa.</p>

      <h2>2. Quién puede usarlo</h2>
      <p>Debes tener al menos 18 años, ser residente de un estado de EE. UU. donde haya disponible un programa asociado y poder celebrar un contrato vinculante. La liquidación de deudas no está disponible en todos los estados, y te lo informamos en las primeras preguntas si está disponible donde vives.</p>

      <h2>3. Tu solicitud</h2>
      <p>No creas una cuenta. Tu solicitud se guarda en el dispositivo y navegador que usaste. Si pierdes acceso a ese dispositivo, contáctanos y te ayudaremos a recuperar tu solicitud. Eres responsable de la exactitud de lo que nos informas. Dependemos de ello para evaluarte y preparar tu estimación.</p>

      <h2>4. La consulta y la llamada de bienvenida</h2>
      <p>La consulta toma unos cinco minutos. Respondes tres preguntas antes de que te pidamos tu nombre. Luego verificamos tu identidad, obtenemos tu informe crediticio con tu permiso y te mostramos una estimación junto con los costos y riesgos. Antes de que comience cualquier programa hay una breve llamada de bienvenida grabada para confirmar que entendiste lo que firmaste. No es una llamada de ventas. No puedes completar la inscripción sin ella.</p>
      <p>Durante la consulta, una guía llamada Jay explica cada pregunta. Jay es software automatizado, no una persona, y no da asesoría financiera, legal ni fiscal. Si deseas hablar con una persona, puedes pedirlo en cualquier momento.</p>

      <h2>5. Estimaciones</h2>
      <p>Cualquier cifra que te mostremos antes de que firmes — depósito, duración del programa, costo total — es una estimación e ilustración. No es una oferta ni una garantía. Lo que ocurra en realidad depende de lo que tus acreedores acuerden y de que mantengas tus depósitos. Los acreedores no están obligados a negociar. Algunos se niegan, y un programa puede terminar con deudas pendientes.</p>

      <h2>6. Riesgos que debes entender antes de inscribirte</h2>
      <p>Estos se describen en detalle en nuestra <Link to="/legal/disclosures">página de divulgaciones</Link> y se te muestran uno por uno, cada uno confirmado por separado, antes de poder inscribirte:</p>
      <ul>
        <li>Un programa de liquidación bajará tu puntaje de crédito, y los pagos atrasados pueden permanecer en tu informe hasta siete años.</li>
        <li>Los acreedores pueden seguir contactándote y pueden demandarte. Una sentencia puede permitir el embargo de salario o una cuenta bancaria.</li>
        <li>Los saldos pueden crecer con cargos e intereses antes de liquidarse.</li>
        <li>La deuda perdonada puede ser gravable y podrías recibir un formulario 1099-C.</li>
        <li>No todas las deudas se liquidan. La mayoría de los programas duran de 30 a 48 meses.</li>
      </ul>

      <h2>7. Tarifas</h2>
      <p>Debtify no te cobra nada. Debtify recibe pagos de las empresas asociadas cuando un cliente se inscribe. Cuando das el permiso opcional para que empresas asociadas te contacten, también podemos recibir un pago por esa introducción.</p>
      <p>Tu empresa asociada cobra una tarifa de programa. Esa tarifa es un porcentaje de la deuda que inscribes, limitada por la ley estatal donde aplique, y se cobra solo después de que hayan ocurrido las tres cosas siguientes: se liquidó una deuda, aceptaste esa liquidación e hiciste un pago. Se cobra por cada deuda conforme se liquida, no todo de una vez, y nunca por deudas que no se hayan liquidado. Tus cifras exactas se muestran en pantalla antes de firmar, y los términos se detallan en tu contrato con la empresa asociada.</p>

      <h2>8. Tu cuenta dedicada</h2>
      <p>Si te inscribes, tus depósitos van a una cuenta abierta a tu nombre en un banco asegurado por la FDIC y administrada por un administrador independiente — uno que no es propiedad de, ni está afiliado con, ni recibe honorarios de referencia de tu empresa asociada ni de Debtify. Tú eres dueño del dinero en esa cuenta, incluidos los intereses que genere. Debtify nunca lo toca ni lo mueve. Puedes retirarlo en cualquier momento.</p>

      <h2>9. Cancelación</h2>
      <p>Puedes detener el programa en cualquier momento, sin penalización de Debtify. El dinero en tu cuenta dedicada es tuyo y te será devuelto, excepto los cargos que el administrador ya haya cobrado y las tarifas correctamente ganadas por tu empresa asociada en deudas que ya se liquidaron. Detener el programa no deshace lo que ya ocurrió. Si te vas a mitad del proceso, es posible que hayas sufrido el daño al crédito sin haber completado las liquidaciones.</p>

      <h2>10. Registros y firmas electrónicas</h2>
      <p>Aceptas recibir documentos de forma electrónica y firmarlos electrónicamente en lugar de en papel. Puedes solicitar una copia en papel en cualquier momento sin costo, y puedes retirar este consentimiento en cualquier momento — aunque no podrás completar la inscripción en línea sin él. Para recibir estos documentos necesitas un dispositivo con acceso a internet, un navegador web actualizado y una dirección de correo electrónico funcional. Puedes actualizar tu correo escribiendo a {MAIL}. Este consentimiento cubre todos los documentos relacionados con tu solicitud e inscripción.</p>

      <h2>11. Comunicaciones</h2>
      <p>Te enviaremos correos sobre tu solicitud. Si das el permiso opcional de contacto, Debtify y las empresas de nuestra lista de socios publicada pueden llamarte o enviarte mensajes, incluyendo con tecnología automatizada. Ese permiso nunca es obligatorio y nunca cambia el programa que se te ofrece. Puedes retirarlo en cualquier momento respondiendo STOP o informándonos de cualquier otra forma.</p>

      <h2>12. Uso aceptable</h2>
      <p>No uses indebidamente el servicio, intentes acceder a la información de otra persona, interfieras con su seguridad, lo copies a gran escala ni envíes información que no sea tuya o que no sea verdadera. Podemos suspender o terminar tu acceso si lo haces.</p>

      <h2>13. Nuestro contenido</h2>
      <p>El texto, diseño, guías y software de este sitio pertenecen a Debtify, Inc. o a nuestros licenciantes. Puedes leerlos y compartirlos para uso personal, pero no copiarlos, republicarlos ni reutilizarlos comercialmente sin nuestro permiso escrito.</p>

      <h2>14. Empresas asociadas y otros enlaces</h2>
      <p>Nombramos a la empresa asociada antes de que firmes y seleccionamos a los socios con cuidado, pero son negocios independientes. No somos responsables de sus actos u omisiones, y tu programa se rige por tu contrato con ellos. Cuando enlazamos a otras organizaciones — una agencia de asesoría de crédito, el IRS, un recurso de quiebra — no controlamos esos sitios y no somos responsables de su contenido.</p>

      <h2>15. Cambios</h2>
      <p>Podemos modificar o discontinuar partes del servicio. Si cambiamos estos términos, publicaremos la nueva versión aquí con nueva fecha y número de versión. Continuar usando el sitio después significa que aceptas los nuevos términos.</p>

      <h2>16. Exención de garantías</h2>
      <p>El sitio y la consulta se ofrecen "tal cual". No garantizamos que califiques, que algún acreedor acepte liquidar ni que alguna estimación resulte precisa. Debtify no da asesoría legal, financiera ni fiscal.</p>

      <h2>17. Responsabilidad</h2>
      <p>En la máxima medida que permita la ley, Debtify no es responsable de pérdidas indirectas, incidentales o consecuentes derivadas del uso de este sitio. Nada en estos términos limita ningún derecho que tengas bajo la ley de protección al consumidor, ni ninguna responsabilidad que no pueda excluirse legalmente.</p>

      <h2>18. Disputas</h2>
      <p>Estos términos se rigen por las leyes del Estado de California, sin tener en cuenta las normas de conflicto de leyes. [Decisión del asesor legal: cláusula de arbitraje con renuncia a demanda colectiva, o tribunales.]</p>

      <h2>19. General</h2>
      <p>Si alguna parte de estos términos se declara inaplicable, el resto sigue vigente. No hacer cumplir un término no implica renuncia al mismo. Podemos transferir nuestros derechos y obligaciones a otra empresa, por ejemplo si el negocio se vende; tú no puedes transferir los tuyos. Estos términos, junto con nuestra política de privacidad y nuestras divulgaciones, constituyen el acuerdo completo entre tú y Debtify sobre este sitio.</p>

      <h2>20. Contacto</h2>
      <p>{MAIL} · {BRAND.supportPhone} · {BRAND.address}</p>
    </Doc>
  );
  return (
    <Doc title="Terms of Conditions">
      <h2>1. What Debtify is, and what these terms cover</h2>
      <p>Debtify is a technology platform. We are not a lender, law firm, credit counselling agency, credit repair organization or debt settlement company, and we do not negotiate with creditors. These terms cover this website and the eligibility check. They do not govern your program. If you enrol, your program is governed by a separate agreement between you and a licensed partner company, which is named on screen before you sign. If anything in these terms conflicts with that agreement, that agreement governs your program.</p>

      <h2>2. Who can use it</h2>
      <p>You must be at least 18, resident in a US state where one of our partner programs is available, and able to enter a binding agreement. Debt settlement is not available in every state, and we tell you within the first few questions whether it is available where you live.</p>

      <h2>3. Your application</h2>
      <p>You do not create an account. Your application is saved against the device and browser you used. If you lose access to that device, contact us and we will help you recover your application. You are responsible for the accuracy of what you tell us. We rely on it to assess you and to produce your estimate.</p>

      <h2>4. The check, and the welcome call</h2>
      <p>The check takes about five minutes. You answer three questions before we ask for your name. We then verify your identity, obtain your consumer report with your permission, and show you an estimate together with the costs and risks. Before any program can start there is one short welcome call, which is recorded, to confirm you understood what you are signing. It is not a sales call. Enrolment cannot be completed without it.</p>
      <p>During the check, a guide called Jay explains each question. Jay is automated software, not a person, and does not give financial, legal or tax advice. If you want to speak to a person, you can ask at any point.</p>

      <h2>5. Estimates</h2>
      <p>Any figure we show you before you sign — deposit, program length, total cost — is an estimate and an illustration. It is not an offer and not a guarantee. What actually happens depends on what your creditors agree to and on you keeping up your deposits. Creditors are under no obligation to negotiate. Some refuse, and a program can end with debts still outstanding.</p>

      <h2>6. Risks you should understand before you enrol</h2>
      <p>These are set out in full on our <Link to="/legal/disclosures">disclosures page</Link> and are shown to you one at a time, each acknowledged separately, before you can enrol:</p>
      <ul>
        <li>A settlement program will lower your credit score, and the missed payments can stay on your credit report for up to seven years.</li>
        <li>Creditors may keep contacting you and may sue you. A judgment can allow wages to be garnished or a bank account levied.</li>
        <li>Balances may grow with fees and interest before they are settled.</li>
        <li>Forgiven debt may be taxable, and you may receive a 1099-C.</li>
        <li>Not every debt will settle. Most programs run 30 to 48 months.</li>
      </ul>

      <h2>7. Fees</h2>
      <p>Debtify does not charge you anything. Debtify is paid by partner companies when a customer enrols. Where you give the optional permission for partner companies to contact you, we may be paid for that introduction.</p>
      <p>Your partner company charges a program fee. That fee is a percentage of the debt you enrol, capped by state law where a cap applies, and is charged only after all three of these have happened: a debt has been settled, you agreed to that settlement, and you made a payment on it. It is charged for each debt as that debt settles, not all at once, and never for debts that have not settled. Your exact figures are shown on screen before you sign, and the terms are set out in your agreement with the partner company.</p>

      <h2>8. Your dedicated account</h2>
      <p>If you enrol, your deposits go into an account opened in your own name at an FDIC-insured bank and run by an independent administrator — one that is not owned by, affiliated with, or paid referral fees by your partner company or by Debtify. You own the money in that account, including any interest it earns. Debtify never holds, touches or moves it. You can withdraw it at any time.</p>

      <h2>9. Cancelling</h2>
      <p>You may stop at any time, with no penalty from Debtify. The money in your dedicated account is yours and is returned to you, apart from fees the account administrator has already charged and fees properly earned by your partner company on debts that were settled. Stopping does not undo what has already happened. If you leave part-way through, you may have taken the credit damage without having completed the settlements.</p>

      <h2>10. Electronic records and signatures</h2>
      <p>You agree to receive documents electronically and to sign them electronically rather than on paper. You may ask for a paper copy at any time at no charge, and you may withdraw this consent at any time — though you will not be able to complete enrolment online without it. To receive these documents you need a device with internet access, a current web browser and a working email address. You can update your email address at {MAIL}. This consent covers all documents relating to your application and enrolment.</p>

      <h2>11. Communications</h2>
      <p>We will email you about your application. If you give the optional contact permission, Debtify and companies on our published partner list may call or text you, including with automated technology. That permission is never required and never changes the program you are offered. You can withdraw it at any time by replying STOP or telling us any other way.</p>

      <h2>12. Acceptable use</h2>
      <p>Don't misuse the service, try to access anyone else's information, interfere with its security, scrape or copy it at scale, or submit information that isn't yours or isn't true. We may suspend or end your access if you do.</p>

      <h2>13. Our content</h2>
      <p>The text, design, guides and software on this site belong to Debtify, Inc. or our licensors. You may read and share them for your own use, but not copy, republish or reuse them commercially without our written permission.</p>

      <h2>14. Partner companies and other links</h2>
      <p>We name the partner company before you sign and we select partners carefully, but they are independent businesses. We are not responsible for their acts or omissions, and your program is governed by your agreement with them. Where we link to other organisations — a credit counselling agency, the IRS, a bankruptcy resource — we do not control those sites and are not responsible for their content.</p>

      <h2>15. Changes</h2>
      <p>We may change or discontinue parts of the service. If we change these terms, we will post the new version here with a new date and version number. Continuing to use the site after that means you accept the new terms.</p>

      <h2>16. Disclaimers</h2>
      <p>The site and the check are provided "as is". We do not warrant that you will qualify, that any creditor will settle, or that any estimate will prove accurate. Debtify does not give legal, financial or tax advice.</p>

      <h2>17. Liability</h2>
      <p>To the fullest extent the law allows, Debtify is not liable for indirect, incidental or consequential losses arising from your use of this site. Nothing in these terms limits any right you have under consumer-protection law, or any liability that cannot lawfully be excluded.</p>

      <h2>18. Disputes</h2>
      <p>These terms are governed by the laws of the State of California, without regard to conflict-of-law rules. [Counsel decision: arbitration clause with class-action waiver, or courts.]</p>

      <h2>19. General</h2>
      <p>If any part of these terms is found unenforceable, the rest continues to apply. Our failure to enforce a term is not a waiver of it. We may transfer our rights and obligations to another company, for example if the business is sold; you may not transfer yours. These terms, together with our privacy policy and our disclosures, are the whole agreement between you and Debtify about this site.</p>

      <h2>20. Contact</h2>
      <p>{MAIL} · {BRAND.supportPhone} · {BRAND.address}</p>
    </Doc>
  );
}

export function Contact() {
  const { lead, openChat, lang } = useApp();
  const es = lang === "es";
  return (
    <Doc title={es ? "Contacto" : "Contact us"}>
      <div className="cols">
        <div className="panel stack">
          <h3>{es ? "Pregúntale a Jay" : "Ask Jay"}</h3>
          <p className="small">{es ? "Respuestas inmediatas sobre tarifas, crédito, plazos y lo que sigue." : "Instant answers about fees, credit, timing and what happens next."}</p>
          <Link className="btn as-link narrow" to="/apply" onClick={() => setTimeout(openChat, 50)}>{es ? "Abrir el chat" : "Open the chat"}</Link>
        </div>
        <div className="panel stack">
          <h3>{es ? "Habla con un asesor de deudas" : "Talk to a debt counsellor"}</h3>
          <p className="small">{es ? "Lunes a viernes, 9 a. m. a 6 p. m. (hora del Este)." : "Monday to Friday, 9am to 6pm Eastern."}</p>
          <p>{BRAND.supportPhone && <><b>{BRAND.supportPhone}</b><br /></>}{MAIL}</p>
        </div>
      </div>
      <h2>{es ? "Si estás pasando por un momento difícil" : "If you're going through a hard time"}</h2>
      <p>{es ? "Si estás en peligro o piensas hacerte daño, llama o envía un mensaje al 988 (EE. UU.)." : "If you're in danger or thinking about harming yourself, call or text 988 (US)."}</p>
    </Doc>
  );
}

export function NotFound() {
  const { a } = useApp();
  // Tell search engines not to index unknown addresses, and fix the tab title.
  useEffect(() => {
    document.title = `${a.notFoundH} · Debtify`;
    const m = document.createElement("meta");
    m.name = "robots"; m.content = "noindex";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);
  return (
    <SiteLayout>
      <div className="page center pad">
        <h1>{a.notFoundH}</h1>
        <p className="sub">{a.notFoundSub}</p>
        <Link className="btn as-link narrow" to="/">{a.home}</Link>
      </div>
    </SiteLayout>
  );
}
