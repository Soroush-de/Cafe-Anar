import { promises as fs } from "node:fs";
import path from "node:path";

const ACTIVE = new Set(["new", "preparing", "ready"]);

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
};

export const store = {
  nextNumber: (day) => fileStore.nextNumber(day),
  save: (order) => fileStore.save(order),
  get: (id) => fileStore.get(id),
  active: () => fileStore.active(),
  range: (from, to, limit = 2000) => fileStore.range(from, to, limit),
};
