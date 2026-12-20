"use server";

/**
 * Contact form handler.
 *
 * If CONTACT_WEBHOOK_URL is set (server-only env var), validated messages are
 * POSTed to it as JSON. That works with a Make.com or n8n webhook, or with
 * Formspree. If it is not set, the form runs in demo mode: input is validated,
 * nothing is sent, and the UI says so plainly.
 */

export type ContactState =
  | { status: "idle" }
  | {
      status: "invalid";
      errors: Partial<Record<"name" | "email" | "message", string>>;
      values: { name: string; email: string; message: string };
    }
  | { status: "sent" }
  | { status: "demo" }
  | { status: "error"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_FILL_MS = 2500; // humans don't submit a form 2.5 s after it loads

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  // Spam protection: a hidden honeypot field and a minimum fill time.
  // Bots are told the message was sent, so they get no signal to adapt to.
  const honeypot = String(formData.get("company_website") ?? "");
  const startedAt = Number(formData.get("started_at") ?? 0);
  if (honeypot || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "sent" };
  }

  const errors: Partial<Record<"name" | "email" | "message", string>> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email))
    errors.email = "Please enter a valid email address.";
  if (message.length < 20)
    errors.message =
      "Please add a little more detail (at least 20 characters).";
  if (message.length > 5000)
    errors.message = "Please keep it under 5,000 characters.";
  if (Object.keys(errors).length)
    return { status: "invalid", errors, values: { name, email, message } };

  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) return { status: "demo" };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        message,
        source: "portfolio-contact-form",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return { status: "sent" };
  } catch (err) {
    console.error("[contact] delivery failed", err);
    return {
      status: "error",
      message:
        "Your message couldn't be delivered. Please email me directly instead.",
    };
  }
}
