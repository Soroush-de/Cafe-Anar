// منوی کافه انار.
//
// هر آیتم این فیلدها را دارد:
//   id          شناسه‌ی یکتا (انگلیسی)
//   category    شناسه‌ی دسته (categories.js)
//   name        نام نمایشی
//   price       قیمت به تومان
//   description توضیح کوتاه (اختیاری)
//   glyph       شکل روی میز (components/Glyph.jsx)
//   scale       اندازه‌ی شکل نسبت به معمول (اختیاری)
//   signature   «امضای انار» (اختیاری)
//   pairWith    شناسه‌ی آیتمی که کنارش پیشنهاد می‌شود (اختیاری)
//   soldOut     true یعنی تمام شده؛ پیش‌فرض false. کارمندان از پنل (/staff) هم می‌توانند عوضش کنند
//               و مقدار پنل روی همین فیلد ارجحیت دارد.

import { categories } from "./categories.js";
import { meals } from "./items/meals.js";
import { coffee } from "./items/coffee.js";
import { hot } from "./items/hot.js";
import { cold } from "./items/cold.js";
import { demiBar } from "./items/demi-bar.js";
import { herbalTea } from "./items/herbal-tea.js";
import { mocktail } from "./items/mocktail.js";
import { milkshake } from "./items/milkshake.js";
import { iceCream } from "./items/ice-cream.js";
import { bakery } from "./items/bakery.js";
import { cookie } from "./items/cookie.js";
import { cheesecake } from "./items/cheesecake.js";
import { dessert } from "./items/dessert.js";
import { extras } from "./items/extras.js";

export { categories };

const menuItems = [
  ...meals, ...coffee, ...hot, ...cold, ...demiBar, ...herbalTea, ...mocktail,
  ...milkshake, ...iceCream, ...bakery, ...cookie, ...cheesecake, ...dessert, ...extras,
];

export const items = menuItems.map((item) => ({ soldOut: false, ...item }));

export const byId = Object.fromEntries(items.map((item) => [item.id, item]));

// جای آیتم‌ها روی میز (مختصات داخل SVG به ابعاد ۶۴۰×۵۲۰). هر صفحه‌ی میز به اندازه‌ی یک چیدمان جا دارد.
export const tableLayouts = [
  [{ x: 170, y: 150, r: -8 }, { x: 330, y: 118, r: 10 }, { x: 480, y: 165, r: -4 }, { x: 190, y: 345, r: 6 }, { x: 345, y: 372, r: -12 }, { x: 505, y: 368, r: 8 }],
  [{ x: 150, y: 175, r: 6 }, { x: 300, y: 135, r: -10 }, { x: 455, y: 130, r: 4 }, { x: 222, y: 352, r: -6 }, { x: 375, y: 375, r: 12 }, { x: 525, y: 318, r: -8 }],
];

export const ITEMS_PER_TABLE_PAGE = tableLayouts[0].length;
