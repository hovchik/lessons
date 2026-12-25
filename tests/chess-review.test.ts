import { test } from "node:test";
import assert from "node:assert/strict";
import { inCheck } from "../src/components/sim/chess-core";
import { chessEnd, legalMove, moveName, promotes, replay, targets } from "../src/lib/matches/chess";
import { mistakeAt, written } from "../src/lib/matches/chess-review";

const game = (moves: string) => {
  const list = moves.split(" ");
  list.forEach((mv, i) => assert.ok(legalMove(replay(list.slice(0, i)), mv), `${i}: ${mv} is legal`));
  return list;
};
const lastOf = (moves: string) => mistakeAt(game(moves), moves.split(" ").length - 1);

test("review: a piece put where it can be taken, and one left there", () => {
  const queen = lastOf("e2e4 e7e5 d1h5 b8c6 h5f7");
  assert.ok(queen?.why === "losesPiece");
  assert.deepEqual([queen.piece, queen.cell, queen.reply, queen.guarded], ["q", "f7", "e8f7", false]);
  const left = lastOf("e2e4 e7e5 g1f3 b8c6 b1c3 g8f6 h2h3 f6e4 a2a3");
  assert.ok(left?.why === "missedPiece", JSON.stringify(left));
  assert.deepEqual([left.piece, left.cell, left.better], ["n", "e4", "c3e4"]);
});

test("review: the biggest loss is what gets explained", () => {
  const r = lastOf("e2e4 e7e5 g1f3 d8g5 f1e2");
  assert.ok(r?.why === "missedPiece", JSON.stringify(r));
  assert.deepEqual([r.piece, r.cell, r.better], ["q", "g5", "f3g5"], "not the pawn on g2");
});

/** Every legal move, for a plain check that shares nothing with the review's own search. */
const all = (moves: string[]) => {
  const p = replay(moves);
  return p.board.flatMap((_, i) => targets(p, i).map((to) => moveName(i, to, promotes(p, i, to) ? "q" : undefined)));
};
/** Whether the side to move can give checkmate within `n` of its own moves, whatever the other does. */
const mates = (moves: string[], n: number): boolean =>
  all(moves).some((mv) => {
    const next = [...moves, mv], end = chessEnd(replay(next));
    return end === "mate" || (!end && n > 1 && inCheck(replay(next).board, replay(next).turn) && all(next).every((r) => mates([...next, r], n - 1)));
  });

test("review: a mate that takes a few moves is still called a mate", () => {
  const moves = game("b2b4 h7h6 a2a3 b8a6 d2d4 d7d6 c1h6 c8h3 h6d2 e7e6 d2c3 b7b6 g1f3 a8c8 e2e3 f7f5 g2g4 g7g5 d1e2 a6b8 f3g1 h3f1 e2b5 b8c6 g1h3 g8e7 h1g1 f8h6 h3g5 f5g4 a3a4 h6g5 g1g4 h8h7 a1a3 g5h6 g4g6 e8f7 b5d5 e7g8");
  const r = mistakeAt(moves, moves.length - 1);
  assert.ok(r?.why === "allowsMateSoon", JSON.stringify(r));
  assert.ok(mates(moves, 3) && !mates(moves, 1));
  assert.equal(mistakeAt([...moves, "a4a5"], moves.length)?.why, "missedMateSoon");
});

test("review: checkmate allowed and checkmate missed", () => {
  const fool = lastOf("f2f3 e7e5 g2g4");
  assert.ok(fool?.why === "allowsMate");
  assert.equal(fool.reply, "d8h4");
  const missed = lastOf("f2f3 e7e5 g2g4 a7a6");
  assert.ok(missed?.why === "missedMate");
  assert.equal(missed.better, "d8h4");
  assert.equal(lastOf("f2f3 e7e5 g2g4 d8h4"), null, "giving it is no mistake");
});

test("review: a fork is an attack, not one piece that was left to be taken", () => {
  const fork = lastOf("e2e4 e7e6 d2d4 g8f6 b1c3 f8d6");
  assert.ok(fork?.why === "attack", JSON.stringify(fork));
  assert.equal(fork.reply, "e4e5");
});

test("review: stalemate thrown away a won game", () => {
  const r = lastOf("e2e3 a7a5 d1h5 a8a6 h5a5 h7h5 h2h4 a6h6 a5c7 f7f6 c7d7 e8f7 d7b7 d8d3 b7b8 d3h7 b8c8 f7g6 c8e6");
  assert.equal(r?.why, "draw");
});

test("review: ordinary opening moves and even trades are not mistakes", () => {
  const list = game("e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5c6 d7c6 e1g1 f7f6 d2d4 e5d4 f3d4 c6c5 d4b3 d8d1 f1d1");
  assert.deepEqual(list.map((_, i) => mistakeAt(list, i)).filter(Boolean), []);
});

test("moves are written with captures, checks, castling and promotion", () => {
  const w = (before: string, move: string) => written(replay(before ? game(before) : []).board, move);
  assert.deepEqual(w("", "g1f3"), { piece: "n", text: "g1–f3" });
  assert.equal(w("f2f3 e7e5 g2g4", "d8h4").text, "d8–h4#");
  assert.equal(w("e2e4 a7a6 e4e5 d7d5", "e5d6").text, "e5×d6");
  assert.equal(w("g1f3 g8f6 g2g3 g7g6 f1g2 f8g7", "e1g1").text, "O-O");
  assert.match(w("a2a4 b7b5 a4b5 a7a6 b5a6 h7h6 a6a7 h6h5", "a7b8q").text, /^a7×b8=♛/);
});
