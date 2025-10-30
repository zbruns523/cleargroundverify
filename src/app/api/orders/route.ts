import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// stub until vendor is wired
async function submitToVendor(_: {
  fullName: string; dob: string; ssn: string; address: string; email: string;
  purpose?: string; plan?: string;
}) {
  return {
    requestId: "VENDOR-" + Date.now(),
    vendorStatus: "IN_PROGRESS" as const,
    vendorSummary: null as string | null,
    vendorReportUrl: null as string | null,
  };
}

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { safeForDB, sensitiveForVendor } = await req.json();

    if (!safeForDB || !sensitiveForVendor) {
      return NextResponse.json({ error: "malformed payload" }, { status: 422 });
    }

    const vendor = await submitToVendor(sensitiveForVendor);

    const created = await prisma.order.create({
      data: {
        plan: safeForDB.plan,
        purpose: safeForDB.purpose,
        payer: safeForDB.payer,

        applicantName: safeForDB.applicantName,
        applicantEmail: safeForDB.applicantEmail,
        applicantAddress: safeForDB.applicantAddress,
        applicantLast4: safeForDB.applicantLast4,

        reviewerEmail: safeForDB.reviewerEmail,

        status: "SUBMITTED_TO_VENDOR",
        vendorRequestId: String(vendor.requestId),
        vendorStatus: vendor.vendorStatus ?? null,
        vendorSummary: vendor.vendorSummary ?? null,
        vendorReportUrl: vendor.vendorReportUrl ?? null,
      },
    });

    return NextResponse.json({ ok: true, id: created.id }, { status: 201 });
  } catch (e: any) {
    console.error("order submit error", e);
    return NextResponse.json({ error: e?.message || "Server error" }, { status: 500 });
  }
}
