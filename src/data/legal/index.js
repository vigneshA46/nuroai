import { legal } from "./config";
import { classbaseTerms } from "./classbaseTerms";
import { classbaseRefund } from "./classbaseRefund";
import { classbasePrivacy } from "./classbasePrivacy";
import { companyPrivacy } from "./companyPrivacy";

/**
 * Legal and support pages, per product and company-wide.
 *
 * A page with an empty `sections` list shows a clean "being finalised" notice, so a page can be
 * linked before its text is ready. To publish a page, fill in `sections` and set `updated`
 * (for example "3 December 2026"). Each section is:
 *   { id: "payment", heading: "Payment", paragraphs: ["..."], bullets: ["..."] }
 */

/** The tabs shown under every product page's hero, in order. */
export const productPageTabs = [
  { key: "terms", label: "Terms & Conditions" },
  { key: "refund-policy", label: "Refund Policy" },
  { key: "privacy", label: "Privacy" },
  { key: "support", label: "Support" },
  { key: "demo", label: "Request a Demo" },
];

export const productLegal = {
  classbase: {
    terms: {
      title: "Terms & Conditions",
      description: "The terms that apply when an institute uses ClassBase.",
      updated: legal.updated,
      sections: classbaseTerms,
    },
    "refund-policy": {
      title: "Refund Policy",
      description: "When and how ClassBase subscription fees can be refunded.",
      updated: legal.updated,
      sections: classbaseRefund,
    },
    privacy: {
      title: "Privacy",
      description:
        "How ClassBase handles the data of institutes, their staff and their students.",
      updated: legal.updated,
      sections: classbasePrivacy,
    },
  },
};

export const companyLegal = {
  privacy: {
    title: "Privacy Policy",
    description: "How NuroAI collects, uses and protects personal information.",
    updated: legal.updated,
    sections: companyPrivacy,
  },
};

/** Support details per product. Contact numbers come from verifiedContacts. */
export const productSupport = {
  classbase: {
    // TODO: confirm these before launch.
    hours: "Monday to Saturday, 10:00 to 18:00 IST",
    responseTime: "We reply within one working day",
    faqs: [
      {
        q: "A student forgot their password. What do I do?",
        a: "Open the student in Users and choose Reset password. ClassBase shows a one-time temporary password to give them, and asks them to choose their own at the next sign-in.",
      },
      {
        q: "How do I add many students at once?",
        a: "Use Import students in Users and upload a spreadsheet with name, email and, if you like, phone numbers. Rows with a problem are listed with the reason, and the rest are still added.",
      },
      {
        q: "Emails are not reaching my students.",
        a: "Ask the student to check their spam folder and confirm the email address on their profile. Email alerts can also be switched off per type in Notification settings. If it still fails, contact us with the student's email address.",
      },
      {
        q: "Can I send a message to a whole batch?",
        a: "Yes. Owners and directors can write to students by email from Notifications, choosing a batch, a course or everyone. WhatsApp chat links are available from the fees, attendance and batch screens.",
      },
      {
        q: "How do I ask for a refund or cancel my plan?",
        a: "Write to us from the form below with your institute name and the reason. See the Refund Policy for what applies.",
      },
    ],
  },
};
