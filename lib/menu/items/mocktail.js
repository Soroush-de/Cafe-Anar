import { glass } from "../glyphs.js";

const IVORY_STRAW = "#fbf5ea";
const GREEN_STRAW = "#7a9a55";
const RED_STRAW = "#b3122b";

export const mocktail = [
  { id: "pomo-lime", category: "mocktail", name: "پومو لایم", price: 358_000, description: "انار تازه و آبمیوه، ترش و نمکی.", glyph: glass("#b81d3a", { ice: true, garnish: "seeds", straw: IVORY_STRAW }), signature: true, pairWith: "dubai-cheesecake" },
  { id: "blue-sky", category: "mocktail", name: "بلواسکای", price: 328_000, glyph: glass("#38a8e0", { ice: true, garnish: "lime", straw: IVORY_STRAW }) },
  { id: "red-spicy", category: "mocktail", name: "رد اسپایسی", price: 378_000, glyph: glass("#c0392b", { ice: true, garnish: "strawberry", straw: IVORY_STRAW }) },
  { id: "green-lime", category: "mocktail", name: "گرین لایم", price: 328_000, glyph: glass("#9ed36a", { ice: true, garnish: "lime", straw: IVORY_STRAW }) },
  { id: "mojito", category: "mocktail", name: "موهیتو", price: 258_000, description: "لیمو، نعنا.", glyph: glass("#cfe6b0", { ice: true, garnish: "mint", straw: IVORY_STRAW }) },
  { id: "red-mojito", category: "mocktail", name: "رد موهیتو", price: 278_000, glyph: glass("#d9536a", { ice: true, garnish: "mint", straw: IVORY_STRAW }) },
  { id: "lemonade", category: "mocktail", name: "لیموناد", price: 258_000, glyph: glass("#f2dc72", { ice: true, garnish: "lemon", straw: GREEN_STRAW }) },
  { id: "tropical", category: "mocktail", name: "تروپیکال", price: 408_000, description: "اسموتی استوایی، انبه و آناناس.", glyph: glass("#f5a742", { garnish: "pineapple", straw: IVORY_STRAW }) },
  { id: "sharbat-mix", category: "mocktail", name: "شربت میکس", price: 328_000, glyph: glass("#e07b7b", { ice: true, garnish: "orange", straw: IVORY_STRAW }) },
  { id: "signature-mocktail", category: "mocktail", name: "سیگنیچر", price: 328_000, description: "نوشیدنی مخصوص بارتندر، به سلیقه‌ی طعمی شما.", glyph: glass("#8e5cc4", { ice: true, garnish: "strawberry", straw: RED_STRAW }) },
  { id: "fruity-concealer", category: "mocktail", name: "ماکتل میوه‌ای کنسیلر", price: 268_000, glyph: glass("#f08a5d", { ice: true, garnish: "orange", straw: IVORY_STRAW }) },
  { id: "ginger-lemon", category: "mocktail", name: "جینجر لمون", price: 328_000, description: "لیموناد زنجبیلی.", glyph: glass("#f0d56b", { ice: true, garnish: "lemon", straw: GREEN_STRAW }) },
  { id: "saffron-khakshir", category: "mocktail", name: "شربت خاکشیر زعفران", price: 268_000, glyph: glass("#e8b84a", { ice: true, straw: IVORY_STRAW }) },
];
