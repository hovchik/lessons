import { epAfter, file, hasMove, inCheck, other, parseMove, play, pseudoMoves, rank, sqName, type Board, type Color, type Kind } from "@/components/sim/chess-core";
import { chessEnd, moveName, promotes, replay, targets, type Position } from "./chess";

/**
 * What a pupil could have done better in a finished chess game: for each move, a short look ahead
 * (three moves, then captures until it is quiet) that only counts pieces, so every mistake it finds
 * can be explained in a sentence.
 * shortcut: it misses deeper plans and purely positional mistakes; use a real engine if older pupils need those.
 */

const WORTH: Record<Kind, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const MATE = 1000;
/** Far more than all the pieces are worth: only a mate, now or a few moves on, counts this much. */
const MATING = 500;
/** Being ahead by more than this changes nothing: a mate or two extra queens win just the same. */
const ENOUGH = 15;
/** The least a move must lose, in pawns, to be called a mistake. */
const MISTAKE = 2;
const DEPTH = 2;

export type Mistake = {
  /** Which move of the game, from 0. */
  at: number;
  /** In pawns. */
  lost: number;
  better: string;
} & (
  | { why: "missedMate" | "missedMateSoon" | "missedPlan" | "draw" }
  | { why: "missedPiece"; piece: Kind; cell: string }
  /** `reply` is what the other player could do next. */
  | { why: "allowsMate" | "allowsMateSoon" | "attack"; reply: string }
  /** `guarded`: it could be taken back, but that wouldn't make up for it. */
  | { why: "losesPiece"; reply: string; piece: Kind; cell: string; guarded: boolean }
);

const clamp = (v: number) => Math.max(-ENOUGH, Math.min(ENOUGH, v));
const material = (b: Board, c: Color) => b.reduce((n, p) => n + (p ? (p.c === c ? WORTH[p.t] : -WORTH[p.t]) : 0), 0);

/** The square a move takes a piece on (behind the target for en passant), or −1. */
function takenAt(b: Board, from: number, to: number) {
  if (b[to]) return to;
  return b[from]?.t === "p" && file(from) !== file(to) ? rank(from) * 8 + file(to) : -1;
}

/** How good the position is for `c`, who is to move. Mates count more the sooner they come. */
function search(b: Board, c: Color, ep: number, depth: number, alpha: number, beta: number): number {
  const check = inCheck(b, c), quiet = depth <= 0 && !check;
  let best = -Infinity, any = false;
  if (quiet) {
    best = material(b, c);
    if (best >= beta) return best;
  }
  const list: { from: number; to: number; gain: number }[] = [];
  b.forEach((p, from) => {
    if (p?.c !== c) return;
    for (const to of pseudoMoves(b, from, ep)) {
      // Whether castling is still allowed isn't known here, and it never wins a piece.
      if (p.t === "k" && Math.abs(file(to) - file(from)) === 2) continue;
      const cell = takenAt(b, from, to);
      const gain = (cell < 0 ? 0 : WORTH[b[cell]!.t] * 10 - WORTH[p.t]) + (p.t === "p" && rank(to) % 7 === 0 ? 80 : 0);
      if (!quiet || cell >= 0 || gain) list.push({ from, to, gain });
    }
  });
  list.sort((x, y) => y.gain - x.gain);
  for (const { from, to } of list) {
    const next = play(b, from, to);
    if (inCheck(next, c)) continue;
    any = true;
    best = Math.max(best, -search(next, other(c), epAfter(b, from, to), depth - 1, -beta, -Math.max(alpha, best)));
    if (best >= beta) break;
  }
  if (any || quiet) return best;
  return check ? -(MATE + depth) : 0;
}

/** Every legal move; a pawn that is promoted becomes a queen. */
const allMoves = (p: Position) => p.board.flatMap((_, from) => targets(p, from).map((to) => ({ from, to, name: moveName(from, to, promotes(p, from, to) ? "q" : undefined) })));

const centre = (i: number) => -Math.abs(file(i) - 3.5) - Math.abs(rank(i) - 3.5);

/** The best move that is worth more than `above`; among equals, the one nearest the centre. */
function bestMove(p: Position, depth: number, above: number) {
  let best: { from: number; to: number; name: string; value: number } | null = null;
  for (const m of allMoves(p)) {
    const floor: number = best ? best.value - 1 : above;
    const value: number = -search(play(p.board, m.from, m.to), other(p.turn), epAfter(p.board, m.from, m.to), depth, -Infinity, -floor);
    if (value > floor && (!best || value > best.value || centre(m.to) > centre(best.to))) best = { ...m, value };
  }
  return best;
}

/** What was wrong with move number `at` of a finished game, or null if nothing much was. */
export function mistakeAt(moves: readonly string[], at: number): Mistake | null {
  const before = replay(moves.slice(0, at)), after = replay(moves.slice(0, at + 1));
  const me = before.turn, end = chessEnd(after);
  if (end === "mate" || end === "material") return null;
  const value = end ? 0 : -search(after.board, after.turn, after.ep, DEPTH, -Infinity, Infinity);
  if (value > MATING) return null;
  const best = bestMove(before, DEPTH, clamp(value) + MISTAKE - 1);
  if (!best) return null;
  const base = { at, lost: clamp(best.value) - clamp(value), better: best.name };
  if (best.value === MATE + DEPTH) return { ...base, why: "missedMate" };
  if (base.lost < MISTAKE) return null;
  // The last moves before giving checkmate may give pieces away on purpose, further ahead than this looks.
  if (moves.length - at <= 5 && (moves.length - at) % 2 === 1 && chessEnd(replay(moves)) === "mate") return null;
  if (end) return { ...base, why: "draw" };

  if (best.value > MATING) return { ...base, why: "missedMateSoon" };
  // Less than a mistake was lost, so the rest of it is what wasn't won.
  if (value > material(before.board, me) - MISTAKE) {
    const cell = takenAt(before.board, best.from, best.to);
    return cell < 0 ? { ...base, why: "missedPlan" } : { ...base, why: "missedPiece", piece: before.board[cell]!.t, cell: sqName(cell) };
  }
  const reply = bestMove(after, DEPTH - 1, -Infinity)!;
  if (reply.value === MATE + DEPTH - 1) return { ...base, why: "allowsMate", reply: reply.name };
  if (reply.value > MATING) return { ...base, why: "allowsMateSoon", reply: reply.name };
  const cell = takenAt(after.board, reply.from, reply.to);
  if (cell < 0) return { ...base, why: "attack", reply: reply.name };
  const then = replay([...moves.slice(0, at + 1), reply.name]);
  const guarded = then.board.some((_, i) => targets(then, i).includes(reply.to));
  return { ...base, why: "losesPiece", reply: reply.name, piece: after.board[cell]!.t, cell: sqName(cell), guarded };
}

/** The moving piece and the move as written: "g1–f3", "d8×h4#", "e7–e8=♛", "O-O". */
export function written(b: Board, move: string): { piece: Kind; text: string } {
  const { from, to, promo } = parseMove(move)!;
  const p = b[from]!, next = play(b, from, to, promo), foe = other(p.c);
  const castles = p.t === "k" && Math.abs(file(to) - file(from)) === 2;
  const text = castles ? (to > from ? "O-O" : "O-O-O") : `${sqName(from)}${takenAt(b, from, to) < 0 ? "–" : "×"}${sqName(to)}${promo ? `=${GLYPH[promo]}` : ""}`;
  return { piece: p.t, text: text + (inCheck(next, foe) ? (hasMove(next, foe, epAfter(b, from, to)) ? "+" : "#") : "") };
}

/** With the sign that keeps phones from drawing an emoji. */
export const GLYPH: Record<Kind, string> = { k: "♚\uFE0E", q: "♛\uFE0E", r: "♜\uFE0E", b: "♝\uFE0E", n: "♞\uFE0E", p: "♟\uFE0E" };
