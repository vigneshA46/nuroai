import { legal as L } from "./config";

export const classbaseTerms = [
  {
    id: "about",
    heading: "About these terms",
    paragraphs: [
      `These Terms and Conditions ("Terms") are an agreement between ${L.entity} ("NuroAI", "we", "us"), ${L.entityDetail}, and the institute, academy, school, company or other organisation that signs up for Classbase (the "Institute", "you"). They apply to the Classbase platform, which includes the institute admin panel, the student portal, and the related websites, apps and services (together, the "Service").`,
      "By creating an account, accepting an order form or quotation, or using the Service, the person doing so confirms that they are authorised to bind the Institute and that the Institute accepts these Terms. If you do not agree, please do not use the Service.",
      "Classbase is a business service. It is sold to institutes, not to individual students. Students and staff use it through the Institute's account, as explained in section 7.",
    ],
  },
  {
    id: "definitions",
    heading: "Key words we use",
    bullets: [
      "Institute: the organisation that has signed up and holds the account.",
      "Authorised Users: the owners, directors, tutors, students and guests whom the Institute adds to the Service.",
      "Institute Data: everything the Institute and its Authorised Users put into the Service, including student and staff details, courses, lessons, videos, documents, timetables, attendance, test answers and results, fee plans and payment records.",
      "Plan: the package, number of branches or students, price and billing period agreed in the order form, quotation or sign-up screen.",
      "Order Form: the quotation, invoice, email or online sign-up that records the Plan and fees.",
    ],
  },
  {
    id: "service",
    heading: "What the Service provides",
    paragraphs: [
      "Classbase lets an Institute run its teaching and operations online: branches and people, courses and protected lessons, batches and timetables, attendance, tests and assignments, fees and payment records, certificates, internships, email announcements, WhatsApp chat links, reports and security controls such as two-step sign-in.",
      "We provide the Service with reasonable skill and care. Features may be added, improved or retired over time. If we remove a feature that you are paying for in a way that materially reduces the Service, we will tell you in advance and, if we cannot offer a fair alternative, handle your concern under the Refund Policy.",
      "Some parts of the Service depend on tools you choose or on third parties, such as the video or document links you add, your meeting links, and your own WhatsApp or email accounts. We are not responsible for those tools.",
    ],
  },
  {
    id: "accounts",
    heading: "Accounts and who can do what",
    paragraphs: [
      "We create the Institute's account and its first owner. The owner can add branches, directors, tutors and students, and decide what each role can do. The Institute is responsible for everything done through its accounts.",
    ],
    bullets: [
      "Keep sign-in details private. Do not share one login between several people.",
      "Turn on two-step sign-in for owners, directors and tutors. We strongly recommend it.",
      "Remove or deactivate people who leave the Institute, and reset passwords when you suspect misuse.",
      "Tell us promptly at " + L.email + " if you believe an account has been accessed without permission.",
      "Information you give us, including contact details and billing details, must be true and kept up to date.",
    ],
  },
  {
    id: "institute-responsibilities",
    heading: "What the Institute is responsible for",
    paragraphs: [
      "You decide what data goes into the Service and why. For that reason you are responsible for the following.",
    ],
    bullets: [
      "Lawful use of personal data. You must have a lawful basis to collect and use the personal data of your students, parents and staff, and you must give them any notices the law requires. This includes the rules that apply to children under 18 under India's Digital Personal Data Protection Act, 2023, such as obtaining a parent's or guardian's consent where the law requires it.",
      "Your content. You must own, or have permission to use, every video, document, question, image, logo and other material you upload or link. Do not upload material that infringes someone's copyright or is unlawful.",
      "Your students' fees. Fees, refunds, wallet credit, promo codes and certificates that you set up in Classbase are between you and your students. Classbase only records them and helps you manage them. You are responsible for your own tax, receipts and refund decisions.",
      "Messages you send. You are responsible for announcements, emails and WhatsApp messages that you send or start through the Service, and for having permission to contact the people you message.",
      "Your own policies. Your students may need your terms, privacy notice and refund rules. We provide the platform; the Institute provides these to its learners.",
    ],
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use",
    paragraphs: ["You and your Authorised Users must not:"],
    bullets: [
      "break any law, or use the Service for anything harmful, fraudulent, abusive, hateful or sexually explicit;",
      "upload malware, or try to disrupt, overload, probe or break into the Service or other institutes' data;",
      "bypass the Service's protections, for example by sharing paid course videos outside the platform, removing learner watermarks, or avoiding stream and device limits;",
      "copy, resell, sub-license or reverse engineer the Service, except where the law allows;",
      "use the Service to build a competing product, or use automated tools to collect data from it;",
      "send spam or unsolicited bulk messages through announcements or other features.",
    ],
  },
  {
    id: "students-and-staff",
    heading: "Students, tutors and other users",
    paragraphs: [
      "People using Classbase through your Institute must follow these Terms' acceptable-use rules. Their access, content and learning records belong to your Institute's account and are managed by your Institute. We act on the Institute's instructions about them, as described in the Privacy page.",
      "If a student or staff member has a question about their data, their fees or their course, they should contact the Institute first. We will help the Institute respond.",
    ],
  },
  {
    id: "fees",
    heading: "Plans, fees and payment",
    paragraphs: [
      "Fees are set out in the Order Form and are in Indian rupees unless the Order Form says otherwise. Fees do not include GST or other applicable taxes, which are added to the invoice at the rate in force. If tax deducted at source applies, you must give us the certificate.",
      "Fees are payable in advance for the billing period (monthly, quarterly or yearly) on the Plan. Unless the Order Form says otherwise, invoices are due on receipt. Payments may be made by bank transfer, UPI, card or another method we offer.",
      `If a payment is late, we will remind you. If it remains unpaid ${L.paymentGraceDays} days after our written notice, we may suspend the Service until it is paid. We will not delete your data only because a payment is late, and you can still ask for an export during the period described in section 10.`,
      "We may change our fees for a future billing period by giving at least " + L.noticeDays + " days' written notice. If you do not accept the change, you may cancel before the new fee takes effect.",
      "Setting up your account, importing data, training and custom work may carry separate one-time fees stated in the Order Form.",
      "Refunds are governed by our Refund Policy, which forms part of these Terms.",
    ],
  },
  {
    id: "trials",
    heading: "Demos and trials",
    paragraphs: [
      "A demo institute or trial may be offered free of charge. It is provided as is, may contain sample data, may be limited in features or time, and may be removed at any time. Do not put real student data into a demo or trial unless we have agreed in writing.",
    ],
  },
  {
    id: "term",
    heading: "Term, cancellation and suspension",
    paragraphs: [
      "These Terms start when you first accept them and last as long as you use the Service. Your Plan runs for the billing period and renews automatically for the same period unless you cancel before the renewal date, by writing to " + L.email + ". Cancelling stops future charges; it does not by itself entitle you to a refund of fees already paid, except as the Refund Policy says.",
      "Either of us may end the agreement if the other commits a material breach and does not fix it within 15 days of written notice, or immediately if the other becomes insolvent.",
      "We may suspend an account straight away, without notice, where needed to protect the Service, other institutes, or students: for example, for suspected security compromise, unlawful content, or serious misuse. We will restore the account once the issue is resolved, and we will tell you why where it is lawful to do so.",
      `After the agreement ends, we keep your Institute Data available for export for ${L.exportDays} days. After that, we delete it from live systems within ${L.deleteDays} days, and from backups on their normal cycle, unless the law requires us to keep it. Certificates already issued may remain verifiable through their public check links unless you ask us to remove them.`,
    ],
  },
  {
    id: "data",
    heading: "Your data and our use of it",
    paragraphs: [
      "The Institute owns its Institute Data. You give us a limited right to host, process, copy and display it only to provide the Service to you, to keep it secure, to fix problems, and as the law requires.",
      "For personal data in Institute Data, the Institute decides the purposes and means of processing, and NuroAI processes the data on the Institute's behalf. The Privacy page explains this, the security measures we use, the types of service providers we rely on, and how to exercise data rights. Please read it together with these Terms.",
      "We do not sell Institute Data, and we do not use student data for advertising.",
      "We may create anonymous statistics about how the Service is used (for example, how many tests are taken across all institutes) that do not identify any institute or person, and we may use these to improve the Service.",
    ],
  },
  {
    id: "ip",
    heading: "Intellectual property",
    paragraphs: [
      "NuroAI and its licensors own the Service, including its software, design, text, logos and the Classbase and NuroAI names. These Terms give you a limited, non-exclusive, non-transferable right to use the Service for your Institute's own operations while your Plan is active. Nothing else is transferred.",
      "You keep ownership of your content. You confirm that you have the right to use it and that, to our knowledge, it does not infringe anyone else's rights.",
      "If you give us suggestions or feedback, we may use them freely without obligation to you.",
    ],
  },
  {
    id: "confidentiality",
    heading: "Confidentiality",
    paragraphs: [
      "Each of us will keep the other's non-public business information confidential, use it only for the purposes of this agreement, and protect it with reasonable care. This does not apply to information that is public through no fault of ours, was already known, is independently developed, or must be disclosed by law or by a court or authority. The duty continues for three years after the agreement ends, and for as long as personal data is held.",
    ],
  },
  {
    id: "third-parties",
    heading: "Third-party services",
    paragraphs: [
      "To run Classbase we rely on service providers for hosting, file storage and email delivery. Some features, such as WhatsApp chat links, meeting links and linked videos, open or use services that belong to others and are governed by their own terms. We are not responsible for those services, and they may change or stop without affecting our obligations under these Terms.",
    ],
  },
  {
    id: "availability",
    heading: "Availability, support and maintenance",
    paragraphs: [
      `We aim to keep the Service available at all times and will use reasonable efforts to do so, but we do not promise it will be uninterrupted or free of errors. We may carry out maintenance, and where it is likely to cause disruption we will try to do it outside normal class hours and give notice.`,
      `Support is available through the Support page, ${L.email}, and our phone and WhatsApp numbers during ${L.supportHours}. We aim to reply within one working day. Any separate service-level commitment must be written in the Order Form.`,
      "You are responsible for your own internet connection, devices and browsers. We recommend that you keep your own copy of important records, and you can export many of them from the Service.",
    ],
  },
  {
    id: "warranty",
    heading: "Warranties and disclaimers",
    paragraphs: [
      "We warrant that we have the right to provide the Service and that we will provide it with reasonable care and skill. Except for that, the Service is provided \"as is\" and \"as available\". To the fullest extent the law allows, we do not make any other promises, including that the Service will meet every requirement of your Institute, or that results, test scores, attendance figures or reports are free from error.",
      "The Service is a tool. The Institute remains responsible for its academic decisions, certificates it issues, fee decisions and the accuracy of what its staff enter.",
    ],
  },
  {
    id: "liability",
    heading: "Limit of liability",
    paragraphs: [
      "Nothing in these Terms limits liability that cannot be limited by law, including liability for fraud or wilful misconduct.",
      "Subject to that, we are not liable for any indirect or consequential loss, loss of profit, loss of revenue, loss of goodwill, or loss of data that results from your own act or omission, and our total liability for all claims arising out of or in connection with the Service in any twelve-month period is limited to the fees you paid us for the Service in the twelve months before the event that gave rise to the claim.",
      "These limits apply to the fullest extent permitted by law, and they reflect the price at which the Service is offered.",
    ],
  },
  {
    id: "indemnity",
    heading: "Indemnity",
    paragraphs: [
      "The Institute will defend and compensate NuroAI against third-party claims, and the losses and reasonable costs that result, to the extent they arise from content the Institute uploads, the Institute's unlawful use of personal data, or a breach of the acceptable-use rules.",
      "We will defend and compensate the Institute against third-party claims that the Service, used as these Terms allow, infringes that third party's intellectual property rights in India. We may replace or modify the Service, or end the affected part and refund the fees for it, to resolve such a claim. This section states our entire responsibility for infringement claims.",
    ],
  },
  {
    id: "force-majeure",
    heading: "Events outside our control",
    paragraphs: [
      "Neither of us is liable for delay or failure caused by events beyond reasonable control, such as natural disasters, fire, war, government action, power or internet failure, outages of major cloud or network providers, or cyber attacks that could not reasonably have been prevented. This does not excuse a payment that is already due.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to these Terms",
    paragraphs: [
      `We may update these Terms from time to time. For a change that matters, we will tell the Institute's owner by email, or in the admin panel, at least ${L.noticeDays} days before it takes effect. If you continue to use the Service after that date, you accept the new Terms. If you do not agree, you may cancel before the change takes effect and ask for a refund of the unused part of the period you paid for after the notice.`,
      "The date at the top of this page shows when the Terms were last updated.",
    ],
  },
  {
    id: "notices",
    heading: "Notices",
    paragraphs: [
      `We may send notices to the email address of the Institute's owner, or show them in the admin panel. Notices to us should be sent to ${L.email}, with a copy to our registered address: ${L.address}.`,
    ],
  },
  {
    id: "law",
    heading: "Governing law and disputes",
    paragraphs: [
      "These Terms are governed by the laws of India. Please first contact us at " + L.email + " and give us a chance to fix the problem; most issues can be settled in that way.",
      `If a dispute cannot be settled within 30 days, it will be referred to a sole arbitrator appointed by mutual agreement, under the Arbitration and Conciliation Act, 1996. The seat and venue of arbitration will be ${L.city}, the language will be English, and the arbitrator's award will be final and binding. Subject to that, the courts at ${L.city}, ${L.state} will have exclusive jurisdiction, and either of us may approach them for urgent interim relief.`,
    ],
  },
  {
    id: "general",
    heading: "General",
    bullets: [
      "These Terms, the Order Form, the Refund Policy and the Privacy page are the whole agreement between us about the Service. If they conflict, the Order Form comes first for fees and plan details, and these Terms come first for everything else.",
      "If any part of these Terms is found to be unenforceable, the rest continues to apply.",
      "If we do not enforce a right straight away, we have not given it up.",
      "You may not transfer your rights under these Terms without our written consent. We may transfer ours as part of a merger, restructuring or sale of the business, with notice to you.",
      "We are independent contractors. Nothing in these Terms creates a partnership, agency or employment relationship.",
      "These Terms may be accepted electronically, and electronic records of acceptance are valid under the Information Technology Act, 2000.",
    ],
  },
  {
    id: "contact",
    heading: "Contact us",
    paragraphs: [
      `${L.entity}, ${L.address}. Email ${L.email}. Phone ${L.phone}. GSTIN ${L.gstin}.`,
    ],
  },
];
