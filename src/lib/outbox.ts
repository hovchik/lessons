/**
 * Answers sent while offline wait here (in this browser) and go out when the
 * connection is back: on the "online" event and on the next page load. Only
 * for saves whose reply the page can do without (a finished quiz, a lesson
 * marked done); answers that need the server's verdict are not queued.
 */
const KEY = "lessons-outbox";
type Entry = { url: string; body: unknown; at: number };
const WEEK = 7 * 24 * 60 * 60 * 1000;

function read(): Entry[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? "[]") as Entry[];
    return Array.isArray(list) ? list.filter((e) => Date.now() - e.at < WEEK) : [];
  } catch {
    return [];
  }
}
function write(list: Entry[]) {
  try {
    if (list.length) localStorage.setItem(KEY, JSON.stringify(list.slice(-50)));
    else localStorage.removeItem(KEY);
  } catch {
    // Private mode or full storage: the answer is lost, as it was before.
  }
}

const post = (url: string, body: unknown) => fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

/**
 * Posts now, or keeps it for later when the network is down. Returns the response,
 * or "queued". A server error is not queued: sending it again would fail the same way.
 */
export async function postOrQueue(url: string, body: unknown): Promise<Response | "queued"> {
  try {
    return await post(url, body);
  } catch {
    write([...read(), { url, body, at: Date.now() }]);
    return "queued";
  }
}

export const pendingCount = () => read().length;

/** Forgets what is waiting: it belongs to an account that is no longer signed in here. */
export function dropOutbox() {
  write([]);
}

/** Replies that say "not now": the entry waits for the next flush. Any other error would come back the same, so it is dropped. */
const notNow = (status: number) => status === 401 || status === 408 || status === 429 || status >= 500;

async function sendAll(): Promise<number> {
  let sent = 0;
  for (let first = read()[0]; first; first = read()[0]) {
    try {
      if (notNow((await post(first.url, first.body)).status)) break;
    } catch {
      break;
    }
    sent++;
    // Read again: another answer may have joined the queue while this one was on its way.
    const key = JSON.stringify(first);
    write(read().filter((e) => JSON.stringify(e) !== key));
  }
  return sent;
}

let running: Promise<number> | null = null;
/** Sends what is waiting, oldest first; stops when the server can't take it now. One flush at a time, over all tabs. Returns how many went. */
export function flushOutbox(): Promise<number> {
  // shortcut: without Web Locks (plain http on a local network) two tabs may both send; serve over https to avoid it
  running ??= Promise.resolve(globalThis.navigator?.locks ? navigator.locks.request(KEY, sendAll) : sendAll()).finally(() => {
    running = null;
  });
  return running;
}
