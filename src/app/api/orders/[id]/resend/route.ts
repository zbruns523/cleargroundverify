// src/app/api/orders/[id]/resend/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { sendMail } from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  // ← ctx.params is a Promise in Next 15; await it:
  const { id } = await ctx.params;

  const me = await getSessionUser();
  if (!me) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const order = await prisma.order.findUnique({ where: { id } });
  if (!order) return NextResponse.json({ error: "not found" }, { status: 404 });

  if (order.reviewerEmail !== me.email && order.applicantEmail !== me.email) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  if (!order.applicantEmail) {
    return NextResponse.json({ error: "no applicantEmail on this order" }, { status: 400 });
  }

  const continueUrl =
    `${process.env.APP_ORIGIN}/process/` +
    `${encodeURIComponent(order.plan)}/step3?orderId=${encodeURIComponent(order.id)}`;

  await sendMail({
    to: order.applicantEmail,
    subject: "Complete your background check",
    text: `Please complete your background check: ${continueUrl}`,
    html: `<p>Please complete your background check:</p>
           <p><a href="${continueUrl}">${continueUrl}</a></p>`,
  });

  return NextResponse.json({ ok: true });
}