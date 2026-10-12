// ورود ساده‌ی کارمندان: یک رمز مشترک در STAFF_PASSWORD، کوکی امضاشده و httpOnly.
import crypto from "node:crypto";

export const COOKIE = "anar_staff";
const MAX_AGE_S = 14 * 24 * 3600;

const sha = (s) => crypto.createHash("sha256").update(String(s)).digest();
const secret = () => process.env.SESSION_SECRET || process.env.STAFF_PASSWORD || "";
const sign = (payload) => crypto.createHmac("sha256", secret()).update(payload).digest("hex");

export const authConfigured = () => Boolean(process.env.STAFF_PASSWORD);

export function checkPassword(input) {
  if (!authConfigured()) return false;
  return crypto.timingSafeEqual(sha(input), sha(process.env.STAFF_PASSWORD));
}

export function makeToken() {
  const exp = String(Date.now() + MAX_AGE_S * 1000);
  return `${exp}.${sign(exp)}`;
}

export function verifyToken(token) {
  if (!authConfigured() || !token) return false;
  const [exp, sig] = String(token).split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = sign(exp);
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}

export function isStaff(request) {
  const raw = request.headers.get("cookie") || "";
  const m = raw.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  return verifyToken(m ? decodeURIComponent(m.slice(COOKIE.length + 1)) : "");
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE_S,
};

// محدودیت تعداد درخواست (در حافظه؛ روی سرورلس فقط تقریبی است)
const hits = new Map();
export function limited(key, max, windowMs) {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || h.reset < now) {
    hits.set(key, { n: 1, reset: now + windowMs });
    if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
    return false;
  }
  h.n += 1;
  return h.n > max;
}

export const clientIp = (request) =>
  (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
