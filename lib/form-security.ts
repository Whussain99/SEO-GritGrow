import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";

const MIN_FILL_MS = 3000;
const MAX_TOKEN_AGE_MS = 2 * 60 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const RATE_WINDOW_MS = 15 * 60 * 1000;

type MemoryBucket = number[];

const memoryHits = new Map<string, MemoryBucket>();

function formSecret(): string {
  return (
    process.env.ENQUIRY_FORM_SECRET ||
    process.env.RESEND_API_KEY ||
    "gritgrow-dev-form-secret"
  );
}

function sign(value: string): string {
  return createHmac("sha256", formSecret()).update(value).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function createFormToken(now = Date.now()): string {
  const issued = String(now);
  const nonce = randomBytes(8).toString("hex");
  const payload = `${issued}.${nonce}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyFormTiming(token: string, now = Date.now()): boolean {
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [issuedRaw, nonce, signature] = parts;
  if (!issuedRaw || !nonce || !signature) return false;
  const payload = `${issuedRaw}.${nonce}`;
  if (!safeEqual(signature, sign(payload))) return false;
  const issued = Number(issuedRaw);
  if (!Number.isFinite(issued)) return false;
  const elapsed = now - issued;
  return elapsed >= MIN_FILL_MS && elapsed <= MAX_TOKEN_AGE_MS;
}

export async function getRequestIp(): Promise<string> {
  const h = await headers();
  const netlifyIp = h.get("x-nf-client-connection-ip")?.trim();
  if (netlifyIp) return netlifyIp;
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;
  const realIp = h.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function pruneMemory(now: number) {
  for (const [key, hits] of memoryHits) {
    const recent = hits.filter((t) => now - t < RATE_WINDOW_MS);
    if (recent.length === 0) memoryHits.delete(key);
    else memoryHits.set(key, recent);
  }
}

function memoryRateLimit(ip: string, now: number): boolean {
  pruneMemory(now);
  const hits = memoryHits.get(ip) ?? [];
  if (hits.length >= RATE_LIMIT_MAX) return false;
  hits.push(now);
  memoryHits.set(ip, hits);
  return true;
}

async function upstashRateLimit(ip: string, now: number): Promise<boolean | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const key = `enquiry:rl:${ip}`;
  const member = `${now}-${randomBytes(4).toString("hex")}`;

  try {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["ZREMRANGEBYSCORE", key, "0", String(now - RATE_WINDOW_MS)],
        ["ZADD", key, String(now), member],
        ["ZCARD", key],
        ["PEXPIRE", key, String(RATE_WINDOW_MS)],
      ]),
    });
    if (!res.ok) {
      console.error("Upstash rate limit request failed:", res.status);
      return null;
    }
    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data[2]?.result ?? 0);
    return count <= RATE_LIMIT_MAX;
  } catch (err) {
    console.error("Upstash rate limit unavailable:", err);
    return null;
  }
}

/** Returns true when the request is allowed. */
export async function allowEnquiry(ip: string, now = Date.now()): Promise<boolean> {
  const upstash = await upstashRateLimit(ip, now);
  if (upstash !== null) return upstash;
  return memoryRateLimit(ip, now);
}

export function turnstileConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY,
  );
}

export async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false;
  if (!token) return false;

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
    });
    if (ip && ip !== "unknown") body.set("remoteip", ip);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error("Turnstile verification failed:", err);
    return false;
  }
}
