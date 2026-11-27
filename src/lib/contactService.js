/**
 * Submits inquiry/demo form payloads when VITE_CONTACT_FORM_ENDPOINT is configured.
 * Returns a transparent local preview status when no backend endpoint is configured yet.
 */
export async function submitContactInquiry(payload) {
  const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim();

  if (!endpoint) {
    return {
      status: "unconfigured",
      message:
        "No form endpoint configured (VITE_CONTACT_FORM_ENDPOINT is empty). Configure your Formspree or backend API endpoint in .env to enable live submissions.",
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
