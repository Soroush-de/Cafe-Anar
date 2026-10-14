import { cup, mug } from "../glyphs.js";

export const extras = [
  { id: "vip-service", category: "extras", name: "سرویس VIP", price: 50_000, glyph: { type: "tray" } },
  { id: "arabica-100-upgrade", category: "extras", name: "قهوه ۱۰۰ عربیکا برای نوشیدنی", price: 20_000, glyph: cup("#3b2112", "crema"), scale: 0.8 },
  { id: "syrup", category: "extras", name: "سیروپ", price: 30_000, description: "فندق، کارامل، وانیل، شکلات، لوتوس، نارگیل، بادام تلخ.", glyph: { type: "syrup", color: "#c58b4a" } },
  { id: "milk-shot", category: "extras", name: "شات شیر", price: 30_000, glyph: mug("#f1e3c6"), scale: 0.75 },
];
