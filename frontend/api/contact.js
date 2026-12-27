// Vercel Function behind the contact form. Emails each message through Resend.
const LIMITS = { name: 120, email: 200, message: 5000 };
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const answer = (status, error) => Response.json(error ? { error } : { ok: true }, { status });

export async function POST(request) {
  const { RESEND_API_KEY, PUBLIC_CONTACT_EMAIL, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !PUBLIC_CONTACT_EMAIL) {
    console.error("Contact form needs RESEND_API_KEY and PUBLIC_CONTACT_EMAIL");
    return answer(503, "Not set up");
  }

  // Browsers always send Origin on a POST, so this turns away forms hosted elsewhere.
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) {
    return answer(403, "Wrong origin");
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return answer(400, "Invalid message");
  }

  // People never see this field. Bots tend to fill it in.
  if (body?.extra) return answer(400, "Invalid message");

  const fields = {};
  for (const [key, limit] of Object.entries(LIMITS)) {
    const value = typeof body?.[key] === "string" ? body[key].trim() : "";
    if (!value || value.length > limit) return answer(400, `Check the ${key} field`);
    fields[key] = value;
  }
  if (!EMAIL.test(fields.email)) return answer(400, "Check the email field");

  const name = fields.name.replace(/\s+/g, " ");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // Resend's shared sender only delivers to the Resend account's own address.
        from: CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [PUBLIC_CONTACT_EMAIL],
        reply_to: fields.email,
        subject: `Portfolio message from ${name}`,
        text: `${fields.message}\n\n${name}\n${fields.email}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("Resend refused the message", response.status, await response.text());
      return answer(502, "Not sent");
    }
  } catch (error) {
    console.error("Could not reach Resend", error);
    return answer(502, "Not sent");
  }
  return answer(200);
}
