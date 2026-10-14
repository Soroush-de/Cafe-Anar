// سازنده‌های شکل (glyph) برای آیتم‌های منو.
// خودِ شکل‌ها در components/Glyph.jsx کشیده می‌شوند؛ اینجا فقط داده‌ی آن‌ها ساخته می‌شود.

export const cup = (liquid, art = "none", options = {}) => ({ type: "cup", liquid, art, ...options });

export const mug = (liquid, art = "none") => cup(liquid, art, { mug: true });

export const glass = (liquid, options = {}) => ({ type: "glass", liquid, ...options });

export const teaGlass = (color) => ({ type: "tea", color });

export const frenchPress = (color) => ({ type: "teapot", color });
