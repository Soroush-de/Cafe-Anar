const GOLDEN_BUTTER = "#f6c84c";
const PEANUT_BUTTER = "#b9833f";
const HONEY = "#d9a441";
const HAM_PINK = "#e8949a";
const ROAST_BEEF = "#a5462c";
const CHICKEN = "#f3deb8";
const CHOCOLATE = "#4a2418";

export const meals = [
  { id: "tomato-omelette", category: "meals", name: "املت گوجه فرنگی", price: 348_000, description: "دو عدد تخم مرغ، سس مخصوص گوجه، دورچین کامل.", glyph: { type: "egg", style: "omelette", tomato: true } },
  { id: "italian-omelette", category: "meals", name: "املت ایتالیایی", price: 528_000, description: "تخم مرغ، گوجه فرنگی، بیکن مخلوط و پنیر پیتزا، دورچین کامل.", glyph: { type: "egg", style: "omelette", tomato: true, bacon: true, cheese: true } },
  { id: "fried-eggs", category: "meals", name: "نیمرو", price: 248_000, description: "دو عدد تخم مرغ، نان فرانسوی، دورچین کامل.", glyph: { type: "egg" } },
  { id: "eggs-with-sausage", category: "meals", name: "تخم مرغ با سوسیس", price: 508_000, description: "دو عدد تخم مرغ، سوسیس کوکتل ۸۰ درصد.", glyph: { type: "egg", sausage: true } },
  { id: "english-breakfast", category: "meals", name: "صبحانه انگلیسی", price: 818_000, description: "دو عدد تخم مرغ، لوبیا، سوسیس کوکتل ۸۰ درصد، دو ورق ژامبون، دو عدد نان تست، دورچین کامل.", glyph: { type: "platter" } },
  { id: "scramble-croissant", category: "meals", name: "اسکرامبل", price: 520_000, description: "کروسان، تخم مرغ، بیکن، پنیر گودا، کاهو فرانسوی.", glyph: { type: "croissant", lettuce: true } },
  { id: "protein-toast", category: "meals", name: "تست پروتئین", price: 338_000, description: "کره بادام زمینی، گردو، خرما، عسل، موز و نان تست پروتئینی.", glyph: { type: "toast", filling: PEANUT_BUTTER, nuts: true } },
  { id: "cheese-walnut-date-toast", category: "meals", name: "تست پنیر و گردو و خرما", price: 298_000, description: "دو عدد نان تست پروتئینی، گردو، خرما و پنیر.", glyph: { type: "toast", filling: GOLDEN_BUTTER, nuts: true } },
  { id: "peanut-butter-honey-toast", category: "meals", name: "تست کره بادام زمینی و عسل", price: 298_000, description: "دو عدد نان تست پروتئینی، کره بادام زمینی کرانچ، عسل.", glyph: { type: "toast", filling: HONEY } },
  { id: "ham-hot-chips", category: "meals", name: "هات چیپس ژامبون", price: 1_300_000, description: "هات چیپس با ژامبون ۸۰ درصد، ذرت، قارچ، فلفل دلمه‌ای، سس مخصوص، پنیر پیتزا.", glyph: { type: "fries", cheese: true, ham: true } },
  { id: "roast-beef-panini", category: "meals", name: "پنینی رست بیف", price: 818_000, glyph: { type: "sandwich", meat: ROAST_BEEF, grill: true } },
  { id: "roast-chicken-panini", category: "meals", name: "پنینی رست چیکن", price: 708_000, glyph: { type: "sandwich", meat: CHICKEN, grill: true } },
  { id: "ham-beef-panini", category: "meals", name: "پنینی ژامبون گوشت", price: 618_000, glyph: { type: "sandwich", meat: HAM_PINK, grill: true } },
  { id: "ham-club", category: "meals", name: "کلاب ژامبون", price: 590_000, glyph: { type: "sandwich", meat: HAM_PINK, pick: true } },
  { id: "roast-beef-club", category: "meals", name: "کلاب رست بیف", price: 790_000, glyph: { type: "sandwich", meat: ROAST_BEEF, pick: true } },
  { id: "roast-chicken-club", category: "meals", name: "کلاب رست چیکن", price: 690_000, glyph: { type: "sandwich", meat: CHICKEN, pick: true } },
  { id: "hazelnut-strawberry-croissant", category: "meals", name: "کروسان شکلات فندق توت فرنگی", price: 498_000, description: "کروسان، نوتلا، توت فرنگی، موز، میوه فصل.", glyph: { type: "croissant", drizzle: CHOCOLATE, fruit: true } },
];
