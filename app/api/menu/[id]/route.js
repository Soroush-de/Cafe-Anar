import { NextResponse } from "next/server";
import { authConfigured, isStaff } from "@/lib/auth";
import { byId } from "@/lib/menu/index";
import { store } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// کارمند وضعیت «تمام شد» یک آیتم را عوض می‌کند: { soldOut: true | false }
export async function PATCH(request, { params }) {
  if (!isStaff(request)) {
    return NextResponse.json(
      { error: "unauthorized", configured: authConfigured() },
      { status: 401 },
    );
  }

  const { id } = await params;

  if (!byId[id]) {
    return NextResponse.json({ error: "آیتم پیدا نشد." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);

  if (typeof body?.soldOut !== "boolean") {
    return NextResponse.json({ error: "وضعیت نامعتبر است." }, { status: 400 });
  }

  try {
    await store.setSoldOut(id, body.soldOut);

    return NextResponse.json({ id, soldOut: body.soldOut });
  } catch (e) {
    console.error("[menu:patch]", e);

    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
