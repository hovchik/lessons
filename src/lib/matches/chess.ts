import { epAfter, file, hasMove, inCheck, isLight, legalMoves, other, parseFen, parseMove, play, rank, sqName, START, type Board, type Color, type Kind } from "@/components/sim/chess-core";

/**
 * A whole chess game worked out from its list of moves ("e2e4", "e7e8n"). The rules engine only
 * looks at the squares, so what depends on the past (castling rights, en passant, repeated
 * positions, the fifty moves) is tracked here.
 */
export type Position = { board: Board; turn: Color; ep: number; /** Kings and rooks that never moved, as in a FEN: "KQkq". */ castle: string; /** Half moves since a capture or a pawn move. */ quiet: number; /** How often each position has been on the board. */ seen: Map<string, number> };
export type ChessEnd = "mate" | "stalemate" | "material" | "repetition" | "fifty";

const HOMES: Record<number, string> = { 0: "Q", 4: "KQ", 7: "K", 56: "q", 60: "kq", 63: "k" };

const keyOf = (p: Position) => {
  // An en passant square only makes a position different if the pawn can really be taken.
  const ep = p.ep >= 0 && p.board.some((x, i) => x?.t === "p" && x.c === p.turn && legalMoves(p.board, i, p.ep).includes(p.ep));
  return `${p.board.map((x) => (x ? (x.c === "w" ? x.t.toUpperCase() : x.t) : ".")).join("")} ${p.turn} ${p.castle} ${ep ? p.ep : "-"}`;
};
function count(p: Position) {
  const k = keyOf(p);
  p.seen.set(k, (p.seen.get(k) ?? 0) + 1);
  return p;
}

/** The position after these moves, which must be legal ones (`legalMove`). */
export function replay(moves: readonly string[]): Position {
  let p = count({ board: parseFen(START)!, turn: "w", ep: -1, castle: "KQkq", quiet: 0, seen: new Map() });
  for (const m of moves) {
    const { from, to, promo } = parseMove(m)!;
    const lost = (HOMES[from] ?? "") + (HOMES[to] ?? "");
    p = count({
      board: play(p.board, from, to, promo),
      turn: other(p.turn),
      ep: epAfter(p.board, from, to),
      castle: [...p.castle].filter((c) => !lost.includes(c)).join(""),
      quiet: p.board[from]!.t === "p" || p.board[to] ? 0 : p.quiet + 1,
      seen: p.seen,
    });
  }
  return p;
}

/** Where the piece on `from` may go, if it is that side's turn. */
export function targets(p: Position, from: number): number[] {
  const piece = p.board[from];
  if (piece?.c !== p.turn) return [];
  return legalMoves(p.board, from, p.ep).filter((to) => {
    if (piece.t !== "k" || Math.abs(file(to) - file(from)) !== 2) return true;
    const side = to > from ? "k" : "q";
    return p.castle.includes(p.turn === "w" ? side.toUpperCase() : side);
  });
}

export const promotes = (p: Position, from: number, to: number) => p.board[from]?.t === "p" && (rank(to) === 7 || rank(to) === 0);
export const moveName = (from: number, to: number, promo?: Kind) => sqName(from) + sqName(to) + (promo ?? "");

export function legalMove(p: Position, move: string): boolean {
  const m = parseMove(move);
  return !!m && targets(p, m.from).includes(m.to) && promotes(p, m.from, m.to) === !!m.promo;
}

/** Neither side has the pieces for any mate: bare kings, one knight or bishop, or only bishops on one colour. */
function tooFew(b: Board) {
  const men = b.flatMap((p, i) => (p && p.t !== "k" ? [{ t: p.t, light: isLight(i) }] : []));
  if (men.length <= 1) return men.every((m) => m.t === "n" || m.t === "b");
  return men.every((m) => m.t === "b" && m.light === men[0].light);
}

/** How the game ended, if it did. The last three are draws here at once, without a claim. */
export function chessEnd(p: Position): ChessEnd | null {
  if (!hasMove(p.board, p.turn, p.ep)) return inCheck(p.board, p.turn) ? "mate" : "stalemate";
  if (tooFew(p.board)) return "material";
  if ([...p.seen.values()].some((n) => n >= 3)) return "repetition";
  return p.quiet >= 100 ? "fifty" : null;
}
