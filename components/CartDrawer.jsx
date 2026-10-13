"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { MiniGlyph } from "./Glyph";
import { fa, toman } from "@/lib/format";
import { site } from "@/lib/site";

const TABLE_KEY = "anar-table";
const TABLE_REQUIRED_MESSAGE = "شماره‌ی میز را وارد کن.";

export default function CartDrawer() {
  const { lines, count, total, setQty, clear, open, setOpen } = useCart();
  const [step, setStep] = useState("edit");
  const [type, setType] = useState("dine");
  const [name, setName] = useState("");
  const [table, setTable] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [hasTableError, setHasTableError] = useState(false);
  const [placed, setPlaced] = useState(null);
  const closeRef = useRef(null);
  const areaRef = useRef(null);
  const tableInputRef = useRef(null);

  const current = step === "done" ? "done" : count === 0 ? "edit" : step;

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("table");
      if (q && q.trim())
        sessionStorage.setItem(TABLE_KEY, q.trim().slice(0, 10));
      const saved = sessionStorage.getItem(TABLE_KEY);
      if (saved) {
        setTable(saved);
        setType("dine");
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  const text = useMemo(() => {
    const head = ["سفارش از سایت کافه بیکری انار"];
    head.push(
      type === "dine"
        ? `نوع: در کافه${table.trim() ? ` — میز ${table.trim()}` : ""}`
        : "نوع: بیرون‌بر",
    );
    if (name.trim()) head.push(`نام: ${name.trim()}`);
    const body = lines.map(
      (l) => `${fa(l.qty)}× ${l.name} — ${fa(l.qty * l.price)}`,
    );
    const foot = [`جمع: ${toman(total)}`];
    if (note.trim()) foot.push(`توضیحات: ${note.trim()}`);
    return [...head, "———", ...body, "———", ...foot].join("\n");
  }, [lines, total, type, name, table, note]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      areaRef.current?.select();
    }
  };

  const close = () => {
    setOpen(false);
    if (step === "done") {
      setStep("edit");
      setPlaced(null);
    }
  };

  const clearTableError = () => {
    setHasTableError(false);
    setError("");
  };

  const selectOrderType = (nextType) => {
    setType(nextType);
    clearTableError();
  };

  const changeTable = (event) => {
    setTable(event.target.value);
    if (hasTableError) clearTableError();
  };

  const submit = async () => {
    if (submitting) return;

    // شماره‌ی میز برای سفارش «در کافه» اجباریه (فاصله‌ی خالی هم قبول نیست)
    if (type === "dine" && !table.trim()) {
      setHasTableError(true);
      setError(TABLE_REQUIRED_MESSAGE);
      tableInputRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          table,
          name,
          note,
          lines: lines.map((l) => ({ id: l.id, qty: l.qty })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "ثبت سفارش انجام نشد. دوباره امتحان کن.");
        return;
      }
      setPlaced({
        number: data.number,
        type,
        table: table.trim(),
        name: name.trim(),
        total: data.total,
      });
      setStep("done");
      setNote("");
      clear();
    } catch {
      setError("اتصال برقرار نشد. اینترنت را چک کن و دوباره امتحان کن.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        className={`scrim${open ? " is-open" : ""}`}
        onClick={close}
        aria-hidden="true"
      />
      <aside
        className={`drawer${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        inert={!open}
      >
        <header className="drawer-head">
          <h2 id="drawer-title">
            {current === "done"
              ? "سفارش ثبت شد"
              : current === "send"
                ? "ارسال دستی سفارش"
                : "سفارش تو"}
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="icon-btn"
            onClick={close}
            aria-label="بستن"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>

        {current === "done" && placed ? (
          <>
            <div className="drawer-done">
              <div className="done-mark" aria-hidden="true">
                ✓
              </div>
              <p className="done-title">سفارشت به کافه رسید</p>
              <p className="done-num">
                شماره‌ی سفارش<strong>{fa(placed.number)}</strong>
              </p>
              <p className="done-meta">
                {placed.type === "dine"
                  ? placed.table
                    ? `در کافه — میز ${placed.table}`
                    : "در کافه"
                  : "بیرون‌بر"}
                {placed.name ? ` · ${placed.name}` : ""}
                {` · ${toman(placed.total)}`}
              </p>
              <p className="send-note">شماره‌ی سفارش را نگه دار.</p>
            </div>
            <footer className="drawer-foot">
              <button
                type="button"
                className="btn btn-red btn-block"
                onClick={close}
              >
                باشه
              </button>
            </footer>
          </>
        ) : count === 0 ? (
          <div className="drawer-empty">
            <p>هنوز چیزی روی میزت نیست.</p>
            <a className="btn btn-red" href="/#order" onClick={close}>
              برو سراغ میز
            </a>
          </div>
        ) : current === "edit" ? (
          <>
            <div className="drawer-body">
              <ul className="cart-lines">
                {lines.map((l) => (
                  <li key={l.id}>
                    <MiniGlyph g={l.g} size={48} />
                    <div className="cl-info">
                      <strong>{l.name}</strong>
                      <span>{toman(l.price)}</span>
                    </div>
                    <Stepper
                      value={l.qty}
                      onChange={(n) => setQty(l.id, n)}
                      label={l.name}
                    />
                  </li>
                ))}
              </ul>

              <fieldset className="seg" aria-label="نوع سفارش">
                <button
                  type="button"
                  aria-pressed={type === "dine"}
                  onClick={() => selectOrderType("dine")}
                >
                  در کافه
                </button>
                <button
                  type="button"
                  aria-pressed={type === "take"}
                  onClick={() => selectOrderType("take")}
                >
                  بیرون‌بر
                </button>
              </fieldset>

              <div className="fields">
                {type === "dine" && (
                  <label>
                    شماره‌ی میز
                    <input
                      ref={tableInputRef}
                      required
                      aria-required="true"
                      aria-invalid={hasTableError}
                      inputMode="numeric"
                      value={table}
                      onChange={changeTable}
                      placeholder="مثلاً ۵"
                    />
                  </label>
                )}
                <label>
                  اسم تو
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="برای صدا زدن"
                    autoComplete="name"
                  />
                </label>
                <label>
                  توضیحات
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="مثلاً: بدون شکر"
                  />
                </label>
              </div>
            </div>
            <footer className="drawer-foot">
              <div className="total">
                <span>جمع</span>
                <strong>{toman(total)}</strong>
              </div>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button
                type="button"
                className="btn btn-red btn-block"
                onClick={submit}
                disabled={submitting}
              >
                {submitting ? "در حال ثبت…" : "ثبت سفارش"}
              </button>
              <button
                type="button"
                className="link-btn"
                onClick={() => setStep("send")}
              >
                ثبت نشد؟ ارسال دستی
              </button>
              <button type="button" className="link-btn" onClick={clear}>
                خالی کردن سفارش
              </button>
            </footer>
          </>
        ) : (
          <>
            <div className="drawer-body">
              <p className="send-note">
                اگه ثبت آنلاین کار نکرد، متن زیر را برای کافه بفرست یا با آن‌ها
                تماس بگیر.
              </p>
              <textarea
                ref={areaRef}
                className="order-text"
                readOnly
                value={text}
                rows={Math.min(14, text.split("\n").length + 1)}
                aria-label="متن سفارش"
              />
            </div>
            <footer className="drawer-foot">
              <button
                type="button"
                className="btn btn-red btn-block"
                onClick={copy}
              >
                {copied ? "کپی شد ✓" : "کپی متن سفارش"}
              </button>
              <div className="foot-row">
                <a className="btn btn-outline" href={`tel:${site.phone.tel}`}>
                  تماس با کافه
                </a>
                <a
                  className="btn btn-outline"
                  href={site.instagram.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  اینستاگرام
                </a>
              </div>
              <button
                type="button"
                className="link-btn"
                onClick={() => setStep("edit")}
              >
                برگشت و ویرایش
              </button>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}

export function Stepper({ value, onChange, label }) {
  return (
    <div className="stepper" role="group" aria-label={`تعداد ${label}`}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        aria-label={`کم کردن ${label}`}
      >
        −
      </button>
      <output aria-live="polite">{fa(value)}</output>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label={`اضافه کردن ${label}`}
      >
        +
      </button>
    </div>
  );
}
