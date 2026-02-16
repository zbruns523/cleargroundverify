import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const { type, applicantEmail, reviewerEmail, link } = body || {};

  // Optional real email via SendGrid
  const key = process.env.SENDGRID_API_KEY;
  if (key && applicantEmail) {
    try {
      await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: applicantEmail }], subject: "Background check request" }],
          from: { email: reviewerEmail || "no-reply@cleargroundverify.com" },
          content: [{ type: "text/plain", value: `Please complete your form: ${link}` }],
        }),
      });
    } catch (_) {}
  } else {
    // Dev fallback: log to server
    console.log("DEV notify:", { type, applicantEmail, reviewerEmail, link });
  }

  return NextResponse.json({ ok: true });
}
