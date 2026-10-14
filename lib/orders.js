// اعتبارسنجی سفارش در سمت سرور. قیمت‌ها همیشه از منو خوانده می‌شود، نه از مرورگر.
import { byId } from "./menu/index.js";

const clean = (s, max) =>
  String(s ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

export function validateOrderInput(body) {
  if (!body || typeof body !== "object") return { ok: false, error: "درخواست نامعتبر است." };

  const type = body.type === "take" ? "take" : body.type === "dine" ? "dine" : null;
  if (!type) return { ok: false, error: "نوع سفارش مشخص نیست." };

  const name = clean(body.name, 40);
  const table = type === "dine" ? clean(body.table, 10) : "";
  const note = clean(body.note, 300);

  if (type === "take" && !name) return { ok: false, error: "برای بیرون‌بر، اسمت را بنویس." };
  if (type === "dine" && !table && !name) return { ok: false, error: "شماره‌ی میز یا اسمت را بنویس." };

  if (!Array.isArray(body.lines) || body.lines.length === 0 || body.lines.length > 40) {
    return { ok: false, error: "سفارش خالی است." };
  }

  const merged = new Map();
  for (const l of body.lines) {
    const item = byId[l?.id];
    const qty = Math.floor(Number(l?.qty));
    if (!item || !(qty >= 1)) return { ok: false, error: "یکی از آیتم‌های سفارش معتبر نیست." };
    merged.set(item.id, Math.min(20, (merged.get(item.id) || 0) + qty));
  }

  const items = [...merged].map(([id, qty]) => ({ id, name: byId[id].name, price: byId[id].price, qty }));
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  return { ok: true, value: { type, name, table, note, items, total } };
}
