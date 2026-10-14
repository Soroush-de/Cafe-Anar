import { NextResponse } from "next/server";
import { getSoldOutIds } from "@/lib/availability";
import { authConfigured, clientIp, isStaff, limited } from "@/lib/auth";
import { validateOrderInput } from "@/lib/orders";
import { store } from "@/lib/store";
import {
  ACTIVE_STATUSES,
  STATUSES,
  addDays,
  dayKey,
  dayStart,
  normDigits,
} from "@/lib/order-meta";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (error, status) => NextResponse.json({ error }, { status });

function storeError(e) {
  console.error("[orders]", e);
  return fail("ثبت آنلاین فعلاً کار نمی‌کند. از «ارسال دستی» استفاده کن یا دوباره امتحان کن.", 503);
}

export async function POST(request) {
  // همه‌ی مشتری‌های کافه روی یک وای‌فای‌اند و IP مشترک دارند؛ سقف را بالا نگه می‌داریم.
  if (limited(`order:${clientIp(request)}`, 30, 60 * 1000)) {
    return fail("درخواست زیاد است. یک دقیقه صبر کن.", 429);
  }

  const len = Number(request.headers.get("content-length") || 0);
  if (len > 20_000) return fail("درخواست نامعتبر است.", 413);

  const parsed = validateOrderInput(await request.json().catch(() => null));

  if (!parsed.ok) return fail(parsed.error, 400);

  try {
    const soldOutIds = new Set(await getSoldOutIds());
    const soldOutNames = parsed.value.items.filter((item) => soldOutIds.has(item.id)).map((item) => item.name);

    if (soldOutNames.length > 0) {
      return fail(`این آیتم‌ها فعلاً تمام شده‌اند: ${soldOutNames.join("، ")}`, 409);
    }

    const now = Date.now();
    const day = dayKey(now);
    const number = await store.nextNumber(day);

    const order = {
      id: `${day.replaceAll("-", "")}-${number}`,
      number,
      day,
      createdAt: now,
      updatedAt: now,
      status: "new",
      ...parsed.value,
    };

    await store.save(order);

    return NextResponse.json(
      { id: order.id, number, total: order.total },
      { status: 201 },
    );
  } catch (e) {
    return storeError(e);
  }
}

export async function GET(request) {
  if (!isStaff(request)) {
    return NextResponse.json(
      { error: "unauthorized", configured: authConfigured() },
      { status: 401 },
    );
  }

  const q = request.nextUrl.searchParams;

  try {
    if (q.get("scope") === "active") {
      const orders = (await store.active()).sort(
        (a, b) => a.createdAt - b.createdAt,
      );

      return NextResponse.json({ orders });
    }

    const today = dayKey();
    let from = 0;
    let to = Date.now() + 86400000;

    if (q.get("range") !== "all") {
      from = dayStart(q.get("from") || today) ?? dayStart(today);
      to =
        (dayStart(addDays(q.get("to") || today, 1)) ??
          dayStart(addDays(today, 1))) - 1;
    }

    const status = STATUSES.includes(q.get("status")) ? q.get("status") : null;

    const type = ["dine", "take"].includes(q.get("type"))
      ? q.get("type")
      : null;

    const term = normDigits(q.get("q") || "")
      .trim()
      .toLowerCase()
      .slice(0, 60);

    const LIMIT = 2000;
    let orders = await store.range(from, to, LIMIT);
    const truncated = orders.length >= LIMIT;

    orders = orders.filter((o) => {
      if (status && o.status !== status) return false;
      if (type && o.type !== type) return false;

      if (term) {
        const hay = normDigits(
          [
            o.number,
            o.name,
            o.table,
            o.note,
            ...o.items.map((i) => i.name),
          ].join(" "),
        ).toLowerCase();

        if (!hay.includes(term)) return false;
      }

      return true;
    });

    const summary = {
      count: orders.length,
      done: orders.filter((o) => o.status === "done").length,
      cancelled: orders.filter((o) => o.status === "cancelled").length,
      active: orders.filter((o) => ACTIVE_STATUSES.includes(o.status)).length,
      revenue: orders
        .filter((o) => o.status === "done")
        .reduce((sum, o) => sum + o.total, 0),
    };

    return NextResponse.json({ orders, summary, truncated });
  } catch (e) {
    return storeError(e);
  }
}
