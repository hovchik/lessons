/** Shown when a finished quiz or exam did not reach the server, with a button to send it again. */
export function NotSaved({ text, retry, onRetry }: { text: string; retry: string; onRetry: () => void }) {
  return (
    <p role="alert" className="fx-in mt-1 flex flex-wrap items-center gap-x-2 text-sm font-bold text-destructive">
      {text}
      <button type="button" onClick={onRetry} className="inline-flex min-h-11 items-center underline">
        {retry}
      </button>
    </p>
  );
}
