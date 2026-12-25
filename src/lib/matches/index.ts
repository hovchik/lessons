import { chessEnd, legalMove, replay, type ChessEnd } from "./chess";
import { canPlace, LINES, winLine } from "./lines";
import { seaPlay, type Ship } from "./sea";

/** Matches between two classmates. Pure rules: the server checks moves with them, the browser draws boards. */
export const GAMES = ["chess", "sea", "four", "five"] as const;
export type Game = (typeof GAMES)[number];
/** Entertainment opens after the day's learning; chess is a thinking game and is always open. */
export const isFun = (game: Game) => game !== "chess";

/** Seat 0 moves first (white in chess). */
export type Seat = 0 | 1;
export type State = {
  /** Every move so far; whose each one is follows from the rules. */
  moves: (string | number)[];
  /** Sea battle only: each seat's ships once placed. Secret from the other seat until the end. */
  fleets?: [Ship[] | null, Ship[] | null];
  /** Who offers a draw, or that it was agreed. */
  draw?: Seat | "agreed";
  resigned?: Seat;
};
export type Outcome = { winner: Seat | null; reason: ChessEnd | "resign" | "agreed" | "win" | "full" };

const nums = (s: State) => s.moves as number[];
const bothFleets = (s: State) => (s.fleets?.[0] && s.fleets[1] ? (s.fleets as [Ship[], Ship[]]) : null);

/** Whose move it is while the match is on; null while ships are still being placed. */
export function turnOf(game: Game, s: State): Seat | null {
  if (game !== "sea") return (s.moves.length % 2) as Seat;
  const f = bothFleets(s);
  return f && seaPlay(f, nums(s)).turn;
}

export function outcomeOf(game: Game, s: State): Outcome | null {
  if (s.resigned !== undefined) return { winner: (1 - s.resigned) as Seat, reason: "resign" };
  if (s.draw === "agreed") return { winner: null, reason: "agreed" };
  const lastSeat = ((s.moves.length + 1) % 2) as Seat;
  if (game === "chess") {
    const end = chessEnd(replay(s.moves as string[]));
    return end && { winner: end === "mate" ? lastSeat : null, reason: end };
  }
  if (game === "sea") {
    const f = bothFleets(s), won = f && seaPlay(f, nums(s)).won;
    return won === null ? null : { winner: won, reason: "win" };
  }
  if (winLine(game, nums(s))) return { winner: lastSeat, reason: "win" };
  return s.moves.length === LINES[game].cols * LINES[game].rows ? { winner: null, reason: "full" } : null;
}

/** The state after this seat's move, or null if the move isn't allowed. */
export function withMove(game: Game, s: State, seat: Seat, move: string | number): State | null {
  if (turnOf(game, s) !== seat) return null;
  let ok: boolean;
  if (game === "chess") ok = typeof move === "string" && legalMove(replay(s.moves as string[]), move);
  else if (typeof move !== "number") return null;
  else if (game === "sea") ok = Number.isInteger(move) && move >= 0 && move < 100 && !seaPlay(bothFleets(s)!, nums(s)).shots[seat].includes(move);
  else ok = canPlace(game, nums(s), move);
  if (!ok) return null;
  const next: State = { ...s, moves: [...s.moves, move] };
  if (s.draw !== seat) delete next.draw; // playing on turns the other's offer down
  return next;
}
