import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";
import { sendMail } from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const { email } = await req.json().catch(() => ({}));
  if (!email) return NextResponse.json({ error: "email required" }, { status: 422 });

  const user = await prisma.user.findUnique({ where: { email } });

  if (user) {
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1h
await prisma.passwordReset.create({ data: { userId: user.id, token, expiresAt } });


    const url = `${process.env.APP_ORIGIN}/reset?token=${encodeURIComponent(token)}`;
    await sendMail({
      to: email,
      subject: "Reset your password",
      text: `Reset your password: ${url}`,
      html: `<p>You requested a password reset.</p><p><a href="${url}">Click here to reset</a> (expires in 1 hour).</p>`,
    });
  }

  // Always OK to avoid email enumeration
  return NextResponse.json({ ok: true });
}