import { NextResponse } from "next/server";
import { COOKIE, authConfigured, checkPassword, clientIp, cookieOptions, limited, makeToken } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!authConfigured()) {
    return NextResponse.json({ error: "رمز پنل روی سرور تنظیم نشده (STAFF_PASSWORD)." }, { status: 503 });
  }
  if (limited(`login:${clientIp(request)}`, 8, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "تلاش زیاد. چند دقیقه بعد دوباره امتحان کن." }, { status: 429 });
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body.password !== "string" || !checkPassword(body.password)) {
    return NextResponse.json({ error: "رمز درست نیست." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeToken(), cookieOptions);
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "", { ...cookieOptions, maxAge: 0 });
  return res;
}
