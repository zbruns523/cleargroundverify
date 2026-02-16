import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  const me = await getSessionUser();
  if (!me) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const orders = await prisma.order.findMany({
    where: {
      OR: [{ reviewerEmail: me.email }, { applicantEmail: me.email }],
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      plan: true,
      status: true,
      createdAt: true,
      applicantName: true,
      applicantEmail: true,
      reviewerEmail: true,
      vendorStatus: true,
      vendorSummary: true,
      vendorReportUrl: true,
    },
  });

  return NextResponse.json({ orders });
}