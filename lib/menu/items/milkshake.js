import { glass } from "../glyphs.js";

const RED_STRAW = "#b3122b";
const IVORY_STRAW = "#fbf5ea";
const CHOCOLATE = "#4a2418";
const STRAWBERRY_SAUCE = "#c8203a";

const shake = (liquid, { drizzle = CHOCOLATE, straw = RED_STRAW } = {}) =>
  glass(liquid, { garnish: "cream", drizzle, straw });

export const milkshake = [
  { id: "berry-frappe", category: "milkshake", name: "فراپه بری", price: 428_000, description: "میکس توت فرنگی همراه با یخ کراش و خامه.", glyph: shake("#e86a82", { drizzle: STRAWBERRY_SAUCE }) },
  { id: "mango-peach-frappe", category: "milkshake", name: "فراپه انبه هلو", price: 428_000, description: "میکس انبه و هلو با یخ کراش و خامه.", glyph: shake("#f6b24a", { drizzle: "#e0792e", straw: IVORY_STRAW }) },
  { id: "pistachio-shake", category: "milkshake", name: "شیک پسته", price: 420_000, description: "بستنی، کرم پسته، شیر.", glyph: shake("#b5cf8a", { drizzle: "#6b8e3a" }) },
  { id: "nutella-shake", category: "milkshake", name: "شیک نوتلا", price: 358_000, glyph: shake("#7a4a2c") },
  { id: "chocolate-berry-shake", category: "milkshake", name: "شوکوتلابری", price: 428_000, description: "بستنی، نوتلا، توت فرنگی، موز.", glyph: shake("#8a4a3a", { drizzle: STRAWBERRY_SAUCE }) },
  { id: "brownie-shake", category: "milkshake", name: "شیک براونی", price: 308_000, glyph: shake("#5a3020") },
  { id: "tiramisu-shake", category: "milkshake", name: "شیک تیرامیسو", price: 318_000, glyph: shake("#c9a27a") },
  { id: "berry-shake", category: "milkshake", name: "شیک بری", price: 388_000, description: "ترکیبی از میوه‌های قرمز.", glyph: shake("#c9456a", { drizzle: STRAWBERRY_SAUCE }) },
  { id: "protein-shake", category: "milkshake", name: "شیک پروتئین", price: 420_000, description: "پودر وی، بستنی وانیل، شیر، کره بادام زمینی، موز، عسل، خرما و گردو.", glyph: shake("#d9b98a", { straw: IVORY_STRAW }) },
  { id: "mango-shake", category: "milkshake", name: "میلک شیک انبه", price: 308_000, glyph: shake("#f5b83d", { drizzle: "#e0792e", straw: IVORY_STRAW }) },
  { id: "peanut-butter-shake", category: "milkshake", name: "شیک بادوم زمینی", price: 338_000, glyph: shake("#c99a5a") },
];
