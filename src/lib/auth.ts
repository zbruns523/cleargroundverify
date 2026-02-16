// src/lib/auth.ts
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export const COOKIE_NAME = "cg_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export function signJWT(payload: object) {
  const secret = process.env.AUTH_SECRET!;
  return jwt.sign(payload, secret, { expiresIn: MAX_AGE });
}

export function verifyJWT<T = any>(token: string): T | null {
  try {
    return jwt.verify(token, process.env.AUTH_SECRET!) as T;
  } catch {
    return null;
  }
}

// ✅ Read-only helper to get signed-in user from cookie
export async function getSessionUser() {
  const jar = await cookies(); // await required in Next 15+
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifyJWT<{ uid: string }>(token);
  if (!payload?.uid) return null;

  const user = await prisma.user.findUnique({
    where: { id: payload.uid },
    select: { id: true, email: true, name: true, createdAt: true },
  });
  return user;
}