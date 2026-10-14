const CHOCOLATE = "#4a2418";
const PISTACHIO = "#a9c46a";
const HONEY = "#e0a73a";
const WHITE_GLAZE = "#fff3d6";

export const bakery = [
  { id: "plain-croissant", category: "bakery", name: "کروسان کره‌ای ساده", price: 288_000, description: "لایه‌لایه و کره‌ای، بهترین همراهِ قهوه.", glyph: { type: "croissant" }, pairWith: "latte-60" },
  { id: "nutella-croissant", category: "bakery", name: "کروسان نوتلا (ایرانی)", price: 358_000, glyph: { type: "croissant", drizzle: CHOCOLATE } },
  { id: "pistachio-cream-croissant", category: "bakery", name: "کروسان کرم پسته", price: 408_000, glyph: { type: "croissant", drizzle: PISTACHIO } },
  { id: "almond-honey-croissant", category: "bakery", name: "کروسان بادام و عسل", price: 385_000, glyph: { type: "croissant", drizzle: HONEY } },
  { id: "banana-strawberry-croissant", category: "bakery", name: "کروسان موز و توت فرنگی", price: 498_000, glyph: { type: "croissant", fruit: true } },
  { id: "cinnamon-walnut-roll", category: "bakery", name: "رول دارچین و گردو", price: 338_000, glyph: { type: "roll", glaze: WHITE_GLAZE } },
  { id: "chocolate-roll", category: "bakery", name: "رول چاکلت", price: 358_000, glyph: { type: "roll", glaze: CHOCOLATE }, pairWith: "hot-chocolate" },
  { id: "twist", category: "bakery", name: "توئیست", price: 308_000, glyph: { type: "roll" } },
  { id: "new-york-nutella-roll", category: "bakery", name: "رول نیویورکی نوتلا", price: 308_000, glyph: { type: "roll", glaze: CHOCOLATE } },
  { id: "new-york-pistachio-roll", category: "bakery", name: "رول نیویورکی پسته", price: 358_000, glyph: { type: "roll", glaze: PISTACHIO } },
  { id: "hot-pistachio-roll", category: "bakery", name: "رول هات پسته", price: 398_000, glyph: { type: "roll", glaze: "#8aa84a" } },
];
