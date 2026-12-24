// Counts recent events (hints sent, wrong passwords) so the limits can be enforced.
// On Cloudflare the counts live in the LIMITS key-value store, because a Worker keeps
// no memory between requests. Anywhere else they stay in memory, which is enough for
// one small server and resets on restart.

import { getCloudflareContext } from "@opennextjs/cloudflare";

type Store = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
};

const memory = new Map<string, number[]>();

function store(): Store | null {
  try {
    return (getCloudflareContext().env as { LIMITS?: Store }).LIMITS ?? null;
  } catch {
    return null;
  }
}

// Keys hold IP addresses and email addresses, so only their hash is stored.
async function hashed(key: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`limits:${key}`));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** How many events were recorded under `key` in the last `windowMs`. */
export async function countRecent(key: string, windowMs: number) {
  const id = await hashed(key);
  const now = Date.now();
  const kv = store();
  let log: number[] = [];
  if (kv) {
    try {
      log = JSON.parse((await kv.get(id)) ?? "[]");
    } catch {
      log = [];
    }
  } else {
    log = memory.get(id) ?? [];
  }
  return log.filter((t) => now - t < windowMs).length;
}

/** Records one event under `key`, kept for `windowMs`. */
export async function record(key: string, windowMs: number) {
  const id = await hashed(key);
  const now = Date.now();
  const kv = store();
  if (kv) {
    let log: number[] = [];
    try {
      log = JSON.parse((await kv.get(id)) ?? "[]");
    } catch {
      log = [];
    }
    log = [...log.filter((t) => now - t < windowMs), now].slice(-200);
    await kv.put(id, JSON.stringify(log), { expirationTtl: Math.max(60, Math.ceil(windowMs / 1000)) });
  } else {
    memory.set(id, [...(memory.get(id) ?? []).filter((t) => now - t < windowMs), now]);
  }
}

export async function clear(key: string) {
  const id = await hashed(key);
  const kv = store();
  if (kv) await kv.delete(id);
  else memory.delete(id);
}
