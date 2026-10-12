// منوی انار.
// ⚠️ همه‌ی نام‌ها، توضیح‌ها و قیمت‌ها نمونه‌ی اولیه‌اند (تومان) و باید با منوی واقعی کافه عوض شوند.
// برای هر آیتم: g = شکلِ روی میز (components/Glyph.jsx)، s = اندازه، sig = «امضای انار»، pair = پیشنهاد کنارش.

export const categories = [
  { id: "coffee", label: "قهوه", note: "از اسپرسوی کوتاه تا موکای شیرین" },
  { id: "hot", label: "نوشیدنی گرم", note: "چای، شکلات داغ و دمنوش" },
  { id: "cold", label: "نوشیدنی سرد", note: "یخ، میوه و البته انار" },
  { id: "sweet", label: "شیرینی و کیک", note: "از بیکری، کنار فنجانت" },
  { id: "snack", label: "هات‌چیپس و خوراکی", note: "برای وقتی که گرسنه‌ای" },
];

export const items = [
  // قهوه
  { id: "espresso", cat: "coffee", name: "اسپرسو", price: 95000, desc: "یک شات غلیظ و کوتاه با کِرِمای طلایی.", g: { t: "cup", liquid: "#3b2112", art: "crema" }, s: 0.85, pair: "cookie" },
  { id: "americano", cat: "coffee", name: "آمریکانو", price: 105000, desc: "اسپرسو و آب داغ؛ سبک و بلند برای نشستن.", g: { t: "cup", liquid: "#3e2415", art: "none", mug: true }, pair: "croissant" },
  { id: "cappuccino", cat: "coffee", name: "کاپوچینو", price: 135000, desc: "اسپرسو، شیر داغ و فومی نرم با کمی پودر کاکائو.", g: { t: "cup", liquid: "#6b4226", art: "foam" }, pair: "croissant" },
  { id: "latte", cat: "coffee", name: "لاته", price: 140000, desc: "شیر بخارداده با یک شات اسپرسو و طرحی روی فنجان.", g: { t: "cup", liquid: "#a87848", art: "heart" }, pair: "cheesecake" },
  { id: "mocha", cat: "coffee", name: "موکا", price: 155000, desc: "قهوه و شکلات با خامه‌ی روی لیوان.", g: { t: "cup", liquid: "#4a2a1c", art: "cream", mug: true }, pair: "brownie" },
  { id: "turkish", cat: "coffee", name: "قهوه ترک", price: 110000, desc: "جوشیده در قهوه‌جوش، با فنجان کوچک و فوم غلیظ.", g: { t: "cup", liquid: "#4a2a18", art: "crema" }, s: 0.78, pair: "cookie" },

  // نوشیدنی گرم
  { id: "tea", cat: "hot", name: "چای", price: 60000, desc: "چای دم‌کشیده در استکان، با قند.", g: { t: "tea", color: "#9a3412" }, pair: "cookie" },
  { id: "hotchoc", cat: "hot", name: "هات‌چاکلت", price: 150000, desc: "شکلات داغ و غلیظ با خامه و مارشمالو.", g: { t: "cup", liquid: "#5a2f1f", art: "cream", mug: true }, pair: "brownie" },
  { id: "masala", cat: "hot", name: "چای ماسالا", price: 120000, desc: "چای و شیر با ادویه‌های گرم.", g: { t: "cup", liquid: "#b8864b", art: "none", mug: true } },
  { id: "damnoosh", cat: "hot", name: "دمنوش گل‌گاوزبان", price: 105000, desc: "دمنوش گیاهی، آرام و خوش‌رنگ.", g: { t: "tea", color: "#c0562b" } },
  { id: "honeymilk", cat: "hot", name: "شیر عسل", price: 90000, desc: "شیر داغ با عسل؛ برای شب‌های سرد.", g: { t: "cup", liquid: "#e8d2a8", art: "none", mug: true } },
  { id: "sahlab", cat: "hot", name: "سحلب", price: 125000, desc: "نوشیدنی گرم و غلیظ با دارچین.", g: { t: "cup", liquid: "#efe0c4", art: "dust", mug: true } },

  // نوشیدنی سرد
  { id: "icedlatte", cat: "cold", name: "آیس‌لاته", price: 155000, desc: "اسپرسو، شیر سرد و یخ.", g: { t: "glass", liquid: "#c9a27a", ice: true, straw: "#b3122b" } },
  { id: "icedamericano", cat: "cold", name: "آیس‌آمریکانو", price: 120000, desc: "قهوه‌ی سرد و تازه روی یخ.", g: { t: "glass", liquid: "#3e2415", ice: true, straw: "#fbf5ea" } },
  { id: "lemonade", cat: "cold", name: "لیموناد", price: 115000, desc: "لیمو، یخ و کمی شیرینی.", g: { t: "glass", liquid: "#f2dc72", ice: true, garnish: "lemon", straw: "#7a9a55" } },
  { id: "mojito", cat: "cold", name: "موهیتو", price: 130000, desc: "نعنا، لیمو و گاز؛ خنک و شاداب.", g: { t: "glass", liquid: "#cfe6b0", ice: true, garnish: "mint", straw: "#fbf5ea" } },
  { id: "anarsmoothie", cat: "cold", name: "اسموتی انار", price: 160000, desc: "دانه‌های انار، یخ و کمی عسل.", g: { t: "glass", liquid: "#a3122b", garnish: "seeds", straw: "#fbf5ea" }, sig: true, pair: "anarcake" },
  { id: "icechoc", cat: "cold", name: "آیس‌چاکلت", price: 165000, desc: "شکلات سرد با خامه روی یخ.", g: { t: "glass", liquid: "#5a2f1f", ice: true, garnish: "cream", straw: "#b3122b" } },

  // شیرینی و کیک
  { id: "croissant", cat: "sweet", name: "کروسان", price: 110000, desc: "لایه‌لایه و کره‌ای، بهترین همراهِ قهوه.", g: { t: "croissant" }, pair: "latte" },
  { id: "cheesecake", cat: "sweet", name: "چیزکیک", price: 175000, desc: "خامه‌ای و سرد، با سس توت.", g: { t: "cheesecake" }, pair: "latte" },
  { id: "anarcake", cat: "sweet", name: "کیک انار و گردو", price: 190000, desc: "کیکِ خانه‌ی ما، با دانه‌های انار.", g: { t: "anarcake" }, sig: true, pair: "tea" },
  { id: "brownie", cat: "sweet", name: "براونی", price: 140000, desc: "شکلاتی و غلیظ، با تکه‌های گردو.", g: { t: "brownie" }, pair: "mocha" },
  { id: "cookie", cat: "sweet", name: "کوکی شکلاتی", price: 90000, desc: "نرم از وسط و ترد از کنار.", g: { t: "cookie" }, pair: "tea" },

  // هات‌چیپس و خوراکی
  { id: "fries", cat: "snack", name: "هات‌چیپس", price: 145000, desc: "سیب‌زمینی سرخ‌کرده‌ی داغ و ترد.", g: { t: "fries" } },
  { id: "cheesefries", cat: "snack", name: "هات‌چیپس پنیری", price: 185000, desc: "همان چیپس داغ، با سس پنیر.", g: { t: "fries", cheese: true } },
  { id: "toast", cat: "snack", name: "تست پنیر", price: 165000, desc: "نان برشته با پنیر ذوب‌شده.", g: { t: "toast" } },
  { id: "sandwich", cat: "snack", name: "ساندویچ مرغ", price: 230000, desc: "مرغ، کاهو و سس در نان تازه.", g: { t: "sandwich" } },
];

// جای آیتم‌ها روی میز (مختصات داخل SVG به ابعاد ۶۴۰×۵۲۰)
export const slots = [
  [{ x: 170, y: 150, r: -8 }, { x: 330, y: 118, r: 10 }, { x: 480, y: 170, r: -4 }, { x: 190, y: 350, r: 6 }, { x: 345, y: 390, r: -12 }, { x: 495, y: 340, r: 8 }],
  [{ x: 150, y: 175, r: 6 }, { x: 300, y: 135, r: -10 }, { x: 455, y: 130, r: 4 }, { x: 230, y: 355, r: -6 }, { x: 385, y: 370, r: 12 }, { x: 520, y: 300, r: -8 }],
];

export const byId = Object.fromEntries(items.map((i) => [i.id, i]));
