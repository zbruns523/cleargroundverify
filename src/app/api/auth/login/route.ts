// src/app/api/auth/login/route.ts
import { NextResponse, type NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { rateLimit, keyFor } from "@/lib/ratelimit";

export const runtime = "nodejs";

const COOKIE_NAME = "cg_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: NextRequest) {
  // ---- Rate limit: 5 attempts / 15 min per IP
  const rlKey = keyFor(req, "login");
  if (!rateLimit(rlKey, 5, 15 * 60_000)) {
    return NextResponse.json({ error: "too many attempts, try later" }, { status: 429 });
  }

  try {
    const parsed = LoginSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "invalid payload" }, { status: 422 });
    }
    const { email, password } = parsed.data;

    const secret = process.env.AUTH_SECRET;
    if (!secret) {
      return NextResponse.json(
        { error: "server misconfigured: AUTH_SECRET is missing" },
        { status: 500 },
      );
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return NextResponse.json({ error: "invalid credentials" }, { status: 401 });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return NextResponse.json({ error: "invalid credentials" }, { status: 401 });

    const token = jwt.sign({ uid: user.id }, secret, { expiresIn: MAX_AGE });
    const res = NextResponse.json({ id: user.id, email: user.email }, { status: 200 });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: MAX_AGE,
    });
    return res;
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Server error" }, { status: 500 });
  }
}
