import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { eq } from "drizzle-orm";
import { removeDir } from "./tmp";
import { sq } from "../src/components/sim/chess-core";
import { outcomeOf, turnOf, withMove, type Game, type State } from "../src/lib/matches";
import { chessEnd, legalMove, replay, targets } from "../src/lib/matches/chess";
import { fits, randomFleet, shipCells, validFleet, type Ship } from "../src/lib/matches/sea";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lessons-matches-"));
process.env.DATABASE_PATH = path.join(dir, "test.db");
type Modules = { client: typeof import("../src/server/db/client"); matches: typeof import("../src/server/matches"); classes: typeof import("../src/server/classes"); limits: typeof import("../src/server/rate-limit") };
let m: Modules;
const NOW = new Date("2026-03-10T10:00:00Z");
const later = (days: number) => new Date(NOW.getTime() + days * 86_400_000);

/** Rows 1, 3, 5 and 7: a legal fleet, moved down by `row`. */
const fleet = (row = 0): Ship[] =>
  [[0, 0, 4], [0, 5, 3], [2, 0, 3], [2, 4, 2], [2, 7, 2], [4, 0, 2], [4, 3, 1], [4, 5, 1], [4, 7, 1], [4, 9, 1]].map(([r, c, len]) => ({ at: (r + row) * 10 + c, len, down: false }));

before(async () => {
  m = { client: await import("../src/server/db/client"), matches: await import("../src/server/matches"), classes: await import("../src/server/classes"), limits: await import("../src/server/rate-limit") };
  const db = await m.client.getDb();
  const { schema } = m.client;
  await db.insert(schema.users).values(["teacher", "ani", "aram", "eva", "other"].map((id) => ({ id, username: `u-${id}`, displayName: id.toUpperCase(), passwordHash: "x", grade: 3 }))).run();
  await db.insert(schema.classes).values([{ id: "c", ownerId: "teacher", name: "3A", code: "ABCDEF" }, { id: "c2", ownerId: "teacher", name: "3B", code: "BCDEFG" }]).run();
  await db.insert(schema.classMembers).values([["c", "ani"], ["c", "aram"], ["c", "eva"], ["c2", "other"]].map(([classId, userId]) => ({ classId, userId }))).run();
});
after(() => removeDir(dir));

let n = 0;
async function learn(userId: string, answers: number, at: Date) {
  const db = await m.client.getDb();
  await db.insert(m.client.schema.answerEvents).values(Array.from({ length: answers }, () => ({ id: `e${n++}`, userId, itemId: `i${n}`, source: "practice" as const, refId: "x", correct: true, createdAt: at.toISOString().slice(0, 19).replace("T", " ") }))).run();
}
const start = (from: string, to: string, game: Game = "chess", now = NOW, classId = "c") => m.matches.startMatch(from, { classId, toId: to, game }, now);
const act = (who: string, id: string, action: import("../src/server/matches").MatchAction, now = NOW) => m.matches.actMatch(who, id, action, now);
/** A match both have accepted; `ani` is made to move first. */
async function playing(game: Game, now = NOW) {
  await m.limits.resetRateLimits();
  const db = await m.client.getDb();
  await db.delete(m.client.schema.matches).run();
  const r = await start("ani", "aram", game, now);
  assert.ok("id" in r, JSON.stringify(r));
  await db.update(m.client.schema.matches).set({ fromFirst: true }).where(eq(m.client.schema.matches.id, r.id)).run();
  assert.ok("view" in (await act("aram", r.id, { do: "accept" }, now)));
  return r.id;
}

/* ---------- the rules ---------- */

const chess = (moves: string) => {
  let s: State = { moves: [] };
  for (const [i, mv] of moves.split(" ").filter(Boolean).entries()) {
    const next = withMove("chess", s, (i % 2) as 0 | 1, mv);
    assert.ok(next, `${i}: ${mv} is legal`);
    s = next;
  }
  return s;
};
const pos = (moves: string) => replay(chess(moves).moves as string[]);

test("chess: check, mate, stalemate, promotion and en passant", () => {
  assert.deepEqual(outcomeOf("chess", chess("f2f3 e7e5 g2g4 d8h4")), { winner: 1, reason: "mate" });
  assert.equal(outcomeOf("chess", chess("e2e4")), null);
  assert.equal(chessEnd(pos("e2e3 a7a5 d1h5 a8a6 h5a5 h7h5 h2h4 a6h6 a5c7 f7f6 c7d7 e8f7 d7b7 d8d3 b7b8 d3h7 b8c8 f7g6 c8e6")), "stalemate");
  const pinned = pos("e2e4 e7e5 d2d3 f8b4");
  assert.ok(!legalMove(pinned, "a2a3") && legalMove(pinned, "c2c3"), "check has to be answered");
  assert.ok(!legalMove(pinned, "e8e7") && !legalMove(pinned, "xx") && !legalMove(pinned, ""), "not their piece, not a move");
  const ep = pos("e2e4 a7a6 e4e5 d7d5");
  assert.ok(legalMove(ep, "e5d6"));
  assert.equal(pos("e2e4 a7a6 e4e5 d7d5 e5d6").board[sq("d5")], null, "the pawn beside it is taken");
  assert.ok(!legalMove(pos("e2e4 a7a6 e4e5 d7d5 h2h3 h7h6"), "e5d6"), "only at once");
  const promo = pos("a2a4 b7b5 a4b5 a7a6 b5a6 h7h6 a6a7 h6h5");
  assert.ok(!legalMove(promo, "a7b8") && !legalMove(promo, "a7b8k") && legalMove(promo, "a7b8n"), "the piece must be chosen");
  assert.ok(!legalMove(pos(""), "e2e4q"), "no promotion elsewhere");
  assert.deepEqual(pos("a2a4 b7b5 a4b5 a7a6 b5a6 h7h6 a6a7 h6h5 a7b8n").board[sq("b8")], { t: "n", c: "w" });
});

test("chess: castling is lost once the king or that rook has moved, or the rook was taken", () => {
  const ready = "g1f3 g8f6 g2g3 g7g6 f1g2 f8g7";
  assert.ok(targets(pos(ready), sq("e1")).includes(sq("g1")));
  assert.deepEqual(pos(`${ready} e1g1`).board[sq("f1")], { t: "r", c: "w" });
  assert.ok(!legalMove(pos(`${ready} h1g1 a7a6 g1h1 a6a5`), "e1g1"), "the rook is back home, but has moved");
  assert.ok(!legalMove(pos(`${ready} e1f1 a7a6 f1e1 a6a5`), "e1g1"), "so is the king");
  assert.ok(legalMove(pos(`${ready} h1g1`), "e8g8"), "black still may");
  // The h1 rook is taken by a bishop; the a1 rook then walks to h1.
  const taken = "g2g4 b7b6 g1h3 c8b7 f1g2 b7g2 a2a4 g2h1 a1a3 h1b7 a3g3 a7a6 g3g1 a6a5 g1h1 h7h6";
  assert.equal(pos(taken).board[sq("h1")]?.t, "r");
  assert.ok(!legalMove(pos(taken), "e1g1"), "another rook on its square doesn't count");
});

test("chess: draws by repetition, fifty moves and too few pieces", () => {
  const dance = "g1f3 g8f6 f3g1 f6g8";
  assert.equal(chessEnd(pos(`${dance} g1f3 g8f6 f3g1`)), null);
  assert.equal(chessEnd(pos(`${dance} ${dance}`)), "repetition");
  assert.equal(chessEnd(pos(`e2e4 e7e5 e1e2 e8e7 e2e1 e7e8 e1e2 e8e7 e2e1 e7e8`)), null, "with castling rights the first position was another one");
  const p = pos("");
  assert.equal(chessEnd({ ...p, quiet: 100 }), "fifty");
  assert.equal(chessEnd({ ...p, quiet: 99 }), null);
  assert.equal(pos("g1f3 g8f6 f3g1").quiet, 3);
  assert.equal(pos("g1f3 g8f6 e2e4").quiet, 0);
  const only = (...men: [string, "k" | "b" | "n" | "p" | "r", "w" | "b"][]) => {
    const board = p.board.map(() => null) as typeof p.board;
    for (const [at, t, c] of [["a1", "k", "w"], ["h8", "k", "b"], ...men] as typeof men) board[sq(at)] = { t, c };
    return chessEnd({ ...p, board, castle: "" });
  };
  assert.equal(only(), "material");
  assert.equal(only(["c3", "n", "w"]), "material");
  assert.equal(only(["c1", "b", "w"], ["f8", "b", "b"]), "material", "both on dark squares");
  assert.equal(only(["c1", "b", "w"], ["c8", "b", "b"]), null);
  assert.equal(only(["c3", "n", "w"], ["d3", "n", "w"]), null);
  assert.equal(only(["c3", "p", "w"]), null);
  assert.equal(only(["c3", "r", "w"]), null);
});

test("four and five in a row: every direction, full boards, moves that don't fit", () => {
  const go = (game: Game, moves: number[]) => {
    let s: State = { moves: [] };
    for (const [i, x] of moves.entries()) {
      assert.equal(outcomeOf(game, s), null);
      s = withMove(game, s, (i % 2) as 0 | 1, x)!;
      assert.ok(s, `${game} ${i}`);
    }
    return s;
  };
  const won = { winner: 0, reason: "win" };
  assert.deepEqual(outcomeOf("four", go("four", [0, 1, 0, 1, 0, 1, 0])), won, "down");
  assert.deepEqual(outcomeOf("four", go("four", [0, 0, 1, 1, 2, 2, 3])), won, "across");
  assert.deepEqual(outcomeOf("four", go("four", [0, 1, 1, 2, 2, 3, 2, 3, 3, 6, 3])), won, "diagonal");
  assert.deepEqual(outcomeOf("four", go("four", [6, 5, 5, 4, 4, 3, 4, 3, 3, 0, 3])), won, "the other diagonal");
  assert.equal(outcomeOf("four", go("four", [4, 0, 5, 0, 6, 0, 1])), null, "a line doesn't wrap round the edge");
  assert.equal(withMove("four", go("four", [0, 0, 0, 0, 0, 0]), 0, 0), null, "a full column");
  for (const bad of [-1, 7, 1.5, "0", NaN]) assert.equal(withMove("four", { moves: [] }, 0, bad), null, String(bad));
  const row = (cells: number[]) => cells.flatMap((c, i) => (i < cells.length - 1 ? [c, 156 + i * 2] : [c]));
  assert.deepEqual(outcomeOf("five", go("five", row([0, 1, 2, 3, 4]))), won);
  assert.deepEqual(outcomeOf("five", go("five", row([4, 16, 28, 40, 52]))), won);
  assert.deepEqual(outcomeOf("five", go("five", row([0, 1, 2, 4, 5, 3]))), won, "six also wins");
  assert.equal(outcomeOf("five", go("five", row([10, 11, 12, 13, 14]))), null, "no wrapping");
  assert.equal(withMove("five", { moves: [5] }, 1, 5), null, "taken");
  assert.equal(withMove("five", { moves: [] }, 0, 169), null);
  assert.equal(withMove("five", { moves: [] }, 1, 3), null, "not their turn");
});

test("four in a row: a full board without a line is a draw", () => {
  const order = [0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 2, 3, 2, 3, 3, 2, 3, 2, 2, 3, 2, 3, 4, 5, 4, 5, 5, 4, 5, 4, 4, 5, 4, 5, 6, 6, 6, 6, 6, 6];
  let s: State = { moves: [] };
  for (const [i, x] of order.entries()) {
    assert.equal(outcomeOf("four", s), null, `no line after ${i}`);
    s = withMove("four", s, (i % 2) as 0 | 1, x)!;
  }
  assert.deepEqual(outcomeOf("four", s), { winner: null, reason: "full" });
});

test("sea battle: fleets are checked, a hit gives another shot, the last ship decides", () => {
  assert.ok(validFleet(fleet()) && validFleet(fleet(5)));
  for (let i = 0; i < 50; i++) assert.ok(validFleet(randomFleet()));
  assert.ok(!validFleet(fleet().slice(1)), "a ship is missing");
  assert.ok(!validFleet([...fleet().slice(0, 9), { at: 4, len: 1, down: false }]), "touching");
  assert.ok(!validFleet([...fleet().slice(0, 9), { at: 14, len: 1, down: false }]), "touching at a corner");
  assert.ok(!fits({ at: 8, len: 3, down: false }, []) && !fits({ at: 80, len: 3, down: true }, []) && fits({ at: 70, len: 3, down: true }, []));
  let s: State = { moves: [], fleets: [fleet(), null] };
  assert.equal(turnOf("sea", s), null);
  assert.equal(withMove("sea", s, 0, 0), null, "not before both fleets are placed");
  s = { moves: [], fleets: [fleet(), fleet(5)] };
  s = withMove("sea", s, 0, 50)!;
  assert.equal(turnOf("sea", s), 0, "a hit");
  assert.equal(withMove("sea", s, 0, 50), null, "not the same cell again");
  assert.equal(withMove("sea", s, 1, 0), null);
  assert.equal(withMove("sea", s, 0, 100), null);
  s = withMove("sea", s, 0, 0)!;
  assert.equal(turnOf("sea", s), 1, "a miss");
  s = withMove("sea", s, 1, 99)!;
  for (const cell of fleet(5).flatMap(shipCells).filter((c) => c !== 50)) {
    assert.equal(outcomeOf("sea", s), null);
    s = withMove("sea", s, 0, cell)!;
  }
  assert.deepEqual(outcomeOf("sea", s), { winner: 0, reason: "win" });
});

/* ---------- the server ---------- */

test("matches need a class with duels on, and stay inside it", async () => {
  assert.deepEqual(await start("ani", "aram"), { error: "off" });
  assert.equal(await m.classes.setDuels("teacher", "c", true), true);
  assert.deepEqual(await start("ani", "other"), { error: "mate" });
  assert.deepEqual(await start("ani", "ani"), { error: "mate" });
  assert.deepEqual(await start("other", "ani"), { error: "off" });
  const r = await start("ani", "aram");
  assert.ok("id" in r);
  assert.deepEqual(await start("aram", "ani"), { error: "open" }, "one open match per pair and game");
  for (const who of ["eva", "teacher", "other"]) {
    assert.equal(await m.matches.getMatch(who, r.id, NOW), null);
    assert.deepEqual(await act(who, r.id, { do: "accept" }), { error: "gone" });
    assert.equal(await m.matches.declineMatch(who, r.id), false);
  }
  assert.deepEqual([await m.matches.myTurns("ani", NOW), await m.matches.myTurns("aram", NOW)], [0, 1]);
  const { postNews } = await import("../src/server/class-posts");
  const requests = async (who: string) => (await postNews(who, NOW))!.requests;
  assert.deepEqual(await requests("aram"), [{ id: r.id, from: "ANI", kind: "match", game: "chess" }], "flagged for the invited pupil only");
  assert.deepEqual([await requests("ani"), await requests("eva")], [[], []]);
  assert.deepEqual(await act("ani", r.id, { do: "accept" }), { error: "refused" }, "not their own invitation");
  assert.deepEqual(await act("ani", r.id, { do: "move", move: "e2e4" }), { error: "refused" }, "not before it is accepted");
  assert.equal(await m.matches.declineMatch("ani", r.id), false);
  assert.equal(await m.matches.declineMatch("aram", r.id), true);
  assert.deepEqual(await requests("aram"), [], "answered");
  assert.equal(await m.matches.getMatch("ani", r.id, NOW), null);
  const many = await Promise.all(Array.from({ length: 4 }, () => start("ani", "aram")));
  assert.equal(many.filter((x) => "id" in x).length, 1, "also at the same moment");
});

test("chess on the server: always open, turns, illegal and parallel moves, draw offers, resigning", async () => {
  const id = await playing("chess");
  const move = (who: string, x: string) => act(who, id, { do: "move", move: x });
  assert.equal((await m.matches.getMatch("ani", id, NOW))!.pass, null);
  assert.equal(await m.matches.declineMatch("aram", id), false, "too late to decline");
  assert.deepEqual(await move("aram", "e7e5"), { error: "refused" });
  assert.deepEqual(await move("ani", "e2e5"), { error: "refused" });
  const twice = await Promise.all([move("ani", "e2e4"), move("ani", "d2d4")]);
  assert.equal(twice.filter((x) => "view" in x).length, 1, "two moves at once count once");
  let v = (await m.matches.getMatch("aram", id, NOW))!;
  assert.deepEqual([v.moves.length, v.myTurn, v.seat, v.other], [1, true, 1, "ANI"]);
  assert.ok("view" in (await act("ani", id, { do: "draw" })));
  assert.deepEqual(await act("ani", id, { do: "draw" }), { error: "refused" }, "can't accept their own offer");
  assert.equal((await m.matches.getMatch("aram", id, NOW))!.draw, "theirs");
  await move("aram", "e7e6");
  assert.equal((await m.matches.getMatch("aram", id, NOW))!.draw, null, "playing on turns it down");
  await act("aram", id, { do: "draw" });
  const agreed = await act("ani", id, { do: "draw" });
  assert.ok("view" in agreed);
  assert.deepEqual([agreed.view.status, agreed.view.result], ["done", { result: "draw", reason: "agreed" }]);
  assert.deepEqual(await move("ani", "a2a3"), { error: "refused" }, "over");
  const next = await start("aram", "ani");
  assert.ok("id" in next, "a finished match makes room for the next");
  await act("ani", next.id, { do: "accept" });
  await act("ani", next.id, { do: "resign" });
  v = (await m.matches.getMatch("aram", next.id, NOW))!;
  assert.deepEqual(v.result, { result: "won", reason: "resign" });
  assert.deepEqual((await m.matches.myMatches("ani", NOW)).map((x) => x.result).sort(), ["draw", "lost"]);
  assert.deepEqual(await m.matches.myMatches("eva", NOW), []);
});

test("entertainment opens after five questions today, for inviting, accepting and moving", async () => {
  const day = later(30);
  await m.limits.resetRateLimits();
  await learn("ani", 5, later(29));
  await learn("ani", 4, day);
  assert.deepEqual(await m.matches.playPass("ani", day), { open: false, done: 4, need: 5 }, "yesterday doesn't count");
  assert.deepEqual(await start("ani", "aram", "four", day), { error: "locked" });
  await learn("ani", 3, day);
  assert.deepEqual(await m.matches.playPass("ani", day), { open: true, done: 5, need: 5 });
  const r = await start("ani", "aram", "four", day);
  assert.ok("id" in r);
  assert.deepEqual(await act("aram", r.id, { do: "accept" }, day), { error: "locked" });
  await learn("aram", 5, day);
  assert.ok("view" in (await act("aram", r.id, { do: "accept" }, day)));
  const [first, second] = (await m.matches.getMatch("ani", r.id, day))!.seat === 0 ? ["ani", "aram"] : ["aram", "ani"];
  assert.deepEqual(await act(first, r.id, { do: "move", move: 3 }, later(31)), { error: "locked" }, "closed again tomorrow");
  assert.ok("view" in (await act(first, r.id, { do: "move", move: 3 }, day)));
  assert.ok(!("pass" in (await m.matches.myMatches(second, day))[0]), "nobody learns whether the other has done their questions");
  assert.deepEqual(await act(second, r.id, { do: "draw" }, day), { error: "refused" }, "draw offers are for chess");
  assert.ok("view" in (await act(second, r.id, { do: "resign" }, later(31))), "giving up is always possible");
});

test("sea battle never shows the enemy fleet before the end", async () => {
  await learn("ani", 5, NOW);
  await learn("aram", 5, NOW);
  const id = await playing("sea");
  const view = async (who: string) => (await m.matches.getMatch(who, id, NOW))!;
  assert.equal(await m.matches.myTurns("ani", NOW), 1, "ships to place");
  assert.deepEqual(await act("ani", id, { do: "fleet", ships: [...fleet().slice(0, 9), { at: 4, len: 1, down: false }] }), { error: "refused" });
  assert.ok("view" in (await act("ani", id, { do: "fleet", ships: fleet() })));
  assert.deepEqual(await act("ani", id, { do: "fleet", ships: fleet(5) }), { error: "refused" }, "ships don't sail once placed");
  assert.ok(!/"at":|"len":/.test(JSON.stringify(await view("aram"))), "not while placing");
  const placed = await act("aram", id, { do: "fleet", ships: fleet(5) });
  assert.ok("view" in placed);
  const shoot = (who: string, cell: number) => act(who, id, { do: "move", move: cell });
  await shoot("ani", 53); // the last cell of the longest ship
  const hit = await shoot("ani", 93); // sinks a small one
  assert.ok("view" in hit);
  for (const v of [hit.view, await view("ani")]) {
    assert.deepEqual(v.sea!.theirs, { shots: [{ cell: 53, hit: true }, { cell: 93, hit: true }], sunk: [{ at: 93, len: 1, down: false }] });
    assert.deepEqual([v.sea!.enemy, v.moves, v.myTurn], [null, [], true]);
    assert.deepEqual(v.sea!.fleet, fleet());
    assert.ok(!/"at":/.test(JSON.stringify({ ...v, sea: { ...v.sea, fleet: null, theirs: null } })), "their ships are nowhere else in the reply");
  }
  const both = await Promise.all([shoot("ani", 0), shoot("ani", 1)]);
  assert.equal(both.filter((x) => "view" in x).length, 1);
  assert.deepEqual((await view("aram")).sea!.enemy, null);
  await act("aram", id, { do: "resign" });
  assert.deepEqual((await view("aram")).sea!.enemy, fleet(), "shown at the end");
});

test("sea battle: both can say Ready at the same moment", async () => {
  const id = await playing("sea");
  const both = await Promise.all([act("ani", id, { do: "fleet", ships: fleet() }), act("aram", id, { do: "fleet", ships: fleet(5) })]);
  assert.ok(both.every((x) => "view" in x));
  assert.ok((await m.matches.getMatch("ani", id, NOW))!.sea);
  assert.equal(await m.matches.myTurns("ani", NOW), 1);
});

test("the daily limits, and matches that expire or lose a player", async () => {
  const db = await m.client.getDb();
  const { schema } = m.client;
  const id = await playing("chess");
  await act("ani", id, { do: "move", move: "e2e4" }, later(10));
  assert.ok(await m.matches.getMatch("aram", id, later(23)), "fourteen days from the last move");
  assert.equal(await m.matches.getMatch("aram", id, later(25)), null);
  assert.deepEqual(await act("aram", id, { do: "move", move: "e7e5" }, later(25)), { error: "gone" });
  assert.ok("id" in (await start("ani", "aram", "chess", later(25))), "an expired match doesn't stand in the way");

  const now = later(40);
  await m.limits.resetRateLimits();
  for (let i = 0; i < m.limits.LIMITS.matchPair.max; i++) {
    const r = await start("ani", "eva", "chess", now);
    assert.ok("id" in r);
    await m.matches.declineMatch("eva", r.id);
  }
  assert.deepEqual(await start("ani", "eva", "chess", now), { error: "limit" });
  const r = await start("ani", "aram", "chess", now);
  assert.ok("id" in r);
  await db.update(schema.users).set({ disabled: true }).where(eq(schema.users.id, "aram")).run();
  assert.equal(await m.matches.getMatch("ani", r.id, now), null);
  await db.update(schema.users).set({ disabled: false }).where(eq(schema.users.id, "aram")).run();
  assert.ok(await m.matches.getMatch("ani", r.id, now));
  await m.classes.setDuels("teacher", "c", false);
  assert.equal(await m.matches.getMatch("ani", r.id, now), null, "the teacher turned duels off");
  await m.classes.setDuels("teacher", "c", true);
  assert.ok("id" in (await start("eva", "aram", "chess", now)));
  await m.classes.removeMember("aram", "c", "aram");
  assert.equal(await db.$count(schema.matches, eq(schema.matches.toId, "aram")), 0, "leaving deletes them, so rejoining doesn't bring them back");
  assert.equal(await m.matches.getMatch("ani", r.id, now), null, "left the class");
  await db.delete(schema.users).where(eq(schema.users.id, "aram")).run();
  assert.equal(await db.$count(schema.matches, eq(schema.matches.toId, "aram")), 0, "gone with the account");
});
