// ذخیره‌سازی سفارش‌ها.
// - اگر UPSTASH_REDIS_REST_URL/TOKEN (یا KV_REST_API_URL/TOKEN) تنظیم باشد از Redis استفاده می‌شود (لازم برای Vercel).
// - در غیر این صورت فایل data/orders.json (برای اجرای محلی یا سرور خودت).
// روی Vercel فایل‌سیستم دائمی نیست؛ بدون Redis ذخیره‌سازی عمداً خطا می‌دهد تا سفارشی بی‌صدا گم نشود.
import { promises as fs } from "node:fs";
import path from "node:path";

const R_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const R_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const useRedis = Boolean(R_URL && R_TOKEN);
const onVercel = Boolean(process.env.VERCEL);

export class StoreNotConfigured extends Error {}

/* ---------------- Redis (REST، بدون وابستگی) ---------------- */

const K = { orders: "anar:orders", idx: "anar:idx", active: "anar:active", seq: (d) => `anar:seq:${d}` };
const ACTIVE = new Set(["new", "preparing", "ready"]);

async function pipeline(cmds) {
  const res = await fetch(`${R_URL.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${R_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  const out = await res.json();
  const bad = out.find((r) => r.error);
  if (bad) throw new Error(bad.error);
  return out.map((r) => r.result);
}

async function redisByIds(ids) {
  const out = [];
  for (let i = 0; i < ids.length; i += 200) {
    const [rows] = await pipeline([["HMGET", K.orders, ...ids.slice(i, i + 200)]]);
    for (const r of rows || []) if (r) out.push(JSON.parse(r));
  }
  return out;
}

const redisStore = {
  async nextNumber(day) {
    const [n] = await pipeline([["INCR", K.seq(day)], ["EXPIRE", K.seq(day), 172800]]);
    return Number(n);
  },
  async save(o) {
    await pipeline([
      ["HSET", K.orders, o.id, JSON.stringify(o)],
      ["ZADD", K.idx, o.createdAt, o.id],
      [ACTIVE.has(o.status) ? "SADD" : "SREM", K.active, o.id],
    ]);
  },
  async get(id) {
    const [r] = await pipeline([["HGET", K.orders, id]]);
    return r ? JSON.parse(r) : null;
  },
  async active() {
    const [ids] = await pipeline([["SMEMBERS", K.active]]);
    return redisByIds(ids || []);
  },
  async range(from, to, limit) {
    const [ids] = await pipeline([["ZREVRANGEBYSCORE", K.idx, to, from, "LIMIT", 0, limit]]);
    return redisByIds(ids || []);
  },
};

/* ---------------- فایل JSON ---------------- */

const FILE = path.join(process.cwd(), "data", "orders.json");
let chain = Promise.resolve();
const lock = (fn) => {
  const run = chain.then(fn);
  chain = run.catch(() => {});
  return run;
};

async function readDb() {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch (e) {
    if (e.code === "ENOENT") return { seq: {}, orders: {} };
    throw e;
  }
}
async function writeDb(db) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db));
  await fs.rename(tmp, FILE);
}

const fileStore = {
  nextNumber: (day) =>
    lock(async () => {
      const db = await readDb();
      db.seq[day] = (db.seq[day] || 0) + 1;
      await writeDb(db);
      return db.seq[day];
    }),
  save: (o) =>
    lock(async () => {
      const db = await readDb();
      db.orders[o.id] = o;
      await writeDb(db);
    }),
  get: async (id) => (await readDb()).orders[id] || null,
  active: async () => Object.values((await readDb()).orders).filter((o) => ACTIVE.has(o.status)),
  range: async (from, to, limit) =>
    Object.values((await readDb()).orders)
      .filter((o) => o.createdAt >= from && o.createdAt <= to)
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, limit),
};

/* ---------------- رابط عمومی ---------------- */

function pick() {
  if (useRedis) return redisStore;
  if (onVercel) throw new StoreNotConfigured("Redis تنظیم نشده است");
  return fileStore;
}

export const store = {
  nextNumber: async (d) => pick().nextNumber(d),
  save: async (o) => pick().save(o),
  get: async (id) => pick().get(id),
  active: async () => pick().active(),
  range: async (f, t, l = 2000) => pick().range(f, t, l),
};
