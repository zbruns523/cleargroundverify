// src/app/api/account/route.ts
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  // Return 200 with null when signed out (nicer for header/UI polling)
  const user = await getSessionUser();
  return NextResponse.json({ user }, { status: 200 });
}