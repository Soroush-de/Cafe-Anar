"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { items as allItems } from "@/lib/menu/index";

const Ctx = createContext(null);
const KEY = "anar-cart-v1";
const MAX = 20;

export function CartProvider({ children }) {
  const [qtys, setQtys] = useState({});
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        const clean = {};
        for (const it of allItems) {
          const n = Math.floor(Number(saved?.[it.id]));
          if (n > 0) clean[it.id] = Math.min(MAX, n);
        }
        setQtys(clean);
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(qtys)); } catch {}
  }, [qtys, ready]);

  const setQty = useCallback((id, n) => {
    setQtys((prev) => {
      const next = { ...prev };
      const v = Math.max(0, Math.min(MAX, n));
      if (v === 0) delete next[id]; else next[id] = v;
      return next;
    });
  }, []);
  const add = useCallback((id) => setQtys((p) => ({ ...p, [id]: Math.min(MAX, (p[id] || 0) + 1) })), []);
  const clear = useCallback(() => setQtys({}), []);
  const qty = useCallback((id) => qtys[id] || 0, [qtys]);

  const lines = useMemo(() => allItems.filter((i) => qtys[i.id]).map((i) => ({ ...i, qty: qtys[i.id] })), [qtys]);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);

  const value = useMemo(
    () => ({ lines, count, total, qty, add, setQty, clear, open, setOpen }),
    [lines, count, total, qty, add, setQty, clear, open]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  return useContext(Ctx);
}
