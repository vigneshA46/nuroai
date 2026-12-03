import { verifiedContacts } from "../data/navigation";

function buildContactMailtoUrl(payload) {
  const subject = encodeURIComponent(
    `${payload.inquiryType || "Inquiry"}${payload.product ? ` — ${payload.product}` : ""} (${payload.name})`
  );
  const lines = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.company ? `Company: ${payload.company}` : null,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.studentCount ? `Students: ${payload.studentCount}` : null,
    payload.inquiryType ? `Inquiry Type: ${payload.inquiryType}` : null,
    payload.product ? `Product / Solution: ${payload.product}` : null,
    "",
    payload.message,
  ].filter((line) => line !== null);

  return `mailto:${verifiedContacts.primaryEmail}?subject=${subject}&body=${encodeURIComponent(lines.join("\n"))}`;
}

/**
 * Submits inquiry/demo form payloads to VITE_CONTACT_FORM_ENDPOINT when configured,
 * or returns a direct email draft link addressed to NuroAI when no API endpoint is set.
 */
export async function submitContactInquiry(payload) {
  const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim();

  if (!endpoint) {
    return {
      status: "mailto",
      mailtoUrl: buildContactMailtoUrl(payload),
      message:
        "Open your email client below with your inquiry pre-filled for our team, or call us directly using the mobile numbers listed on this page.",
    };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Submission failed with status ${response.status}`);
  }

  return {
    status: "sent",
    message: "Your demo request has been submitted. Our team will follow up shortly.",
  };
}
