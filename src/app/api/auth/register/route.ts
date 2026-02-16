// src/app/api/auth/register/route.ts
import { NextResponse, type NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { z } from "zod";
import { rateLimit, keyFor } from "@/lib/ratelimit";

export const runtime = "nodejs";

const COOKIE_NAME = "cg_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1).optional(),
});

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: NextRequest) {
  // ---- Rate limit: 5 signups / 15 min per IP
  const rlKey = keyFor(req, "register");
  if (!rateLimit(rlKey, 5, 15 * 60_000)) {
    return NextResponse.json({ error: "too many attempts, try later" }, { status: 429 });
  }

  try {
    const parsed = RegisterSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "invalid payload" }, { status: 422 });
    }
    const { email, password, name } = parsed.data;

    const secret = process.env.AUTH_SECRET;
    if (!secret) {
      return NextResponse.json(
        { error: "server misconfigured: AUTH_SECRET is missing" },
        { status: 500 },
      );
    }

    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return NextResponse.json({ error: "email already in use" }, { status: 409 });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: { email, passwordHash, name },
      select: { id: true, email: true, name: true },
    });

    // Issue session
    const token = jwt.sign({ uid: user.id }, secret, { expiresIn: MAX_AGE });
    const res = NextResponse.json({ id: user.id, email: user.email }, { status: 201 });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: MAX_AGE,
    });

    // Fire-and-forget welcome email
    void (async () => {
      try {
        const appUrl = process.env.APP_ORIGIN || "http://localhost:3000";
        if (process.env.MAILTRAP_API_TOKEN && process.env.MAILTRAP_FROM_EMAIL) {
          await sendMail({
            to: user.email,
            subject: "Welcome to Clear Ground Verify 🎉",
            text:
              `Hi${user.name ? ` ${user.name}` : ""},\n\n` +
              `Your reviewer account has been created.\n\n` +
              `Sign in: ${appUrl}/login\n\n` +
              `If you didn’t create this account, please contact support@cleargroundverify.com.\n\n` +
              `— Clear Ground Verify`,
            html:
              `<p>Hi${user.name ? ` ${escapeHtml(user.name)}` : ""},</p>` +
              `<p>Your reviewer account has been created.</p>` +
              `<p><a href="${appUrl}/login" target="_blank" rel="noopener">Sign in to your account</a></p>` +
              `<p>If you didn’t create this account, please contact ` +
              `<a href="mailto:support@cleargroundverify.com">support@cleargroundverify.com</a>.</p>` +
              `<p>— Clear Ground Verify</p>`,
          });
        }
      } catch (e) {
        console.error("Welcome email failed:", e);
      }
    })();

    return res;
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Server error" }, { status: 500 });
  }
}
