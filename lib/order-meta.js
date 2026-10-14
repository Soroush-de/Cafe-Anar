// ثابت‌ها و ابزارهای مشترک بین سرور و پنل کارمندان.

export const STATUSES = ["new", "preparing", "ready", "done", "cancelled"];
export const ACTIVE_STATUSES = ["new", "preparing", "ready"];

export const STATUS_LABEL = {
  new: "جدید",
  preparing: "در حال آماده‌سازی",
  ready: "آماده‌ی تحویل",
  done: "تحویل شد",
  cancelled: "لغو شد",
};

// قدم بعدی هر سفارش فعال و متن دکمه‌اش
export const NEXT_STEP = {
  new: { to: "preparing", label: "شروع آماده‌سازی" },
  preparing: { to: "ready", label: "آماده شد" },
  ready: { to: "done", label: "تحویل شد" },
};
export const PREV_STEP = { preparing: "new", ready: "preparing", done: "ready", cancelled: "new" };

export const TYPE_LABEL = { dine: "در کافه", take: "بیرون‌بر" };

export const TZ = "Asia/Tehran";
// ایران از ۱۴۰۱ ساعت تابستانی ندارد؛ آفست ثابت +۳:۳۰.
const TZ_OFFSET_MS = 210 * 60 * 1000;

// "YYYY-MM-DD" روز تهران برای یک زمان (میلی‌ثانیه)
export function dayKey(ms = Date.now()) {
  return new Date(ms + TZ_OFFSET_MS).toISOString().slice(0, 10);
}

// شروع روز تهران (میلی‌ثانیه) از "YYYY-MM-DD"؛ اگر معتبر نبود null
export function dayStart(key) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key || "");
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  return Number.isNaN(t) ? null : t - TZ_OFFSET_MS;
}

export function addDays(key, n) {
  const s = dayStart(key);
  if (s === null) return dayKey();
  return dayKey(s + n * 86400000 + 3600000);
}

// ارقام فارسی و عربی → لاتین (برای جستجو)
export function normDigits(s = "") {
  return String(s)
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));
}
