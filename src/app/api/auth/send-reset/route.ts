import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";
import { sendMail } from "@/lib/mailer";
import { getSessionUser } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST() {
  const me = await getSessionUser();
  if (!me) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
  await prisma.passwordReset.create({ data: { userId: me.id, token, expiresAt } });

  const url = `${process.env.APP_ORIGIN}/reset?token=${encodeURIComponent(token)}`;
  await sendMail({
    to: me.email,
    subject: "Reset your password",
    text: `Reset your password: ${url}`,
    html: `<p>Here is your password reset link:</p><p><a href="${url}">${url}</a></p>`,
  });

  return NextResponse.json({ ok: true });
}
