import { legal as L } from "./config";

export const companyPrivacy = [
  {
    id: "who",
    heading: "Who we are",
    paragraphs: [
      `${L.entity}, ${L.entityDetail} ("NuroAI", "we"), builds software products including Classbase, an LMS for institutes, and provides AI automation and custom software services. This policy explains how we handle personal information on our website and when you contact us or buy from us.`,
      "If you are a student, parent or staff member whose institute uses Classbase, your institute decides how your learning data is used. Please read the Classbase Privacy page for how that data is handled.",
    ],
  },
  {
    id: "collect",
    heading: "What we collect",
    bullets: [
      "What you give us: your name, email address, phone number, organisation, and the message you send when you fill in a contact, demo or support form, or write to us.",
      "Business information about customers: names and contact details of institute owners and staff, billing details, invoices and payment references, and support history.",
      "Technical data from our website: your browser, device and approximate location from your IP address, pages visited and when, which helps us keep the site working and secure.",
    ],
  },
  {
    id: "use",
    heading: "How we use it",
    bullets: [
      "To reply to your enquiry, arrange demos and give support.",
      "To set up and run customer accounts, bill customers and meet tax and accounting rules.",
      "To keep our website and products secure, find faults and prevent misuse.",
      "To tell customers about important changes to our products and terms.",
      "To send marketing messages about our products, only where you have agreed, and you can stop them at any time.",
    ],
  },
  {
    id: "consent",
    heading: "Consent and your choices",
    paragraphs: [
      "We ask for only what we need, and when we rely on your consent we say so at the point of collecting it. You can withdraw consent, for example by asking us to stop marketing emails, by writing to " + L.email + ". Withdrawing does not affect what we did before, and some data we must keep because the law requires it.",
    ],
  },
  {
    id: "sharing",
    heading: "Who we share it with",
    paragraphs: [
      "We do not sell personal information. We share it only with service providers that help us run the business (such as website hosting, email delivery, payment and accounting tools), with advisers, and with authorities where the law requires it. These providers act under contract and may only use the information to provide their service to us. Some may process data outside India.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies and analytics",
    paragraphs: [
      "Our website may use cookies or similar tools that are needed for it to work, and, where we add them, to measure how it is used. We will tell you and ask first where the law requires it. You can control cookies in your browser settings.",
    ],
  },
  {
    id: "retention",
    heading: "How long we keep it",
    paragraphs: [
      "We keep enquiries for as long as needed to deal with them and for a reasonable period afterwards, customer records for as long as the customer relationship lasts, and invoices and tax records for as long as the law requires. After that we delete or anonymise the information.",
    ],
  },
  {
    id: "security",
    heading: "Security",
    paragraphs: [
      "We use reasonable technical and organisational measures to protect personal information, including encryption in transit, access controls and monitoring. No online system is completely secure, so we cannot guarantee absolute security. If a breach affects you, we will tell you and the authorities as the law requires.",
    ],
  },
  {
    id: "children",
    heading: "Children",
    paragraphs: [
      "Our website and business services are meant for adults and organisations. We do not knowingly collect personal information from children through our website. If you believe a child has sent us information, write to us and we will delete it.",
    ],
  },
  {
    id: "rights",
    heading: "Your rights",
    paragraphs: [
      `Under India's Digital Personal Data Protection Act, 2023, you can ask us what personal data we hold about you, to correct or update it, to erase it when it is no longer needed, to get help with a grievance, and to nominate someone to act for you if you die or are unable to. Write to ${L.email} and we will respond within a reasonable time.`,
    ],
  },
  {
    id: "grievance",
    heading: "Grievance Officer and contact",
    paragraphs: [
      `Grievance Officer: ${L.grievanceOfficer}. Email ${L.email}. Phone ${L.phone} (${L.supportHours}). Address: ${L.address}. We aim to resolve complaints within 30 days.`,
    ],
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    paragraphs: [
      `We may update this policy from time to time. The date at the top shows when it was last changed. This version is dated ${L.updated}.`,
    ],
  },
];
