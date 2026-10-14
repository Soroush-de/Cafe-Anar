import { cup, mug } from "../glyphs.js";

const ESPRESSO = "#3b2112";
const AMERICANO = "#3e2415";
const CORTADO = "#7b4c26";
const CAPPUCCINO = "#6b4226";
const LATTE = "#a87848";
const MOCHA = "#4a2a1c";
const NESCAFE_MILK = "#b98a5a";

// هر قهوه با دو ترکیب دانه (۶۰ و ۱۰۰ عربیکا) فروخته می‌شود؛ هر ترکیب یک آیتم جدا است
// تا اگر یکی تمام شد، دیگری هنوز قابل سفارش باشد.
export const coffee = [
  { id: "espresso-60", category: "coffee", name: "اسپرسو ۶۰ عربیکا", price: 268_000, description: "یک شات غلیظ و کوتاه با کِرِمای طلایی.", glyph: cup(ESPRESSO, "crema"), scale: 0.85, pairWith: "plain-croissant" },
  { id: "espresso-100", category: "coffee", name: "اسپرسو ۱۰۰ عربیکا", price: 288_000, description: "یک شات غلیظ و کوتاه با کِرِمای طلایی.", glyph: cup(ESPRESSO, "crema"), scale: 0.85, pairWith: "plain-croissant" },
  { id: "cortado-60", category: "coffee", name: "کورتادو ۶۰ عربیکا", price: 288_000, description: "اسپرسو و کمی شیر؛ کوتاه و نرم.", glyph: cup(CORTADO, "foam"), scale: 0.85 },
  { id: "cortado-100", category: "coffee", name: "کورتادو ۱۰۰ عربیکا", price: 308_000, description: "اسپرسو و کمی شیر؛ کوتاه و نرم.", glyph: cup(CORTADO, "foam"), scale: 0.85 },
  { id: "americano-60", category: "coffee", name: "آمریکانو ۶۰ عربیکا", price: 268_000, description: "اسپرسو و آب داغ؛ سبک و بلند برای نشستن.", glyph: mug(AMERICANO), pairWith: "plain-croissant" },
  { id: "americano-100", category: "coffee", name: "آمریکانو ۱۰۰ عربیکا", price: 288_000, description: "اسپرسو و آب داغ؛ سبک و بلند برای نشستن.", glyph: mug(AMERICANO), pairWith: "plain-croissant" },
  { id: "cappuccino-60", category: "coffee", name: "کاپوچینو ۶۰ عربیکا", price: 308_000, description: "اسپرسو، شیر داغ و فومی نرم.", glyph: cup(CAPPUCCINO, "foam"), pairWith: "plain-croissant" },
  { id: "cappuccino-100", category: "coffee", name: "کاپوچینو ۱۰۰ عربیکا", price: 328_000, description: "اسپرسو، شیر داغ و فومی نرم.", glyph: cup(CAPPUCCINO, "foam"), pairWith: "plain-croissant" },
  { id: "latte-60", category: "coffee", name: "لاته ۶۰ عربیکا", price: 328_000, description: "شیر بخارداده با یک شات اسپرسو و طرحی روی فنجان.", glyph: cup(LATTE, "heart"), pairWith: "san-sebastian-cheesecake" },
  { id: "latte-100", category: "coffee", name: "لاته ۱۰۰ عربیکا", price: 348_000, description: "شیر بخارداده با یک شات اسپرسو و طرحی روی فنجان.", glyph: cup(LATTE, "heart"), pairWith: "san-sebastian-cheesecake" },
  { id: "mocha-60", category: "coffee", name: "موکا ۶۰ عربیکا", price: 338_000, description: "قهوه و شکلات با خامه‌ی روی لیوان.", glyph: mug(MOCHA, "cream"), pairWith: "chocolate-roll" },
  { id: "mocha-100", category: "coffee", name: "موکا ۱۰۰ عربیکا", price: 358_000, description: "قهوه و شکلات با خامه‌ی روی لیوان.", glyph: mug(MOCHA, "cream"), pairWith: "chocolate-roll" },
  { id: "affogato-60", category: "coffee", name: "اسپرسو آفوگاتو ۶۰ عربیکا", price: 348_000, description: "اسپرسوی داغ روی یک اسکوپ بستنی.", glyph: cup(ESPRESSO, "scoop") },
  { id: "affogato-100", category: "coffee", name: "اسپرسو آفوگاتو ۱۰۰ عربیکا", price: 368_000, description: "اسپرسوی داغ روی یک اسکوپ بستنی.", glyph: cup(ESPRESSO, "scoop") },
  { id: "con-panna-60", category: "coffee", name: "کن پانا ۶۰ عربیکا", price: 348_000, description: "اسپرسو با یک کلاهک خامه.", glyph: cup(ESPRESSO, "cream"), scale: 0.9 },
  { id: "con-panna-100", category: "coffee", name: "کن پانا ۱۰۰ عربیکا", price: 368_000, description: "اسپرسو با یک کلاهک خامه.", glyph: cup(ESPRESSO, "cream"), scale: 0.9 },
  { id: "nescafe-milk", category: "coffee", name: "شیر نسکافه", price: 218_000, glyph: mug(NESCAFE_MILK, "foam") },
];
