// منبع واحد اطلاعات کافه.
// مقادیر با verified:false هنوز از منبع رسمی تأیید نشده‌اند و پیش از انتشار باید با صاحب کافه چک شوند.
export const site = {
  name: "کافه بیکری انار",
  shortName: "انار",
  address: { text: "اصفهان، چهارباغ بالا، مجتمع آیینه‌شهر", verified: false },
  phone: { display: "۰۹۱۳ ۴۱۹ ۴۲۵۹", tel: "+989134194259", verified: false },
  hours: { text: "هر روز، از ۸:۳۰ تا ۲۳:۰۰", open: [8, 30], close: [23, 0], verified: false },
  instagram: { handle: "anar.cafebakery", url: "https://www.instagram.com/anar.cafebakery/?hl=fa" },
  neshan:
    "https://neshan.org/maps/places/7adfc1ced88f2dbd467d4f2eea69aae6#c32.637-51.673-15z-0p",
};

export const nav = [
  { href: "/", label: "خانه" },
  { href: "/#order", label: "سفارش" },
  { href: "/about", label: "قصه‌ی انار" },
  { href: "/#visit", label: "مسیر و تماس" },
];
