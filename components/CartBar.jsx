"use client";

import { useCart } from "./CartProvider";
import { fa, toman } from "@/lib/format";

export default function CartBar() {
  const { count, total, open, setOpen } = useCart();
  if (count === 0 || open) return null;
  return (
    <button type="button" className="cartbar" onClick={() => setOpen(true)}>
      <span className="cartbar-count">{fa(count)}</span>
      <span className="cartbar-label">مشاهده‌ی سفارش</span>
      <span className="cartbar-total">{toman(total)}</span>
    </button>
  );
}
