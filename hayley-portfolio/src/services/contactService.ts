export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactMessage(values: ContactFormValues): Promise<void> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

  if (!endpoint) {
    throw new Error("Contact form is not configured.");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(values),
  });

  // fetch only throws on network failure, so check the HTTP status ourselves.
  if (!response.ok) {
    throw new Error("Your message could not be sent. Please try again.");
  }
}
