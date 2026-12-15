import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { SiteLayout } from "../components/Layout.jsx";
import { BRAND } from "@shared/config/brand.js";

const MAIL = <a href={`mailto:${BRAND.supportEmail}`}>{BRAND.supportEmail}</a>;

// Drafted 15 December 2026. Bracketed items are decisions for US counsel — not gaps in drafting.
const UPDATED = "December 2026";

function Doc({ title, children }) {
  useEffect(() => { document.title = `${title} · Debtify`; }, [title]);
  const { lang } = useApp();
  return (
    <SiteLayout>
      <article className="page doc legal">
        <h1>{title}</h1>
        <p className="small">Last updated {UPDATED}{lang === "es" ? " · La versión en español estará disponible pronto." : ""}</p>
        {children}
      </article>
    </SiteLayout>
  );
}

export function Privacy() {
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
      <p>We do not use cookies for advertising or measurement. We use only what is needed to make the site work and to keep your application open. If this changes, we will describe here what is used, what it collects, and how to opt out.</p>

      <h2>17. Changes to this policy</h2>
      <p>We will post changes here with a new date and version number. If a change is significant, we will tell you by email before it takes effect.</p>

      <h2>18. Contact</h2>
      <p>{MAIL} · {BRAND.supportPhone} · {BRAND.address}</p>
    </Doc>
  );
}

export function Terms() {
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
          <Link className="btn as-link narrow" to={lead ? "/dashboard" : "/apply"} onClick={() => setTimeout(openChat, 50)}>{es ? "Abrir el chat" : "Open the chat"}</Link>
        </div>
        <div className="panel stack">
          <h3>{es ? "Habla con un asesor de deudas" : "Talk to a debt counsellor"}</h3>
          <p className="small">{es ? "Lunes a viernes, 9 a. m. a 6 p. m. (hora del Este)." : "Monday to Friday, 9am to 6pm Eastern."}</p>
          <p>{BRAND.supportPhone && <><b>{BRAND.supportPhone}</b><br /></>}{MAIL}</p>
          {lead && <p className="small">{es ? "Desde tu panel puedes pedir que te llamemos." : "From your dashboard you can request a call back."}</p>}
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
