import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getToken } from "next-auth/jwt";
import { z } from "zod";

const LeadSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  source: z.string().optional(),
  plan: z.string().optional(),
  status: z.enum(["NEW","QUALIFIED","IN_PROGRESS","WON","LOST"]).optional()
});

const WINDOW_MS = 10 * 60 * 1000; const MAX_REQ = 30;
const bucket = new Map<string, { count: number; reset: number }>();
function rateLimit(ip: string) {
  const now = Date.now(); const e = bucket.get(ip);
  if (!e || now > e.reset) { bucket.set(ip, { count: 1, reset: now + WINDOW_MS }); return true; }
  if (e.count >= MAX_REQ) return false; e.count++; return true;
}

export async function GET(req: Request) {
  const token = await getToken({ req: req as any });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(leads);
}

export async function POST(req: Request) {
  const token = await getToken({ req: req as any });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  // @ts-ignore
  if ((token.role ?? "AGENT") === "READONLY") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
  if (!rateLimit(ip)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  const parsed = LeadSchema.safeParse(await req.json().catch(()=>null));
  if (!parsed.success) return NextResponse.json({ error: "Bad Request" }, { status: 400 });
  const lead = await prisma.lead.create({ data: parsed.data });
  return NextResponse.json(lead, { status: 201 });
}
