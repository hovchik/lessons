import fs from "node:fs";

/** Deletes a test's folder. On Windows libsql keeps the database file locked until the process ends, so there it is left in the system temp folder. */
export function removeDir(dir: string) {
  try {
    fs.rmSync(dir, { recursive: true, force: true });
  } catch (e) {
    if (process.platform !== "win32" || !["EPERM", "EBUSY"].includes((e as NodeJS.ErrnoException).code ?? "")) throw e;
  }
}
