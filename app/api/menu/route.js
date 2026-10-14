import { NextResponse } from "next/server";
import { getSoldOutIds } from "@/lib/availability";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// فهرست آیتم‌های تمام‌شده؛ برای همه باز است چون سایت و پنل کارمندان هر دو لازمش دارند.
export async function GET() {
  try {
    return NextResponse.json({ soldOutIds: await getSoldOutIds() });
  } catch (e) {
    console.error("[menu]", e);

    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
