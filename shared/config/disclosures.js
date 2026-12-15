const DISCLOSURES = {
  advance_fee: {
    key: "advance_fee",
    version: "2026-09-22.1",
    title: "You pay nothing until a debt is settled",
    body: [
      "A fee is charged only when a debt has been settled, you agreed to that settlement, and you've made a payment on it — for each debt as it settles, never all at once.",
      "Your monthly deposit is yours. It sits in your own account and funds the settlements. It is not a payment to us."
    ],
    acknowledgement: "I understand I pay no fee until a debt I agreed to settle has been settled and I have made a payment on it.",
    gate: "ack_advance_fee",
    tsr: "16 CFR 310.4(a)(5)"
  },
  dedicated_account: {
    key: "dedicated_account",
    version: "2026-09-22.1",
    title: "The money stays yours",
    body: [
      "Your dedicated account is opened in your name at an FDIC-insured bank and run by an independent administrator — one that is not owned by, affiliated with, or paid referral fees by the company running your program, or by Debtify.",
      "You own the money, including any interest it earns. You can withdraw it at any time. You can leave the program at any time without penalty, and your balance is returned to you, apart from fees already properly charged for debts that were settled."
    ],
    acknowledgement: "I understand the account is mine, I control it, and I can leave at any time without penalty.",
    gate: "ack_dedicated_account",
    tsr: "16 CFR 310.4(a)(5)(ii)"
  },
  credit_impact: {
    key: "credit_impact",
    version: "2026-09-22.1",
    title: "This will damage your credit score",
    body: [
      "Settlement works by stopping payments and negotiating. That means your accounts go delinquent. Your credit score will fall, and it may take years to recover."
    ],
    // Acknowledged by comprehension check, not a checkbox. See S17c.
    acknowledgement: "",
    gate: "comprehension_credit"
  },
  creditor_contact: {
    key: "creditor_contact",
    version: "2026-09-22.1",
    title: "Creditors can still call you \u2014 and can sue",
    body: [
      "While you are saving toward settlements, your creditors may keep contacting you. Some may file a lawsuit. Being in a program does not stop that.",
      "Interest and late fees usually keep adding up until an account is settled, so the balance can grow before it comes down."
    ],
    acknowledgement: "I understand creditors may keep contacting me, may sue me, and that fees and interest may keep accruing.",
    gate: "ack_creditor_contact"
  },
  tax: {
    key: "tax",
    version: "2026-09-22.1",
    title: "Forgiven debt may be taxable",
    body: [
      "If a creditor writes off part of what you owe, the IRS may treat the forgiven amount as income. You could receive a 1099-C and owe tax on it.",
      "There are exceptions \u2014 insolvency is a common one. We cannot advise you on tax. Talk to a tax professional about your situation."
    ],
    acknowledgement: "I understand forgiven debt may be taxable and that Debtify does not give tax advice.",
    gate: "ack_tax"
  }
};
export {
  DISCLOSURES
};
