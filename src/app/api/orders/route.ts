// src/app/api/orders/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { rateLimit, keyFor } from "@/lib/ratelimit";

export const runtime = "nodejs";

// ---- Validation schemas
const PlanEnum = z.enum(["standard", "credit", "comprehensive", "complete"]);
const PayerEnum = z.enum(["reviewer", "applicant"]);

const SafeForDBSchema = z.object({
  plan: PlanEnum,
  purpose: z.string().trim().min(1).max(200).optional(),
  payer: PayerEnum.optional(),

  applicantName: z.string().trim().min(1).max(200).optional(),
  applicantEmail: z.string().email().optional(),
  applicantAddress: z.string().trim().min(1).max(500).optional(),
  applicantLast4: z.string().regex(/^\d{4}$/, "last4 must be 4 digits").optional(),

  reviewerEmail: z.string().email().optional(),
});

const SensitiveForVendorSchema = z.object({
  fullName: z.string().trim().min(1).max(200),
  dob: z.string().trim().min(6).max(32),
  ssn: z.string().regex(/^\d{9}$/, "ssn must be 9 digits"),
  address: z.string().trim().min(1).max(500),
  email: z.string().email(),
  purpose: z.string().trim().min(1).max(200).optional(),
  plan: PlanEnum.optional(),
});

const PayloadSchema = z.object({
  safeForDB: SafeForDBSchema,
  sensitiveForVendor: SensitiveForVendorSchema,
});

// ---- Stub vendor call (replace with Equifax/TransUnion later)
async function submitToVendor(_payload: z.infer<typeof SensitiveForVendorSchema>) {
  return {
    requestId: "VENDOR-" + Date.now(),
    vendorStatus: "IN_PROGRESS" as const,
    vendorSummary: null as string | null,
    vendorReportUrl: null as string | null,
  };
}

export async function POST(req: NextRequest) {
  // ---- Rate limit: 3 order submissions / 60s per IP
  const rlKey = keyFor(req, "orders");
  if (!rateLimit(rlKey, 3, 60_000)) {
    return NextResponse.json({ error: "rate limited" }, { status: 429 });
  }

  try {
    const parsed = PayloadSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "invalid payload", issues: parsed.error.issues },
        { status: 422 },
      );
    }
    const { safeForDB, sensitiveForVendor } = parsed.data;

    if (sensitiveForVendor.plan && sensitiveForVendor.plan !== safeForDB.plan) {
      return NextResponse.json(
        { error: "plan mismatch between safeForDB and sensitiveForVendor" },
        { status: 422 },
      );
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
    console.error("order submit error", e?.message || e);
    return NextResponse.json({ error: "server error" }, { status: 500 });
  }
}
