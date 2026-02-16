// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Only protect these concrete prefixes — avoid overly broad "/" or "/:path*"
const PROTECTED = [
  "/reviewer",
  "/reviewer/(.*)",
  "/crm",
  "/crm/(.*)",
];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Fast path: if not protected, do nothing
  const needsAuth = PROTECTED.some((m) => {
    // simple prefix check for our small set
    return pathname === m.replace("/(.*)", "") || pathname.startsWith(m.replace("/(.*)", "/"));
  });
  if (!needsAuth) return NextResponse.next();

  const token = req.cookies.get("cg_session")?.value;
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// IMPORTANT: use explicit patterns; avoid "/:path*" (that’s what was triggering Next’s bad regex builder)
export const config = {
  matcher: [
    "/reviewer",
    "/reviewer/(.*)",
    "/crm",
    "/crm/(.*)",
  ],
};