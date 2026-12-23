import crypto from "crypto";

interface RateRecord {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateRecord>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 8;

export function getClientKey(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  const realIp = headers.get("x-real-ip");
  const ip = forwarded?.split(",")[0]?.trim() || realIp || "unknown";
  const salt = process.env.RATE_LIMIT_SALT || "magni-uk-local";
  return crypto.createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export function checkRateLimit(key: string): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  const existing = store.get(key);

  if (!existing || now > existing.resetAt) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  if (existing.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfter: Math.ceil((existing.resetAt - now) / 1000),
    };
  }

  existing.count += 1;
  store.set(key, existing);
  return { allowed: true, retryAfter: 0 };
}
