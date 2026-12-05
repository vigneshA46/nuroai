import { legal as L } from "./config";

export const classbaseRefund = [
  {
    id: "scope",
    heading: "What this policy covers",
    paragraphs: [
      `This Refund Policy applies to fees that an institute pays ${L.entity} for ClassBase: subscriptions, setup and onboarding, and any add-ons. It is part of the ClassBase Terms and Conditions.`,
      "It does not cover money that students pay to their institute, such as course fees, instalments or wallet top-ups. Those are between the student and the institute (see section 8).",
    ],
  },
  {
    id: "demo",
    heading: "Demos and trials",
    paragraphs: [
      "A demo or trial is free, so there is nothing to refund. You are not charged unless you accept an Order Form or pay an invoice.",
    ],
  },
  {
    id: "first-purchase",
    heading: `${L.refundWindowDays}-day money-back period`,
    paragraphs: [
      `If you are not satisfied with ClassBase, you can ask for a full refund of your first subscription payment within ${L.refundWindowDays} days of paying it. Write to ${L.email} with your institute name and the reason, and we will refund it.`,
      "This applies once, to your first paid plan. It does not apply to renewals or to later upgrades (see section 4).",
    ],
    bullets: [
      "One-time setup, data import, training or custom development fees are refunded only for work we have not yet started. Work that has been delivered or started is charged for in proportion to the effort done.",
      "We may deduct payment-gateway or bank charges that we cannot recover, where they apply.",
    ],
  },
  {
    id: "after-window",
    heading: "After the money-back period",
    paragraphs: [
      "Subscription fees paid for a billing period are not refundable once the money-back period has passed, and we do not give partial refunds for unused time if you cancel early. When you cancel, your plan stays active until the end of the period you have paid for, so you can keep using it and exporting your data.",
    ],
  },
  {
    id: "renewals",
    heading: "Renewals",
    paragraphs: [
      "Plans renew automatically for the same period. To avoid being charged for a renewal, cancel before the renewal date by writing to " + L.email + ". If you were charged for a renewal and you tell us within 3 days of the charge that you did not want it, and you have not used the Service in the new period, we will refund it in full.",
    ],
  },
  {
    id: "we-refund",
    heading: "When we refund the unused part of a period",
    paragraphs: [
      "We will refund the fees for the unused part of your paid period, calculated by day, if:",
    ],
    bullets: [
      "we end your plan for reasons other than your breach of the Terms;",
      "we stop offering a feature that you rely on and cannot give you a fair alternative;",
      "a serious fault in the Service, which is our responsibility, stops you from using it for a significant part of your period and we have not fixed it within a reasonable time after you reported it; or",
      "we have charged you in error or more than once.",
    ],
  },
  {
    id: "not-refundable",
    heading: "What is not refundable",
    bullets: [
      "Fees for a period in which the account was suspended or ended because of a breach of the Terms, such as misuse or unlawful content.",
      "Fees for services already delivered, such as data imports, training sessions or custom work.",
      "Taxes we have already paid to the government on your invoice, except where the invoice itself was wrong (in which case we will issue a credit note and refund).",
      "Charges from your own bank or payment provider.",
      "Downgrades in the middle of a period. The lower price applies from the next period.",
    ],
  },
  {
    id: "students",
    heading: "Payments between students and institutes",
    paragraphs: [
      "ClassBase lets an institute record student fees, accept coin-wallet top-ups, run promo codes and decide its own refund rules. Whether a student gets a refund, how much, and how long it takes is decided by the institute, not by NuroAI, and the institute is responsible for it.",
      "Students who want a refund of fees or wallet balance should contact their institute. We can help the institute check the records, but we cannot refund a student on the institute's behalf.",
    ],
  },
  {
    id: "how",
    heading: "How to ask for a refund",
    bullets: [
      `Write to ${L.email}, or use the form on the ClassBase Support page.`,
      "Include your institute name, the invoice or payment reference, the date of payment, and the reason.",
      "We will confirm whether the request qualifies, normally within 3 working days.",
    ],
  },
  {
    id: "processing",
    heading: "How and when you get the money",
    paragraphs: [
      "Approved refunds are made to the original payment method, or by bank transfer if that is not possible, within 7 to 10 working days of approval. Your bank may take a few more days to show the credit. If the original payment had GST, we will issue a credit note for the refunded amount.",
      "If you dispute a charge with your bank before contacting us, we may pause the Service while the dispute is open. Please contact us first; we would like to put it right.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    paragraphs: [
      `We may update this policy, with notice as described in the Terms. A change applies to payments made after it takes effect. This policy was last updated on ${L.updated}.`,
    ],
  },
  {
    id: "contact",
    heading: "Questions",
    paragraphs: [`Write to ${L.email} or call ${L.phone} (${L.supportHours}).`],
  },
];
