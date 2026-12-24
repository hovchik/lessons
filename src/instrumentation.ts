/** Runs once when a server worker starts. */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NEXT_PHASE !== "phase-production-build") {
    const { startBots } = await import("./server/bot");
    startBots();
  }
}
