/** One admin request. Never throws: a dropped connection comes back as an error to show, so the form stays usable. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function send(url: string, method: "POST" | "PUT" | "PATCH" | "DELETE", body?: unknown): Promise<{ ok: boolean; data: any }> {
  try {
    const res = await fetch(url, { method, headers: body ? { "content-type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
    return { ok: res.ok, data: await res.json().catch(() => ({})) };
  } catch {
    return { ok: false, data: { error: "No answer from the server. Check the connection and try again" } };
  }
}
