/**
 * Rate limiting en memoria de proceso. Suficiente para una sola instancia
 * en desarrollo/demo. En producción con varias instancias, sustituir por
 * un almacén compartido (Redis, Upstash) — ver SECURITY.md.
 */

const buckets = new Map<string, { count: number; resetAt: number }>();

const MAX = Number(process.env.RATE_LIMIT_MAX ?? 8);
const WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60_000);

export function checkRateLimit(key: string) {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, remaining: MAX - 1 };
  }

  if (bucket.count >= MAX) {
    return { allowed: false, remaining: 0, retryAfterMs: bucket.resetAt - now };
  }

  bucket.count += 1;
  return { allowed: true, remaining: MAX - bucket.count };
}

export function getClientKey(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() ?? "anonymous";
}
