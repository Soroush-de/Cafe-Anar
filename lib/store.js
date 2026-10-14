import { promises as fs } from "node:fs";
import path from "node:path";

const ACTIVE = new Set(["new", "preparing", "ready"]);

// فقط برای توسعه‌ی لوکال؛ روی Vercel از Redis استفاده می‌شود.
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

  save: (order) =>
    lock(async () => {
      const db = await readDb();

      db.orders[order.id] = order;

      await writeDb(db);
    }),

  get: async (id) => {
    const db = await readDb();
    return db.orders[id] || null;
  },

  active: async () => {
    const db = await readDb();

    return Object.values(db.orders).filter((order) => ACTIVE.has(order.status));
  },

  range: async (from, to, limit) => {
    const db = await readDb();

    return Object.values(db.orders)
      .filter((order) => order.createdAt >= from && order.createdAt <= to)
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, limit);
  },

  soldOutOverrides: async () => (await readDb()).soldOut || {},

  setSoldOut: (itemId, soldOut) =>
    lock(async () => {
      const db = await readDb();

      db.soldOut = { ...db.soldOut, [itemId]: soldOut };

      await writeDb(db);
    }),
};

// ---------- Redis ----------
// دو راه اتصال پشتیبانی می‌شود:
//  ۱) REDIS_URL           — Redis معمولی (مثلاً Redis Cloud از Vercel › Storage). نیاز به بسته‌ی `redis`.
//  ۲) KV_REST_API_URL + KV_REST_API_TOKEN (یا UPSTASH_REDIS_REST_*) — Upstash REST.
const REST_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REST_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const TCP_URL = process.env.REDIS_URL;

async function restCmd(...args) {
  const res = await fetch(REST_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${REST_TOKEN}` },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok || data.error) throw new Error(data.error || `redis ${res.status}`);
  return data.result;
}

// نتیجه‌ی HGETALL در REST آپستش آرایه‌ی تخت [کلید، مقدار، ...] است
const pairsToObject = (flat = []) =>
  Object.fromEntries(Array.from({ length: flat.length / 2 }, (_, i) => [flat[2 * i], flat[2 * i + 1]]));

const restDriver = {
  incr: (key) => restCmd("INCR", key),
  hset: (key, field, value) => restCmd("HSET", key, field, value),
  hget: (key, field) => restCmd("HGET", key, field),
  hvals: async (key) => (await restCmd("HVALS", key)) || [],
  hgetall: async (key) => pairsToObject(await restCmd("HGETALL", key)),
};

// اتصال TCP یک‌بار ساخته و بین درخواست‌ها (و hot reload) نگه داشته می‌شود.
function tcpClient() {
  if (!globalThis.__anarRedis) {
    globalThis.__anarRedis = (async () => {
      const { createClient } = await import("redis");
      const client = createClient({ url: TCP_URL, socket: { connectTimeout: 5000 } });
      client.on("error", (e) => console.error("[redis]", e.message));
      await client.connect();
      return client;
    })().catch((e) => {
      globalThis.__anarRedis = null; // درخواست بعدی دوباره تلاش کند
      throw e;
    });
  }
  return globalThis.__anarRedis;
}

const tcpDriver = {
  incr: async (key) => (await tcpClient()).incr(key),
  hset: async (key, field, value) => (await tcpClient()).hSet(key, field, value),
  hget: async (key, field) => (await tcpClient()).hGet(key, field),
  hvals: async (key) => (await tcpClient()).hVals(key),
  hgetall: async (key) => (await tcpClient()).hGetAll(key),
};

const driver = REST_URL && REST_TOKEN ? restDriver : TCP_URL ? tcpDriver : null;

const allOrders = async () => (await driver.hvals("anar:orders")).map((s) => JSON.parse(s));

const redisStore = {
  nextNumber: (day) => driver.incr(`anar:seq:${day}`),
  save: (order) => driver.hset("anar:orders", order.id, JSON.stringify(order)),
  get: async (id) => {
    const v = await driver.hget("anar:orders", id);
    return v ? JSON.parse(v) : null;
  },
  active: async () => (await allOrders()).filter((o) => ACTIVE.has(o.status)),
  range: async (from, to, limit) =>
    (await allOrders())
      .filter((o) => o.createdAt >= from && o.createdAt <= to)
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, limit),

  soldOutOverrides: async () => {
    const stored = await driver.hgetall("anar:sold-out");

    return Object.fromEntries(Object.entries(stored || {}).map(([itemId, flag]) => [itemId, flag === "1"]));
  },

  setSoldOut: (itemId, soldOut) => driver.hset("anar:sold-out", itemId, soldOut ? "1" : "0"),
};

// روی Vercel فایل‌سیستم دائمی نیست و هر درخواست ممکن است روی نمونه‌ی دیگری اجرا شود؛
// پس بدون Redis سفارش بی‌صدا گم می‌شد. به‌جایش صریح خطا می‌دهیم (مشتری راه «ارسال دستی» را دارد).
const noRedisOnVercel = () => {
  throw new Error("Redis تنظیم نشده: روی Vercel متغیر REDIS_URL (یا KV_REST_API_URL و KV_REST_API_TOKEN) لازم است.");
};
const brokenStore = Object.fromEntries(Object.keys(redisStore).map((name) => [name, noRedisOnVercel]));

const impl = driver ? redisStore : process.env.VERCEL ? brokenStore : fileStore;

export const store = {
  nextNumber: (day) => impl.nextNumber(day),
  save: (order) => impl.save(order),
  get: (id) => impl.get(id),
  active: () => impl.active(),
  range: (from, to, limit = 2000) => impl.range(from, to, limit),
  soldOutOverrides: () => impl.soldOutOverrides(),
  setSoldOut: (itemId, soldOut) => impl.setSoldOut(itemId, soldOut),
};
