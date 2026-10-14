// موجودی آیتم‌ها: مقدار پنل کارمندان (در store) روی فیلد soldOut منو ارجحیت دارد.
import { items } from "./menu/index.js";
import { store } from "./store.js";

export async function getSoldOutIds() {
  const overrides = await store.soldOutOverrides();

  return items.filter((item) => overrides[item.id] ?? item.soldOut).map((item) => item.id);
}
