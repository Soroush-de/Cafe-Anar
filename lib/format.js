const nf = new Intl.NumberFormat("fa-IR");
export const fa = (n) => nf.format(n);
export const toman = (n) => `${nf.format(n)} تومان`;
