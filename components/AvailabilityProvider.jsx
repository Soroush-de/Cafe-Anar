"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const AvailabilityContext = createContext(null);
const REFRESH_INTERVAL_MS = 30_000;

// وضعیت «تمام شد» آیتم‌ها از سرور؛ تا وقتی جواب نیامده همان فیلد soldOut خودِ منو ملاک است.
export function AvailabilityProvider({ children }) {
  const [soldOutIds, setSoldOutIds] = useState(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/menu", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setSoldOutIds(new Set(data.soldOutIds));
    } catch {
      // اتصال قطع است؛ آخرین وضعیت شناخته‌شده می‌ماند
    }
  }, []);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, REFRESH_INTERVAL_MS);
    const refreshWhenVisible = () => document.visibilityState === "visible" && refresh();
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [refresh]);

  const isSoldOut = useCallback(
    (item) => (soldOutIds ? soldOutIds.has(item.id) : item.soldOut),
    [soldOutIds],
  );

  const value = useMemo(() => ({ isSoldOut }), [isSoldOut]);

  return <AvailabilityContext.Provider value={value}>{children}</AvailabilityContext.Provider>;
}

export function useAvailability() {
  return useContext(AvailabilityContext);
}
