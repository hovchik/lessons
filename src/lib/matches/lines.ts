import type { Seat } from "./index";

/** Four in a row (a move is a column) and five in a row (a move is a cell). Cells are numbered row by row from the top left. */
export const LINES = { four: { cols: 7, rows: 6, need: 4 }, five: { cols: 13, rows: 13, need: 5 } } as const;
export type LineGame = keyof typeof LINES;

/** The cell a move fills, or −1 if it can't be played. */
function cellOf(game: LineGame, board: (Seat | null)[], move: number): number {
  const { cols, rows } = LINES[game];
  if (!Number.isInteger(move) || move < 0) return -1;
  if (game === "five") return move < cols * rows && board[move] === null ? move : -1;
  if (move >= cols) return -1;
  for (let r = rows - 1; r >= 0; r--) if (board[r * cols + move] === null) return r * cols + move;
  return -1;
}

export function lineBoard(game: LineGame, moves: readonly number[]) {
  const { cols, rows } = LINES[game];
  const board: (Seat | null)[] = Array(cols * rows).fill(null);
  let last = -1;
  moves.forEach((m, i) => {
    last = cellOf(game, board, m);
    board[last] = (i % 2) as Seat;
  });
  return { board, last };
}

export const canPlace = (game: LineGame, moves: readonly number[], move: number) => cellOf(game, lineBoard(game, moves).board, move) >= 0;

/** The winning cells through the last stone (five in a row or more also wins), or null. */
export function winLine(game: LineGame, moves: readonly number[]): number[] | null {
  const { cols, rows, need } = LINES[game];
  const { board, last } = lineBoard(game, moves);
  if (last < 0) return null;
  for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
    const line = [last];
    for (const s of [1, -1]) {
      let c = (last % cols) + s * dc, r = Math.floor(last / cols) + s * dr;
      while (c >= 0 && c < cols && r >= 0 && r < rows && board[r * cols + c] === board[last]) {
        line.push(r * cols + c);
        c += s * dc;
        r += s * dr;
      }
    }
    if (line.length >= need) return line;
  }
  return null;
}
