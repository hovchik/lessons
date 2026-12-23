import assert from "node:assert/strict";
import { before, beforeEach, test } from "node:test";

// A browser-like localStorage and fetch for src/lib/outbox.ts.
const store = new Map<string, string>();
(globalThis as unknown as { localStorage: Storage }).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
} as Storage;
let online = false;
let status = 200;
let onSend: (() => void) | undefined;
const sent: unknown[] = [];
globalThis.fetch = (async (_url: string, init?: RequestInit) => {
  if (!online) throw new TypeError("Failed to fetch");
  if (init?.body) sent.push(JSON.parse(String(init.body)));
  onSend?.();
  return new Response("{}", { status });
}) as typeof fetch;

let outbox: typeof import("../src/lib/outbox");
before(async () => {
  outbox = await import("../src/lib/outbox");
});

beforeEach(() => {
  store.clear();
  sent.length = 0;
  status = 200;
});

test("offline saves wait in the browser and go out in order when the connection is back", async () => {
  online = false;
  assert.equal(await outbox.postOrQueue("/api/progress/quiz", { n: 1 }), "queued");
  assert.equal(await outbox.postOrQueue("/api/progress/complete", { n: 2 }), "queued");
  assert.equal(outbox.pendingCount(), 2);
  assert.equal(await outbox.flushOutbox(), 0, "still offline: nothing goes, nothing is lost");
  assert.equal(outbox.pendingCount(), 2);
  online = true;
  assert.equal(await outbox.flushOutbox(), 2);
  assert.deepEqual(sent, [{ n: 1 }, { n: 2 }]);
  assert.equal(outbox.pendingCount(), 0);
  const res = await outbox.postOrQueue("/api/progress/quiz", { n: 3 });
  assert.ok(res !== "queued" && res.ok, "online: sent straight away");
});

test("a busy or signed-out server keeps the queue; a refused entry does not block it", async () => {
  online = false;
  for (const n of [1, 2]) await outbox.postOrQueue("/api/progress/quiz", { n });
  online = true;
  for (status of [500, 429, 401]) {
    assert.equal(await outbox.flushOutbox(), 0);
    assert.equal(outbox.pendingCount(), 2, `kept on ${status}`);
  }
  status = 400;
  await outbox.flushOutbox();
  assert.equal(outbox.pendingCount(), 0, "sending it again would fail the same way");
});

test("an answer queued during a flush is not lost, and two flushes at once send it once", async () => {
  online = false;
  await outbox.postOrQueue("/api/progress/quiz", { n: 1 });
  online = true;
  let queued: Promise<unknown> | undefined;
  onSend = () => {
    onSend = undefined;
    online = false;
    queued = outbox.postOrQueue("/api/progress/quiz", { n: 2 });
    online = true;
  };
  await Promise.all([outbox.flushOutbox(), outbox.flushOutbox()]);
  await queued;
  await outbox.flushOutbox();
  assert.deepEqual(sent, [{ n: 1 }, { n: 2 }]);
});

test("a log-out that fails keeps the answers; one that works forgets them", async () => {
  const { logOut } = await import("../src/components/site/offline-support");
  online = false;
  await outbox.postOrQueue("/api/progress/quiz", { n: 1 });
  assert.equal(await logOut(), false);
  assert.equal(outbox.pendingCount(), 1);
  online = true;
  assert.equal(await logOut(), true);
  assert.deepEqual(sent[0], { n: 1 });
  assert.equal(outbox.pendingCount(), 0);
});
