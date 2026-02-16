// src/lib/ratelimit.ts
type Slot = { count: number; resetAt: number };
const buckets = new Map<string, Slot>();

/** Allow N requests per windowMs per key. Returns true if allowed. */
export function rateLimit(key: string, limit = 10, windowMs = 60_000) {
  const now = Date.now();
  const slot = buckets.get(key);
  if (!slot || slot.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (slot.count >= limit) return false;
  slot.count += 1;
  return true;
}

/** Build a stable key from request IP + route name */
export function keyFor(req: Request, tag: string) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    // @ts-ignore — NextRequest in dev can have .ip on Node
    (req as any).ip ||
    "local";
  return `${tag}:${ip}`;
}