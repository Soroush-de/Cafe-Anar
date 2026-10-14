import { cup, frenchPress } from "../glyphs.js";

const MOKA_BROWN = "#3e2415";

export const demiBar = [
  { id: "turkish-sheni", category: "demiBar", name: "قهوه ترک شنی", price: 268_000, description: "جوشیده در قهوه‌جوش، با فنجان کوچک و فوم غلیظ.", glyph: cup("#4a2a18", "crema"), scale: 0.8 },
  { id: "mokamaster-single", category: "demiBar", name: "موکا مستر تک کاپ", price: 420_000, description: "جدیدترین روش دم‌آوری قهوه، به صورت تخصصی.", glyph: frenchPress(MOKA_BROWN), scale: 0.9 },
  { id: "mokamaster-double", category: "demiBar", name: "موکا مستر دو کاپ", price: 440_000, description: "جدیدترین روش دم‌آوری قهوه، به صورت تخصصی.", glyph: frenchPress(MOKA_BROWN) },
];
