"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { fa } from "@/lib/format";

function tehranMinutes() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tehran", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour").value) % 24;
  const m = Number(parts.find((p) => p.type === "minute").value);
  return h * 60 + m;
}

export default function OpenNow() {
  const [state, setState] = useState(null);
  useEffect(() => {
    const tick = () => {
      const now = tehranMinutes();
      const o = site.hours.open[0] * 60 + site.hours.open[1];
      const c = site.hours.close[0] * 60 + site.hours.close[1];
      setState(now >= o && now < c);
    };
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);
  if (state === null) return null;
  const [oh, om] = site.hours.open;
  return (
    <p className={`open-now${state ? " is-open" : ""}`} role="status">
      <span className="dot" aria-hidden="true" />
      {state ? "الان باز است" : `الان بسته است؛ ساعت ${fa(oh)}:${fa(om)} باز می‌شویم`}
    </p>
  );
}
