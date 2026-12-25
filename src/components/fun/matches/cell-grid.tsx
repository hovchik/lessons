"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A board of square cells for touch, mouse and keyboard: one tab stop, arrow keys to walk, Enter or
 * Space to pick. `cells` are the cell ids in the order they are drawn, row by row.
 */
export function CellGrid({ cols, cells, label, name, onPick, selected, cellClass, className, children }: {
  cols: number;
  cells: readonly number[];
  label: string;
  /** What a screen reader says for the cell. */
  name: (id: number) => string;
  /** Absent while the board is only to look at. */
  onPick?: (id: number) => void;
  selected?: number | null;
  cellClass: (id: number) => string;
  className?: string;
  children: (id: number) => ReactNode;
}) {
  const [at, setAt] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const move = (e: React.KeyboardEvent, i: number) => {
    const c = i % cols;
    const to = { ArrowRight: c < cols - 1 ? i + 1 : i, ArrowLeft: c ? i - 1 : i, ArrowDown: i + cols, ArrowUp: i - cols, Home: i - c, End: i - c + cols - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    if (to >= 0 && to < cells.length) grid.current!.querySelectorAll("button")[to].focus();
  };
  return (
    <div ref={grid} role="grid" aria-label={label} aria-readonly={!onPick} className={cn("grid w-full touch-manipulation select-none", className)} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {Array.from({ length: cells.length / cols }, (_, r) => (
        <div key={r} role="row" className="contents">
          {cells.slice(r * cols, (r + 1) * cols).map((id, c) => {
            const i = r * cols + c;
            return (
              <button
                key={id}
                data-cell={id}
                type="button"
                role="gridcell"
                aria-label={name(id)}
                aria-selected={selected === undefined ? undefined : selected === id}
                tabIndex={i === at ? 0 : -1}
                onFocus={() => setAt(i)}
                onKeyDown={(e) => move(e, i)}
                onClick={() => onPick?.(id)}
                className={cn("relative grid aspect-square place-items-center focus-visible:z-10 focus-visible:-outline-offset-2", !onPick && "cursor-default", cellClass(id))}
              >
                {children(id)}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
