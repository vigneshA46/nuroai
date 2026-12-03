import { legal as L } from "./config";

export const classbasePrivacy = [
  {
    id: "overview",
    heading: "Who is responsible for your data",
    paragraphs: [
      "Classbase is used by institutes to run teaching and administration. Two different roles matter here.",
    ],
    bullets: [
      "For students, parents, tutors and other people added by an institute: the institute decides why and how their data is used. In the language of India's Digital Personal Data Protection Act, 2023 (the DPDP Act), the institute is the data fiduciary and NuroAI is its data processor. We handle that data only on the institute's instructions.",
      `For the institute's own owners and contacts (for example, who signed up and who pays): we decide how that data is used for sign-up, billing and support, so ${L.entity} is the data fiduciary for it.`,
    ],
  },
  {
    id: "collect",
    heading: "What data Classbase holds",
    paragraphs: ["The Institute decides what to enter, and the Service holds the following kinds of data."],
    bullets: [
      "Account details: name, email address, role, branch, and a securely hashed password (we never store passwords in readable form).",
      "Contact details the Institute chooses to add: phone numbers, and a parent or guardian phone number.",
      "Learning and academic records: courses and batches joined, lesson progress, attendance, test attempts and scores, assignments, certificates.",
      "Fee and payment records entered by the Institute's staff: plans, instalments, receipts and references, wallet balance, promo and referral records. Classbase does not collect card or bank-account numbers from students.",
      "Content: videos, documents, images and logos that the Institute uploads or links.",
      "Security and usage data: sign-in times, device and browser details, IP addresses, signed-in devices, an audit log of changes made by staff, and error records.",
      "Messages: a record of emails sent through the Service (the recipient, subject and delivery status), and a note when staff open a WhatsApp chat link for a student or parent.",
    ],
  },
  {
    id: "use",
    heading: "How the data is used",
    paragraphs: ["Only to provide and protect the Service for the Institute, which means:"],
    bullets: [
      "signing people in and keeping accounts secure, including two-step sign-in and device limits;",
      "running courses, timetables, attendance, tests, fees and certificates for the Institute;",
      "sending the emails the Institute asks for, such as class reminders, fee reminders, test results, certificates and announcements;",
      "showing a learner's name and email as a moving watermark on protected video, to discourage sharing;",
      "supporting the Institute when it contacts us, fixing faults, and preventing misuse;",
      "meeting legal duties, such as responding to lawful requests from authorities.",
    ],
  },
  {
    id: "no-ads",
    heading: "What we do not do",
    bullets: [
      "We do not sell personal data.",
      "We do not use student data for advertising, profiling for marketing, or tracking of children's behaviour.",
      "We do not use student data to train AI models.",
      "We do not send WhatsApp messages ourselves. A WhatsApp chat link opens a chat on the staff member's own phone or computer, with a message the staff member can read and edit before sending.",
    ],
  },
  {
    id: "children",
    heading: "Children's data",
    paragraphs: [
      "Many learners on Classbase are under 18. The DPDP Act requires verifiable consent from a parent or guardian before a child's data is processed, subject to the exceptions the law gives, including for educational institutions in some situations. The Institute, as the data fiduciary, is responsible for obtaining that consent and for choosing what data it collects about each child.",
      "Classbase is built to help: it only holds what the Institute enters, it does not track learners for advertising, and it lets the Institute remove a person's access and records. Parents who have a question about a child's data should contact the child's institute first.",
    ],
  },
  {
    id: "sharing",
    heading: "Who else handles the data",
    paragraphs: [
      "We use a small number of trusted service providers (sub-processors) to run Classbase. They handle data only to provide their service to us, under contract and with security obligations. We will give an Institute the names of our current providers on written request, under confidentiality.",
    ],
    bullets: [
      "Cloud hosting and database providers, which run the application and store its data.",
      "Cloud file-storage providers, which store uploaded files such as lesson videos, documents, images and logos.",
      "Email delivery providers, which send the emails that the Institute asks the Service to send.",
      "Where an Institute links a video, document or meeting from another service, that service receives what the learner's browser sends it when they open it.",
    ],
  },
  {
    id: "disclosure",
    heading: "When we may share data",
    paragraphs: [
      "Apart from the providers above, we share personal data only with the Institute that owns it, with people the Institute authorises, or where the law requires, for example in response to a lawful order from a court or authority. We may also share data in a merger or sale of the business, provided the new owner continues to protect it under this page.",
      "Some of our providers may store or process data on servers outside India. Where that happens, we choose providers with appropriate security practices, and the transfer is made as the DPDP Act and the Government's rules allow.",
    ],
  },
  {
    id: "security",
    heading: "How we protect the data",
    bullets: [
      "Each institute's data is kept separate from every other institute's data, with controls that prevent one institute from seeing another's.",
      "Staff and students have different areas, with separate sign-in sessions, and staff permissions are limited by role and branch.",
      "Passwords are stored using a strong one-way hash. Staff can use two-step sign-in and manage their signed-in devices.",
      "Data is encrypted in transit with HTTPS. Uploaded files are kept in private storage with restricted access.",
      "Important actions by staff are recorded in a protected audit log.",
      "Access to our systems is limited to the people who need it, and the Service is monitored for errors and misuse.",
      "We tell the affected Institute without undue delay if we become aware of a personal data breach that affects its data, and we report cyber security incidents to the authorities where the law requires, including CERT-In.",
    ],
    paragraphs: [
      "No system is completely secure, and we cannot promise absolute security. The Institute also plays a part by choosing strong passwords, turning on two-step sign-in and removing people who leave.",
    ],
  },
  {
    id: "retention",
    heading: "How long we keep data",
    paragraphs: [
      "The Institute chooses how long to keep its records while it has an active plan. When a plan ends, we keep the Institute's data available for export for " + L.exportDays + " days, and delete it from live systems within " + L.deleteDays + " days after that. Copies in backups are removed as the backups expire.",
      "We may keep a limited record for longer where the law requires, for example invoices and tax records, or where it is needed to resolve a dispute. When a student or staff member is removed by the Institute, their personal details are removed from active use, and the history that the Institute needs for its records, such as past payments and attendance, may be kept in the Institute's records.",
    ],
  },
  {
    id: "rights",
    heading: "Your rights",
    paragraphs: [
      "Under the DPDP Act, a person whose data is held can ask to see what is held about them, to correct or update it, to have it erased when it is no longer needed, to get help with a complaint, and to nominate someone to exercise these rights on their behalf if they die or cannot do so.",
      `Students, parents and staff should send these requests to their institute, which decides on them. We help the institute to act on them. If you are not sure who to ask, write to us at ${L.email} and we will point you to the right institute. For data that we control ourselves, write to us and we will respond within a reasonable time, and no later than the law requires.`,
    ],
  },
  {
    id: "cookies",
    heading: "Cookies",
    paragraphs: [
      "Classbase uses cookies only to keep people signed in securely and to recognise a browser for security checks. These are necessary for the Service to work. We do not use advertising or tracking cookies in the admin panel or student portal.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to this page",
    paragraphs: [
      `We will update this page when our practices change, and for a material change we will tell Institutes by email or in the admin panel. The date at the top shows when it was last updated.`,
    ],
  },
  {
    id: "grievance",
    heading: "Complaints and contact",
    paragraphs: [
      `If you have a concern about how data is handled in Classbase, please write to our Grievance Officer, ${L.grievanceOfficer}, at ${L.email}, or at ${L.address}. We will acknowledge your message promptly and aim to resolve it within 30 days. If you are not satisfied, you may complain to the Data Protection Board of India once it is operating, as the DPDP Act provides.`,
      "For data in a particular institute's records, you can also contact that institute directly.",
    ],
  },
];
