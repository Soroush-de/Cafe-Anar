import { glass } from "../glyphs.js";

const ICED_COFFEE = "#3e2415";
const ICED_LATTE = "#c9a27a";
const CHOCOLATE_MILK = "#5a2f1f";
const PINK_MILK = "#eaa0b6";
const MATCHA = "#9bbd6a";
const RED_STRAW = "#b3122b";
const IVORY_STRAW = "#fbf5ea";
const GREEN_STRAW = "#7a9a55";

// همه‌ی قهوه‌های سرد هم با ترکیب ۶۰ و هم ۱۰۰ عربیکا فروخته می‌شوند.
export const cold = [
  { id: "strawberry-iced-tea", category: "cold", name: "آیس تی توت فرنگی", price: 228_000, description: "چای سرد با طعم توت‌فرنگی.", glyph: glass("#e0556b", { ice: true, garnish: "strawberry", straw: IVORY_STRAW }) },
  { id: "iced-chocolate", category: "cold", name: "آیس چاکلت", price: 308_000, description: "شکلات سرد با خامه روی یخ.", glyph: glass(CHOCOLATE_MILK, { ice: true, garnish: "cream", straw: RED_STRAW }) },
  { id: "iced-pink-chocolate", category: "cold", name: "آیس پینک چاکلت", price: 308_000, description: "پینک چاکلت با یخ و شیر.", glyph: glass(PINK_MILK, { ice: true, garnish: "cream", straw: RED_STRAW }) },
  { id: "iced-americano-60", category: "cold", name: "آیس آمریکانو ۶۰ عربیکا", price: 268_000, description: "قهوه‌ی سرد و تازه روی یخ.", glyph: glass(ICED_COFFEE, { ice: true, straw: IVORY_STRAW }) },
  { id: "iced-americano-100", category: "cold", name: "آیس آمریکانو ۱۰۰ عربیکا", price: 288_000, description: "قهوه‌ی سرد و تازه روی یخ.", glyph: glass(ICED_COFFEE, { ice: true, straw: IVORY_STRAW }) },
  { id: "iced-latte-60", category: "cold", name: "آیس لاته ۶۰ عربیکا", price: 328_000, description: "اسپرسو، شیر سرد و یخ.", glyph: glass(ICED_LATTE, { ice: true, straw: RED_STRAW }) },
  { id: "iced-latte-100", category: "cold", name: "آیس لاته ۱۰۰ عربیکا", price: 348_000, description: "اسپرسو، شیر سرد و یخ.", glyph: glass(ICED_LATTE, { ice: true, straw: RED_STRAW }) },
  { id: "iced-berry-latte-60", category: "cold", name: "آیس لاته بری ۶۰ عربیکا", price: 368_000, description: "آیس لاته با طعم میوه‌های قرمز.", glyph: glass("#d99aa8", { ice: true, garnish: "strawberry", straw: IVORY_STRAW }) },
  { id: "iced-berry-latte-100", category: "cold", name: "آیس لاته بری ۱۰۰ عربیکا", price: 388_000, description: "آیس لاته با طعم میوه‌های قرمز.", glyph: glass("#d99aa8", { ice: true, garnish: "strawberry", straw: IVORY_STRAW }) },
  { id: "frappuccino-60", category: "cold", name: "فراپاچینو ۶۰ عربیکا", price: 348_000, description: "قهوه‌ی یخ‌زده با خامه.", glyph: glass("#b98a5a", { garnish: "cream", straw: RED_STRAW }) },
  { id: "frappuccino-100", category: "cold", name: "فراپاچینو ۱۰۰ عربیکا", price: 368_000, description: "قهوه‌ی یخ‌زده با خامه.", glyph: glass("#b98a5a", { garnish: "cream", straw: RED_STRAW }) },
  { id: "iced-mocha-60", category: "cold", name: "آیس موکا ۶۰ عربیکا", price: 338_000, description: "قهوه و شکلات سرد با خامه.", glyph: glass("#6a3a26", { ice: true, garnish: "cream", straw: RED_STRAW }) },
  { id: "iced-caramel-macchiato-60", category: "cold", name: "آیس کارامل ماکیاتو ۶۰ عربیکا", price: 363_000, description: "شیر سرد، اسپرسو و سس کارامل.", glyph: glass("#c58b4a", { ice: true, garnish: "cream", drizzle: "#b8741f", straw: IVORY_STRAW }) },
  { id: "iced-caramel-macchiato-100", category: "cold", name: "آیس کارامل ماکیاتو ۱۰۰ عربیکا", price: 393_000, description: "شیر سرد، اسپرسو و سس کارامل.", glyph: glass("#c58b4a", { ice: true, garnish: "cream", drizzle: "#b8741f", straw: IVORY_STRAW }) },
  { id: "iced-romano-60", category: "cold", name: "آیس رومانو ۶۰ عربیکا", price: 288_000, description: "اسپرسو سرد با یک برش لیمو.", glyph: glass("#5a3a22", { ice: true, garnish: "lemon", straw: IVORY_STRAW }) },
  { id: "iced-romano-100", category: "cold", name: "آیس رومانو ۱۰۰ عربیکا", price: 308_000, description: "اسپرسو سرد با یک برش لیمو.", glyph: glass("#5a3a22", { ice: true, garnish: "lemon", straw: IVORY_STRAW }) },
  { id: "iced-matcha-latte", category: "cold", name: "آیس ماچا لاته", price: 420_000, description: "ماچا و شیر سرد روی یخ.", glyph: glass(MATCHA, { ice: true, straw: IVORY_STRAW }) },
  { id: "matcha-cato", category: "cold", name: "ماچاکاتو", price: 420_000, description: "ماچای سرد با خامه.", glyph: glass("#7fa65a", { ice: true, garnish: "cream", drizzle: "#4f7a3a", straw: GREEN_STRAW }) },
  { id: "soda-shot", category: "cold", name: "شات سودا", price: 160_000, glyph: glass("#dcebe8", { ice: true }), scale: 0.85 },
];
