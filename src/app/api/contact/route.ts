// src/app/api/contact/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { rateLimit, keyFor } from "@/lib/ratelimit";

export const runtime = "nodejs";

/** Strict, abuse-resistant validation */
const ContactSchema = z.object({
  name: z.string().trim().min(1, "name required").max(100),
  email: z
    .string()
    .email("valid email required")
    // extra header-injection guard: no control chars
    .refine((e) => !/[\r\n]/.test(e), "invalid email"),
  message: z
    .string()
    .trim()
    .min(5, "message too short")
    .max(5000, "message too long"),
  // Honeypot field: must be blank (do NOT render visibly in your form)
  hp: z.string().optional(),
});

function required(key: string): string {
  const v = process.env[key];
  if (!v || !v.trim()) throw new Error(`Missing required env var: ${key}`);
  return v;
}

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Very small “character whitelist” for plain-text to avoid weird control chars */
function toPlain(s: string) {
  return s.replace(/[^\x09\x0A\x0D\x20-\x7E\u00A0-\uFFFF]/g, "");
}

async function sendViaMailtrap(
  token: string,
  payload: {
    from: { email: string; name?: string };
    to: Array<{ email: string; name?: string }>;
    subject: string;
    text?: string;
    html?: string;
    headers?: Record<string, string>;
    category?: string;
  }
): Promise<boolean> {
  try {
    const res = await fetch("https://send.api.mailtrap.io/api/send", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const t = await res.text().catch(() => "");
      console.error("Mailtrap send error:", res.status, t);
      return false;
    }
    return true;
  } catch (e) {
    console.error("Mailtrap fetch error:", e);
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    // ---- Rate limit per IP (throttle abuse)
    const rlKey = keyFor(req as unknown as Request, "contact");
    if (!rateLimit(rlKey, 5, 60_000)) {
      return NextResponse.json({ error: "rate limited" }, { status: 429 });
    }

    // ---- Parse & validate
    const body = await req.json();
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "invalid payload", issues: parsed.error.issues },
        { status: 422 }
      );
    }
    const { name, email, message, hp } = parsed.data;

    // ---- Honeypot: if bots filled the hidden field, pretend success but drop it
    if (hp && hp.trim().length > 0) {
      // 204 keeps bots from learning they were blocked
      return NextResponse.json({ ok: true }, { status: 204 });
    }

    // ---- Build safe message bodies
    const textBody =
      `Name: ${toPlain(name)}\n` +
      `Email: ${toPlain(email)}\n\n` +
      toPlain(message);

    const htmlBody =
      `<p><strong>Name:</strong> ${escapeHtml(name)}</p>` +
      `<p><strong>Email:</strong> ${escapeHtml(email)}</p>` +
      `<p><strong>Message:</strong><br>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`;

    // ---- Send to support (Mailtrap Email Testing token)
    const okSupport = await sendViaMailtrap(required("MAILTRAP_API_TOKEN"), {
      from: { email: required("MAILTRAP_FROM_EMAIL"), name: required("MAILTRAP_FROM_NAME") },
      to: [{ email: required("MAILTRAP_TO_EMAIL") }],
      subject: `New contact form submission from ${toPlain(name).slice(0, 80)}`,
      text: textBody,
      html: htmlBody,
      // Reply-To header guarded by email validation + CRLF check above
      headers: { "Reply-To": email },
      category: "contact",
    });

    if (!okSupport) {
      return NextResponse.json({ error: "failed to send message" }, { status: 502 });
    }

    // ---- Optional confirmation to user (Mailtrap Email Sending)
    let confirmationSent = false;
    if (process.env.MAILTRAP_CONFIRM_ENABLED === "true") {
      const sendingToken = process.env.MAILTRAP_SENDING_TOKEN;
      if (sendingToken) {
        confirmationSent = await sendViaMailtrap(sendingToken, {
          from: {
            email: required("MAILTRAP_CONFIRM_FROM_EMAIL"),
            name: required("MAILTRAP_CONFIRM_FROM_NAME"),
          },
          to: [{ email }],
          subject: process.env.MAILTRAP_CONFIRM_SUBJECT || "We received your message",
          text:
            process.env.MAILTRAP_CONFIRM_TEXT ||
            "Thanks for contacting Clear Ground Verify — we’ll reply within 1 business day.",
          html:
            process.env.MAILTRAP_CONFIRM_HTML ||
            "<p>Thanks for contacting <strong>Clear Ground Verify</strong> — we’ll reply within 1 business day.</p>",
          category: "contact-confirmation",
        });
      }
    }

    return NextResponse.json({ ok: true, confirmationSent }, { status: 200 });
  } catch (err: any) {
    console.error("Contact route error:", err?.message || err);
    return NextResponse.json({ error: "server error" }, { status: 500 });
  }
}
