import { NextResponse } from "next/server";
import { authConfigured, isStaff } from "@/lib/auth";
import { StoreNotConfigured, store } from "@/lib/store";
import { STATUSES } from "@/lib/order-meta";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// تغییر وضعیت سفارش (فقط کارمند)
export async function PATCH(request, { params }) {
  if (!isStaff(request)) {
    return NextResponse.json({ error: "unauthorized", configured: authConfigured() }, { status: 401 });
  }
  const { id } = await params;
  if (!/^\d{8}-\d{1,6}$/.test(id)) return NextResponse.json({ error: "شناسه نامعتبر است." }, { status: 400 });

  const body = await request.json().catch(() => null);
  if (!body || !STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "وضعیت نامعتبر است." }, { status: 400 });
  }

  try {
    const order = await store.get(id);
    if (!order) return NextResponse.json({ error: "سفارش پیدا نشد." }, { status: 404 });
    const next = { ...order, status: body.status, updatedAt: Date.now() };
    await store.save(next);
    return NextResponse.json({ order: next });
  } catch (e) {
    if (e instanceof StoreNotConfigured) {
      return NextResponse.json({ error: "ذخیره‌سازی تنظیم نشده است." }, { status: 503 });
    }
    console.error("[orders:patch]", e);
    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
