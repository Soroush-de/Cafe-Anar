"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MiniGlyph } from "@/components/Glyph";
import { fa, toman } from "@/lib/format";
import { categories, items } from "@/lib/menu/index";
import {
  ACTIVE_STATUSES, NEXT_STEP, PREV_STEP, STATUSES, STATUS_LABEL, TYPE_LABEL, TZ, addDays, dayKey, normDigits,
} from "@/lib/order-meta";

/* ---------- ابزارها ---------- */

async function api(path, opts) {
  const res = await fetch(path, {
    cache: "no-store",
    ...opts,
    headers: { "Content-Type": "application/json", ...(opts?.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const e = new Error(data.error || "خطا در ارتباط با سرور.");
    e.status = res.status;
    e.data = data;
    throw e;
  }
  return data;
}

const digits = (s) => String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
const dateFmt = new Intl.DateTimeFormat("fa-IR", { timeZone: TZ, dateStyle: "medium", timeStyle: "short" });
const fmtDate = (ms) => dateFmt.format(new Date(ms));

function ago(ms) {
  const m = Math.floor((Date.now() - ms) / 60000);
  if (m < 1) return "همین الان";
  if (m < 60) return `${fa(m)} دقیقه پیش`;
  return `${fa(Math.floor(m / 60))} ساعت و ${fa(m % 60)} دقیقه پیش`;
}

function where(o) {
  if (o.type === "take") return TYPE_LABEL.take;
  return o.table ? `میز ${digits(o.table)}` : TYPE_LABEL.dine;
}

/* ---------- ریشه: ورود / پنل ---------- */

export default function StaffApp() {
  const [auth, setAuth] = useState("loading"); // loading | in | out
  const [configured, setConfigured] = useState(true);
  const [view, setView] = useState("board");
  const [sound, setSound] = useState(false);
  const soundRef = useRef(false);
  const audioRef = useRef(null);

  useEffect(() => {
    let alive = true;
    api("/api/orders?scope=active")
      .then(() => alive && setAuth("in"))
      .catch((e) => {
        if (!alive) return;
        if (e.status === 401) { setConfigured(e.data?.configured !== false); setAuth("out"); }
        else setAuth("in"); // خطای شبکه؛ خود پنل وضعیت را نشان می‌دهد
      });
    return () => { alive = false; };
  }, []);

  const beep = useCallback(() => {
    const ctx = audioRef.current;
    if (!soundRef.current || !ctx) return;
    const t = ctx.currentTime;
    [[880, 0], [1175, 0.2], [880, 0.4]].forEach(([f, d]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + d);
      g.gain.exponentialRampToValueAtTime(0.4, t + d + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.32);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t + d);
      o.stop(t + d + 0.36);
    });
  }, []);

  const toggleSound = () => {
    if (soundRef.current) {
      soundRef.current = false;
      setSound(false);
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      audioRef.current ||= new AC();
      audioRef.current.resume?.();
    }
    soundRef.current = true;
    setSound(true);
    beep(); // تست صدا
  };

  const logout = async () => {
    try { await api("/api/staff/login", { method: "DELETE" }); } catch {}
    setAuth("out");
  };
  const onUnauth = useCallback(() => setAuth("out"), []);

  if (auth === "loading") return <p className="st-loading">در حال بارگذاری…</p>;
  if (auth === "out") return <Login configured={configured} onDone={() => setAuth("in")} />;

  return (
    <>
      <header className="st-top">
        <h1>پنل سفارش‌ها <small>کافه انار</small></h1>
        <nav className="st-tabs" aria-label="بخش‌ها">
          <button type="button" aria-pressed={view === "board"} onClick={() => setView("board")}>سفارش‌های فعال</button>
          <button type="button" aria-pressed={view === "history"} onClick={() => setView("history")}>همه‌ی سفارش‌ها</button>
          <button type="button" aria-pressed={view === "products"} onClick={() => setView("products")}>محصولات</button>
        </nav>
        <div className="st-tools">
          <button type="button" className={`st-btn${sound ? " on" : ""}`} aria-pressed={sound} onClick={toggleSound}>
            {sound ? "صدا: روشن" : "صدا: خاموش"}
          </button>
          <button type="button" className="st-btn ghost" onClick={logout}>خروج</button>
        </div>
      </header>
      {/* بخش فعال همیشه سر پا می‌ماند تا سفارش جدید حتی هنگام دیدن تاریخچه صدا بدهد */}
      <div hidden={view !== "board"}><Board onUnauth={onUnauth} beep={beep} /></div>
      {view === "history" && <History onUnauth={onUnauth} />}
      {view === "products" && <Products onUnauth={onUnauth} />}
    </>
  );
}

/* ---------- ورود ---------- */

function Login({ configured, onDone }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await api("/api/staff/login", { method: "POST", body: JSON.stringify({ password }) });
      onDone();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="st-login" onSubmit={submit}>
      <h1>پنل سفارش‌ها</h1>
      <p>ورود کارمندان کافه انار</p>
      {!configured && (
        <p className="st-error">رمز پنل هنوز روی سرور تنظیم نشده. متغیر محیطی STAFF_PASSWORD را بگذار.</p>
      )}
      <label>رمز
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" autoFocus />
      </label>
      {error && <p className="st-error" role="alert">{error}</p>}
      <button type="submit" className="st-btn primary big" disabled={busy || !password}>{busy ? "…" : "ورود"}</button>
    </form>
  );
}

/* ---------- سفارش‌های فعال ---------- */

const COLUMNS = [["new", "جدید"], ["preparing", "در حال آماده‌سازی"], ["ready", "آماده‌ی تحویل"]];

function Board({ onUnauth, beep }) {
  const [orders, setOrders] = useState(null);
  const [offline, setOffline] = useState(false);
  const [busy, setBusy] = useState({});
  const [fresh, setFresh] = useState({});
  const [error, setError] = useState("");
  const [undo, setUndo] = useState(null);
  const [, tick] = useState(0);
  const seen = useRef(null);
  const beepRef = useRef(beep);
  const undoTimer = useRef(null);

  useEffect(() => { beepRef.current = beep; }, [beep]);

  const load = useCallback(async () => {
    try {
      const { orders: list } = await api("/api/orders?scope=active");
      setOffline(false);
      if (seen.current) {
        const added = list.filter((o) => !seen.current.has(o.id));
        if (added.length) {
          beepRef.current();
          navigator.vibrate?.(200);
          setFresh((f) => ({ ...f, ...Object.fromEntries(added.map((o) => [o.id, true])) }));
        }
      }
      seen.current = new Set([...(seen.current || []), ...list.map((o) => o.id)]);
      setOrders(list);
    } catch (e) {
      if (e.status === 401) onUnauth();
      else setOffline(true);
    }
  }, [onUnauth]);

  useEffect(() => {
    load();
    const poll = setInterval(load, 4000);
    const clock = setInterval(() => tick((n) => n + 1), 30000);
    const onVis = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearInterval(poll);
      clearInterval(clock);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [load]);

  const newCount = orders ? orders.filter((o) => o.status === "new").length : 0;
  useEffect(() => {
    document.title = newCount ? `(${fa(newCount)}) سفارش جدید | پنل انار` : "پنل سفارش‌ها | انار";
  }, [newCount]);

  const setStatus = async (order, status) => {
    const { order: saved } = await api(`/api/orders/${order.id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    return saved;
  };

  const move = async (o, status) => {
    if (busy[o.id]) return;
    setBusy((b) => ({ ...b, [o.id]: true }));
    setFresh((f) => { const n = { ...f }; delete n[o.id]; return n; });
    setError("");
    try {
      const saved = await setStatus(o, status);
      setOrders((list) =>
        list.flatMap((x) => (x.id !== saved.id ? [x] : ACTIVE_STATUSES.includes(saved.status) ? [saved] : []))
      );
      if (!ACTIVE_STATUSES.includes(status)) {
        clearTimeout(undoTimer.current);
        setUndo({ id: o.id, number: o.number, status, prev: o.status });
        undoTimer.current = setTimeout(() => setUndo(null), 9000);
      }
    } catch (e) {
      if (e.status === 401) onUnauth();
      else setError(e.message);
    } finally {
      setBusy((b) => { const n = { ...b }; delete n[o.id]; return n; });
    }
  };

  const doUndo = async () => {
    if (!undo) return;
    const u = undo;
    setUndo(null);
    clearTimeout(undoTimer.current);
    try {
      await setStatus({ id: u.id }, u.prev);
      await load();
    } catch (e) {
      if (e.status === 401) onUnauth();
      else setError(e.message);
    }
  };

  if (!orders) return <p className="st-loading">{offline ? "اتصال برقرار نیست…" : "در حال بارگذاری…"}</p>;

  return (
    <>
      {offline && <p className="st-banner" role="status">اتصال قطع شده؛ سفارش‌ها ممکن است به‌روز نباشند. تلاش دوباره خودکار است.</p>}
      {error && <p className="st-banner err" role="alert">{error}</p>}
      {orders.length === 0 && <p className="st-idle">سفارش فعالی نیست. سفارش جدید خودش اینجا می‌آید.</p>}
      <div className="st-board">
        {COLUMNS.map(([s, label]) => {
          const list = orders.filter((o) => o.status === s);
          return (
            <section key={s} className={`st-col st-col-${s}`} aria-label={label}>
              <h2>{label}<span>{fa(list.length)}</span></h2>
              {list.map((o) => (
                <OrderCard key={o.id} o={o} busy={!!busy[o.id]} fresh={!!fresh[o.id]} onMove={move} />
              ))}
            </section>
          );
        })}
      </div>
      {undo && (
        <div className="st-toast" role="status">
          <span>سفارش {fa(undo.number)} {undo.status === "done" ? "تحویل شد" : "لغو شد"}</span>
          <button type="button" onClick={doUndo}>برگردان</button>
        </div>
      )}
    </>
  );
}

function OrderCard({ o, busy, fresh, onMove }) {
  const next = NEXT_STEP[o.status];
  const prev = PREV_STEP[o.status];
  return (
    <article className={`st-card${fresh ? " is-fresh" : ""}`} aria-busy={busy}>
      <header>
        <strong className="st-num">{fa(o.number)}</strong>
        <span className={`st-tag ${o.type}`}>{where(o)}</span>
        <time dateTime={new Date(o.createdAt).toISOString()}>{ago(o.createdAt)}</time>
      </header>
      {o.name && <p className="st-name">{o.name}</p>}
      <ul className="st-items">
        {o.items.map((i) => (
          <li key={i.id}><b>{fa(i.qty)}×</b> {i.name}</li>
        ))}
      </ul>
      {o.note && <p className="st-note">{o.note}</p>}
      <footer>
        <span className="st-total">{toman(o.total)}</span>
        <div className="st-actions">
          {next && (
            <button type="button" className="st-btn primary" disabled={busy} onClick={() => onMove(o, next.to)}>
              {next.label}
            </button>
          )}
          {prev && o.status !== "new" && (
            <button type="button" className="st-btn ghost" disabled={busy} onClick={() => onMove(o, prev)}>برگشت</button>
          )}
          <button type="button" className="st-btn ghost danger" disabled={busy} onClick={() => onMove(o, "cancelled")}>لغو</button>
        </div>
      </footer>
    </article>
  );
}

/* ---------- همه‌ی سفارش‌ها با فیلتر ---------- */

const PRESETS = [
  ["today", "امروز"],
  ["yesterday", "دیروز"],
  ["week", "۷ روز اخیر"],
  ["month", "۳۰ روز اخیر"],
  ["all", "همه"],
  ["custom", "بازه‌ی دلخواه"],
];

function History({ onUnauth }) {
  const [today] = useState(() => dayKey());
  const [preset, setPreset] = useState("today");
  const [cFrom, setCFrom] = useState(today);
  const [cTo, setCTo] = useState(today);
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [q, setQ] = useState("");
  const [dq, setDq] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setDq(q), 300);
    return () => clearTimeout(t);
  }, [q]);

  let from = today;
  let to = today;
  if (preset === "yesterday") { from = to = addDays(today, -1); }
  else if (preset === "week") from = addDays(today, -6);
  else if (preset === "month") from = addDays(today, -29);
  else if (preset === "custom") { from = cFrom || today; to = cTo || from; }

  useEffect(() => {
    const p = new URLSearchParams();
    if (preset === "all") p.set("range", "all");
    else { p.set("from", from); p.set("to", to); }
    if (status) p.set("status", status);
    if (type) p.set("type", type);
    if (dq.trim()) p.set("q", dq.trim());

    let alive = true;
    setLoading(true);
    api(`/api/orders?${p}`)
      .then((d) => { if (alive) { setData(d); setError(""); } })
      .catch((e) => {
        if (!alive) return;
        if (e.status === 401) onUnauth();
        else setError(e.message);
      })
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [preset, from, to, status, type, dq, reload, onUnauth]);

  const change = async (o, next) => {
    try {
      await api(`/api/orders/${o.id}`, { method: "PATCH", body: JSON.stringify({ status: next }) });
      setReload((n) => n + 1);
    } catch (e) {
      if (e.status === 401) onUnauth();
      else setError(e.message);
    }
  };

  const s = data?.summary;

  return (
    <section aria-label="همه‌ی سفارش‌ها">
      <div className="st-filters">
        <label>بازه
          <select value={preset} onChange={(e) => setPreset(e.target.value)}>
            {PRESETS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        {preset === "custom" && (
          <>
            <label>از
              <input type="date" value={cFrom} max={cTo || undefined} onChange={(e) => setCFrom(e.target.value)} />
            </label>
            <label>تا
              <input type="date" value={cTo} min={cFrom || undefined} onChange={(e) => setCTo(e.target.value)} />
            </label>
          </>
        )}
        <label>وضعیت
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">همه</option>
            {STATUSES.map((v) => <option key={v} value={v}>{STATUS_LABEL[v]}</option>)}
          </select>
        </label>
        <label>نوع
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">همه</option>
            <option value="dine">{TYPE_LABEL.dine}</option>
            <option value="take">{TYPE_LABEL.take}</option>
          </select>
        </label>
        <label className="grow">جستجو
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="شماره، اسم، میز یا نام آیتم" />
        </label>
        <button type="button" className="st-btn ghost" onClick={() => setReload((n) => n + 1)}>به‌روزرسانی</button>
      </div>

      {error && <p className="st-banner err" role="alert">{error}</p>}

      {s && (
        <dl className="st-summary">
          <div><dt>تعداد سفارش</dt><dd>{fa(s.count)}</dd></div>
          <div><dt>تحویل‌شده</dt><dd>{fa(s.done)}</dd></div>
          <div><dt>لغوشده</dt><dd>{fa(s.cancelled)}</dd></div>
          <div><dt>جمع فروش (تحویل‌شده‌ها)</dt><dd>{toman(s.revenue)}</dd></div>
        </dl>
      )}
      {data?.truncated && <p className="st-banner">فقط ۲۰۰۰ سفارش جدیدتر نمایش داده شد؛ بازه را کوچک‌تر کن.</p>}

      <div className={loading ? "st-rows is-loading" : "st-rows"}>
        {data && data.orders.length === 0 && <p className="st-idle">سفارشی با این فیلترها پیدا نشد.</p>}
        <ul>
          {data?.orders.map((o) => (
            <li key={o.id}>
              <button type="button" className="st-row" aria-expanded={open === o.id} onClick={() => setOpen(open === o.id ? null : o.id)}>
                <span className="st-num">{fa(o.number)}</span>
                <span className="st-when">{fmtDate(o.createdAt)}</span>
                <span className="st-who">{where(o)}{o.name ? ` · ${o.name}` : ""}</span>
                <span className="st-sum">{toman(o.total)}</span>
                <span className={`st-badge s-${o.status}`}>{STATUS_LABEL[o.status]}</span>
              </button>
              {open === o.id && (
                <div className="st-detail">
                  <ul className="st-items">
                    {o.items.map((i) => (
                      <li key={i.id}><b>{fa(i.qty)}×</b> {i.name} <span className="muted">{toman(i.price * i.qty)}</span></li>
                    ))}
                  </ul>
                  {o.note && <p className="st-note">{o.note}</p>}
                  <div className="st-status-set" role="group" aria-label="تغییر وضعیت">
                    {STATUSES.map((v) => (
                      <button key={v} type="button" aria-pressed={o.status === v} disabled={o.status === v} onClick={() => change(o, v)}>
                        {STATUS_LABEL[v]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- محصولات: موجود / تمام‌شده ---------- */

const STOCK_FILTERS = [
  ["", "همه"],
  ["available", "موجود"],
  ["soldOut", "تمام‌شده"],
];
const PRODUCTS_REFRESH_MS = 15_000;

// جستجو بدون حساسیت به نیم‌فاصله، فاصله، ی/ي، ک/ك و نوع رقم
const searchKey = (text) =>
  normDigits(text).replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\u200c\s]/g, "").toLowerCase();

function Products({ onUnauth }) {
  const [soldOutIds, setSoldOutIds] = useState(null);
  const [pendingIds, setPendingIds] = useState(() => new Set());
  const [categoryId, setCategoryId] = useState("");
  const [stock, setStock] = useState("");
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const togglesInFlight = useRef(0);

  const load = useCallback(async () => {
    if (togglesInFlight.current > 0) return;
    try {
      const data = await api("/api/menu");
      setSoldOutIds(new Set(data.soldOutIds));
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, PRODUCTS_REFRESH_MS);
    const loadWhenVisible = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", loadWhenVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", loadWhenVisible);
    };
  }, [load]);

  const markSoldOut = (itemId, soldOut) =>
    setSoldOutIds((current) => {
      const next = new Set(current);
      if (soldOut) next.add(itemId); else next.delete(itemId);
      return next;
    });

  const markPending = (itemId, pending) =>
    setPendingIds((current) => {
      const next = new Set(current);
      if (pending) next.add(itemId); else next.delete(itemId);
      return next;
    });

  const toggle = async (item) => {
    const soldOut = !soldOutIds.has(item.id);
    togglesInFlight.current += 1;
    markPending(item.id, true);
    markSoldOut(item.id, soldOut);
    setError("");
    try {
      await api(`/api/menu/${item.id}`, { method: "PATCH", body: JSON.stringify({ soldOut }) });
    } catch (e) {
      markSoldOut(item.id, !soldOut);
      if (e.status === 401) onUnauth();
      else setError(e.message);
    } finally {
      togglesInFlight.current -= 1;
      markPending(item.id, false);
    }
  };

  if (!soldOutIds) return <p className="st-loading">{error || "در حال بارگذاری…"}</p>;

  const wantedKey = searchKey(query);
  const visibleItems = items.filter((item) => {
    if (categoryId && item.category !== categoryId) return false;
    if (stock && soldOutIds.has(item.id) !== (stock === "soldOut")) return false;
    return !wantedKey || searchKey(item.name).includes(wantedKey);
  });
  const soldOutCount = items.filter((item) => soldOutIds.has(item.id)).length;

  return (
    <section aria-label="محصولات">
      <div className="st-filters">
        <label>دسته
          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">همه</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </label>
        <label>موجودی
          <select value={stock} onChange={(e) => setStock(e.target.value)}>
            {STOCK_FILTERS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label className="grow">جستجو
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="نام محصول" />
        </label>
      </div>

      {error && <p className="st-banner err" role="alert">{error}</p>}

      <dl className="st-summary">
        <div><dt>همه‌ی محصولات</dt><dd>{fa(items.length)}</dd></div>
        <div><dt>موجود</dt><dd>{fa(items.length - soldOutCount)}</dd></div>
        <div><dt>تمام‌شده</dt><dd>{fa(soldOutCount)}</dd></div>
      </dl>

      {visibleItems.length === 0 && <p className="st-idle">محصولی با این فیلترها پیدا نشد.</p>}

      {categories.map((category) => {
        const categoryItems = visibleItems.filter((item) => item.category === category.id);
        if (categoryItems.length === 0) return null;
        return (
          <section key={category.id} className="st-products-group" aria-label={category.label}>
            <h2>{category.label}<small>{fa(categoryItems.length)} محصول</small></h2>
            <ul>
              {categoryItems.map((item) => {
                const soldOut = soldOutIds.has(item.id);
                return (
                  <li key={item.id} className={`st-product${soldOut ? " is-soldout" : ""}`}>
                    <MiniGlyph glyph={item.glyph} size={48} />
                    <div className="st-product-name">
                      <strong>{item.name}</strong>
                      {soldOut && <small>تمام شده</small>}
                    </div>
                    <span className="st-product-price">{toman(item.price)}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={!soldOut}
                      aria-label={`موجودی ${item.name}`}
                      className="st-stock"
                      disabled={pendingIds.has(item.id)}
                      onClick={() => toggle(item)}
                    >
                      {soldOut ? "تمام شد" : "موجود"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </section>
  );
}
