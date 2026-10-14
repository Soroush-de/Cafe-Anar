import { frenchPress, teaGlass } from "../glyphs.js";

const BLACK_TEA = "#9a3412";

export const herbalTea = [
  { id: "green-tea", category: "herbalTea", name: "چای سبز", price: 158_000, glyph: teaGlass("#8aa84a") },
  { id: "energy-herbal-tea", category: "herbalTea", name: "دمنوش انرژی", price: 218_000, description: "عصاره زنجبیل، دارچین، اسلایس لیمو.", glyph: teaGlass("#e0a64a") },
  { id: "calm-herbal-tea", category: "herbalTea", name: "دمنوش آرامش", price: 218_000, glyph: teaGlass("#b79ad6") },
  { id: "moroccan-herbal-tea", category: "herbalTea", name: "دمنوش مراکشی", price: 218_000, description: "به و سیب، نعنا، چای سبز، هل.", glyph: teaGlass("#9fbf6f") },
  { id: "fruit-herbal-tea", category: "herbalTea", name: "دمنوش میوه‌ای", price: 218_000, description: "چای ترش، توت فرنگی خشک، لیمو خشک، پرتقال خشک.", glyph: teaGlass("#c0392b") },
  { id: "black-tea-french-press-single", category: "herbalTea", name: "چای سیاه فرنچ پرس یک نفره", price: 168_000, glyph: frenchPress(BLACK_TEA), scale: 0.9 },
  { id: "black-tea-french-press-double", category: "herbalTea", name: "چای سیاه فرنچ پرس دو نفره", price: 288_000, glyph: frenchPress(BLACK_TEA) },
  { id: "takeaway-black-tea", category: "herbalTea", name: "چای سیاه لیوانی (بیرون‌بر)", price: 60_000, glyph: teaGlass(BLACK_TEA), scale: 0.9 },
];
