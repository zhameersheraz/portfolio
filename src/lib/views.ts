/**
 * The view counter.
 *
 * Storage is Cloudflare KV when the Worker is running, and a file on disk when
 * it is not. The file is what `next dev` uses locally and what the old Vercel
 * deployment fell back to. Neither a Vercel function's nor a Worker's
 * filesystem survives a redeploy, so the file was never more than a best
 * effort. KV persists.
 *
 * The binding is read straight off the OpenNext context symbol rather than
 * through getCloudflareContext, because importing the adapter here would pull
 * esbuild and a native module into the Vercel install for one property. The
 * symbol is a documented global that OpenNext sets on the worker entry, and
 * reading it costs nothing.
 *
 * The interface did not change, so nothing else in the app had to move.
 */

import { promises as fs } from "node:fs";
import path from "node:path";

const STORAGE_DIR = path.join(process.cwd(), ".storage");
const VIEWS_FILE = path.join(STORAGE_DIR, "views.json");

type ViewsData = Record<string, number>;

/** The subset of the Workers KV API this file uses. */
type KvNamespace = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
  list(prefix?: string): Promise<{ keys: { name: string }[] }>;
};

const PREFIX = "view:";

/**
 * OpenNext stores the worker's bindings on this global. The key is a symbol
 * rather than a string so it cannot collide with anything else on the global
 * scope.
 */
const CLOUDFLARE_CONTEXT = Symbol.for("__cloudflare-context__");

function kv(): KvNamespace | undefined {
  const ctx = (globalThis as Record<symbol, { env?: Record<string, unknown> } | undefined>)[
    CLOUDFLARE_CONTEXT
  ];
  const binding = ctx?.env?.VIEWS as KvNamespace | undefined;
  return binding && typeof binding.get === "function" ? binding : undefined;
}

// --- file fallback, used by `next dev` and by any host without a binding ---

async function ensureStorage() {
  try {
    await fs.mkdir(STORAGE_DIR, { recursive: true });
    try {
      await fs.access(VIEWS_FILE);
    } catch {
      await fs.writeFile(VIEWS_FILE, JSON.stringify({}), "utf8");
    }
  } catch (err) {
    // Not every host has a writable filesystem. Fail quietly, the KV path
    // takes over when there is one.
    console.warn("[views] storage init failed:", err);
  }
}

async function readViews(): Promise<ViewsData | null> {
  await ensureStorage();
  try {
    const raw = await fs.readFile(VIEWS_FILE, "utf8");
    return JSON.parse(raw) as ViewsData;
  } catch {
    return null;
  }
}

async function writeViews(data: ViewsData) {
  await ensureStorage();
  try {
    await fs.writeFile(VIEWS_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.warn("[views] write failed:", err);
  }
}

/** In-memory fallback when neither KV nor a writable filesystem is available. */
const memoryStore = new Map<string, number>();

export async function incrementView(key: string): Promise<number> {
  const store = kv();
  if (store) {
    const current = Number((await store.get(`${PREFIX}${key}`)) ?? 0) || 0;
    const next = current + 1;
    await store.put(`${PREFIX}${key}`, String(next));
    return next;
  }

  const data = await readViews().catch(() => null);
  if (data) {
    data[key] = (data[key] ?? 0) + 1;
    await writeViews(data);
    return data[key];
  }

  const next = (memoryStore.get(key) ?? 0) + 1;
  memoryStore.set(key, next);
  return next;
}

export async function getViews(key: string): Promise<number> {
  const store = kv();
  if (store) {
    const current = Number((await store.get(`${PREFIX}${key}`)) ?? 0) || 0;
    return current;
  }

  const data = await readViews().catch(() => null);
  if (data) return data[key] ?? 0;
  return memoryStore.get(key) ?? 0;
}

export async function getAllViews(): Promise<ViewsData> {
  const store = kv();
  if (store) {
    const out: ViewsData = {};
    const listed = await store.list(PREFIX);
    for (const k of listed.keys) {
      const slug = k.name.slice(PREFIX.length);
      out[slug] = Number((await store.get(k.name)) ?? 0) || 0;
    }
    return out;
  }

  return (await readViews()) ?? Object.fromEntries(memoryStore.entries());
}
