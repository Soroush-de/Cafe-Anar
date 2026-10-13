import { promises as fs } from "node:fs";
import path from "node:path";
import { createClient } from "redis";

const ACTIVE_STATUSES = new Set(["new", "preparing", "ready"]);

/* ---------- Redis (برای Vercel) ---------- */

const isRedisConfigured = Boolean(process.env.REDIS_URL);

// اتصال بین درخواست‌ها دوباره استفاده می‌شه تا تعداد اتصال‌ها زیاد نشه (پلن رایگان ۳۰ اتصال داره)
let redisClientPromise;

function getRedisClient() {
  if (!redisClientPromise) {
    const redisClient = createClient({ url: process.env.REDIS_URL });

    redisClient.on("error", (error) => console.error("Redis error:", error));

    redisClientPromise = redisClient.connect().then(() => redisClient);

    // اگه اتصال شکست خورد، دفعه‌ی بعد دوباره تلاش کنه
    redisClientPromise.catch(() => {
      redisClientPromise = null;
    });
  }

  return redisClientPromise;
}

const getOrderKey = (orderId) => `order:${orderId}`;
const getDailyCounterKey = (day) => `seq:${day}`;
const ALL_ORDERS_KEY = "orders:all"; // sorted set: امتیاز هر سفارش = زمان ساختش
const ACTIVE_ORDER_IDS_KEY = "orders:active"; // set از شناسه‌ی سفارش‌های فعال

const parseOrder = (json) => (json ? JSON.parse(json) : null);

const redisStore = {
  nextNumber: async (day) => {
    const redisClient = await getRedisClient();
    const counterKey = getDailyCounterKey(day);

    const orderNumber = await redisClient.incr(counterKey);

    // شمارنده‌ی هر روز بعد از ۴۸ ساعت خودش پاک می‌شه
    if (orderNumber === 1) {
      await redisClient.expire(counterKey, 60 * 60 * 48);
    }

    return orderNumber;
  },

  save: async (order) => {
    const redisClient = await getRedisClient();

    const transaction = redisClient
      .multi()
      .set(getOrderKey(order.id), JSON.stringify(order))
      .zAdd(ALL_ORDERS_KEY, { score: order.createdAt, value: order.id });

    if (ACTIVE_STATUSES.has(order.status)) {
      transaction.sAdd(ACTIVE_ORDER_IDS_KEY, order.id);
    } else {
      transaction.sRem(ACTIVE_ORDER_IDS_KEY, order.id);
    }

    await transaction.exec();
  },

  get: async (orderId) => {
    const redisClient = await getRedisClient();
    return parseOrder(await redisClient.get(getOrderKey(orderId)));
  },

  active: async () => {
    const redisClient = await getRedisClient();

    const activeOrderIds = await redisClient.sMembers(ACTIVE_ORDER_IDS_KEY);
    if (!activeOrderIds.length) return [];

    const rawOrders = await redisClient.mGet(activeOrderIds.map(getOrderKey));

    return rawOrders
      .map(parseOrder)
      .filter((order) => order && ACTIVE_STATUSES.has(order.status));
  },

  range: async (fromTime, toTime, limit) => {
    const redisClient = await getRedisClient();

    // جدیدترین‌ها اول
    const orderIds = await redisClient.zRange(
      ALL_ORDERS_KEY,
      toTime,
      fromTime,
      {
        BY: "SCORE",
        REV: true,
        LIMIT: { offset: 0, count: limit },
      },
    );
    if (!orderIds.length) return [];

    const rawOrders = await redisClient.mGet(orderIds.map(getOrderKey));

    return rawOrders.map(parseOrder).filter(Boolean);
  },
};

/* ---------- فایل JSON (فقط برای لوکال) ---------- */

const ORDERS_FILE_PATH = path.join(process.cwd(), "data", "orders.json");

// صف عملیات: نمی‌ذاره دو نوشتن هم‌زمان روی فایل اتفاق بیفته
let fileOperationsQueue = Promise.resolve();

const runExclusively = (operation) => {
  const result = fileOperationsQueue.then(operation);
  fileOperationsQueue = result.catch(() => {});
  return result;
};

async function readDatabase() {
  try {
    return JSON.parse(await fs.readFile(ORDERS_FILE_PATH, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return { seq: {}, orders: {} };
    throw error;
  }
}

async function writeDatabase(database) {
  await fs.mkdir(path.dirname(ORDERS_FILE_PATH), { recursive: true });

  // اول تو فایل موقت می‌نویسیم و بعد جایگزین می‌کنیم تا فایل اصلی نصفه نشه
  const tempFilePath = `${ORDERS_FILE_PATH}.${process.pid}.tmp`;

  await fs.writeFile(tempFilePath, JSON.stringify(database));
  await fs.rename(tempFilePath, ORDERS_FILE_PATH);
}

const fileStore = {
  nextNumber: (day) =>
    runExclusively(async () => {
      const database = await readDatabase();

      database.seq[day] = (database.seq[day] || 0) + 1;

      await writeDatabase(database);

      return database.seq[day];
    }),

  save: (order) =>
    runExclusively(async () => {
      const database = await readDatabase();

      database.orders[order.id] = order;

      await writeDatabase(database);
    }),

  get: async (orderId) => {
    const database = await readDatabase();
    return database.orders[orderId] || null;
  },

  active: async () => {
    const database = await readDatabase();

    return Object.values(database.orders).filter((order) =>
      ACTIVE_STATUSES.has(order.status),
    );
  },

  range: async (fromTime, toTime, limit) => {
    const database = await readDatabase();

    return Object.values(database.orders)
      .filter(
        (order) => order.createdAt >= fromTime && order.createdAt <= toTime,
      )
      .sort(
        (firstOrder, secondOrder) =>
          secondOrder.createdAt - firstOrder.createdAt,
      )
      .slice(0, limit);
  },
};

/* ---------- انتخاب خودکار ---------- */

function selectStore() {
  if (isRedisConfigured) return redisStore;

  if (process.env.VERCEL) {
    throw new Error("Redis تنظیم نشده: متغیر REDIS_URL را در Vercel بگذار.");
  }

  return fileStore;
}

export const store = {
  nextNumber: (day) => selectStore().nextNumber(day),
  save: (order) => selectStore().save(order),
  get: (orderId) => selectStore().get(orderId),
  active: () => selectStore().active(),
  range: (fromTime, toTime, limit = 2000) =>
    selectStore().range(fromTime, toTime, limit),
};
