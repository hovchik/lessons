/** Import first: loads .env.local (ANTHROPIC_API_KEY, CLAUDE_MODEL…) the way Next does, before other modules read it. */
try {
  process.loadEnvFile(".env.local");
} catch {
  // No such file, or Node older than 20.12: the variables come from the shell.
}
