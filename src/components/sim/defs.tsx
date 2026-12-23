/**
 * Light and materials shared by every simulation picture, once per page (in the layouts).
 * The `lit-*` fills are laid over a flat colour, so one gradient shades any colour.
 */
export function SimDefs() {
  const stop = (offset: number, color: string, opacity: number) => <stop offset={offset} stopColor={color} stopOpacity={opacity} />;
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        {/* a ball lit from the upper left, with a little light bounced back from below */}
        <radialGradient id="lit-ball" cx="0.36" cy="0.3" r="0.78">
          {stop(0, "#fff", 0.85)}{stop(0.22, "#fff", 0.32)}{stop(0.5, "#fff", 0)}{stop(0.85, "#000", 0.32)}{stop(1, "#000", 0.2)}
        </radialGradient>
        {/* round rods: standing (shaded left to right) and lying (top to bottom) */}
        <linearGradient id="lit-rod" x1="0" x2="1" y1="0" y2="0">
          {stop(0, "#000", 0.3)}{stop(0.28, "#fff", 0.45)}{stop(0.55, "#fff", 0)}{stop(1, "#000", 0.36)}
        </linearGradient>
        <linearGradient id="lit-bar" x1="0" x2="0" y1="0" y2="1">
          {stop(0, "#000", 0.14)}{stop(0.26, "#fff", 0.45)}{stop(0.55, "#fff", 0)}{stop(1, "#000", 0.36)}
        </linearGradient>
        {/* a flat face with light from above */}
        <linearGradient id="lit-face" x1="0" x2="0.25" y1="0" y2="1">
          {stop(0, "#fff", 0.38)}{stop(0.4, "#fff", 0)}{stop(1, "#000", 0.22)}
        </linearGradient>
        <radialGradient id="lit-shadow">{stop(0, "#0f172a", 0.42)}{stop(0.55, "#0f172a", 0.2)}{stop(1, "#0f172a", 0)}</radialGradient>
        {/* whole materials */}
        <radialGradient id="mat-glow-warm">{stop(0, "#fff7d6", 0.95)}{stop(0.3, "#fbbf24", 0.55)}{stop(1, "#f97316", 0)}</radialGradient>
        <radialGradient id="mat-glow-cool">{stop(0, "#fff", 0.95)}{stop(0.3, "#7dd3fc", 0.5)}{stop(1, "#3b82f6", 0)}</radialGradient>
        <linearGradient id="mat-sky" x1="0" x2="0" y1="0" y2="1">{stop(0, "#9fd0f7", 1)}{stop(0.7, "#e3f3ff", 1)}{stop(1, "#fdf6e6", 1)}</linearGradient>
        <linearGradient id="mat-grass" x1="0" x2="0" y1="0" y2="1">{stop(0, "#8ccf6f", 1)}{stop(1, "#4f9a3f", 1)}</linearGradient>
        <linearGradient id="mat-water" x1="0" x2="0" y1="0" y2="1">{stop(0, "#7cc9f2", 0.75)}{stop(1, "#1f74b8", 0.85)}</linearGradient>
        <linearGradient id="mat-metal" x1="0" x2="0" y1="0" y2="1">{stop(0, "#f1f5f9", 1)}{stop(0.35, "#cbd5e1", 1)}{stop(0.55, "#94a3b8", 1)}{stop(1, "#64748b", 1)}</linearGradient>
        <linearGradient id="mat-wood" x1="0" x2="0" y1="0" y2="1">{stop(0, "#d9a566", 1)}{stop(0.5, "#b97f42", 1)}{stop(1, "#8a5a2b", 1)}</linearGradient>
        <linearGradient id="mat-glass" x1="0" x2="1" y1="0" y2="0">{stop(0, "#fff", 0.55)}{stop(0.14, "#dbeafe", 0.18)}{stop(0.8, "#dbeafe", 0.12)}{stop(1, "#94a3b8", 0.35)}</linearGradient>
      </defs>
    </svg>
  );
}
