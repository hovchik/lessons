import { randomInt } from "node:crypto";
import { and, desc, eq, gte, lt, or, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/sqlite-core";
import { z } from "zod";
import { getDb, schema } from "./db/client";
import { classmates } from "./duels";
import { LIMITS, refund, take } from "./rate-limit";
import { newId } from "./user-auth";
import { isoDay } from "@/lib/exam-plan";
import { GAMES, isFun, outcomeOf, turnOf, withMove, type Game, type Outcome, type Seat, type State } from "@/lib/matches";
import { seaPlay, validFleet, type Ship } from "@/lib/matches/sea";
import { DAY_ANSWERS } from "@/lib/motivation";

/**
 * Matches: chess and entertainment games between two classmates, move by move, each in their own
 * time. The rules of duels hold: only in a class whose teacher turned duels on, only the two
 * players see a match, no messages, no points, no ranking, and the challenged pupil can decline.
 * The server checks every move. A match is gone 14 days after its last move.
 */

const KEEP = 14 * 86_400_000;
const m = schema.matches, c = schema.classes, cm = schema.classMembers, u = schema.users;
const since = (now: Date) => new Date(now.getTime() - KEEP).toISOString();
const seatOf = (first: boolean): Seat => (first ? 0 : 1);

const ShipBody = z.strictObject({ at: z.number().int().min(0).max(99), len: z.number().int().min(1).max(4), down: z.boolean() });
const Seat01 = z.union([z.literal(0), z.literal(1)]);
const Fleet = z.array(ShipBody).length(10);
const StoredState = z.object({
  moves: z.array(z.union([z.string(), z.number()])),
  fleets: z.tuple([Fleet.nullable(), Fleet.nullable()]).optional(),
  draw: z.union([Seat01, z.literal("agreed")]).optional(),
  resigned: Seat01.optional(),
});
const Id = z.string().min(1).max(60);
export const NewMatch = z.object({ classId: Id, toId: Id, game: z.enum(GAMES) });
export const MatchAction = z.discriminatedUnion("do", [
  z.object({ do: z.literal("accept") }),
  z.object({ do: z.literal("move"), move: z.union([z.string().max(5), z.number().int()]) }),
  z.object({ do: z.literal("fleet"), ships: Fleet }),
  z.object({ do: z.literal("draw") }),
  z.object({ do: z.literal("resign") }),
]);
export type MatchAction = z.infer<typeof MatchAction>;

export type PlayPass = { open: boolean; done: number; need: number };
/** Entertainment opens once today is a learning day: `need` questions answered, `done` so far. */
export async function playPass(userId: string, now = new Date()): Promise<PlayPass> {
  const db = await getDb();
  const ae = schema.answerEvents;
  const done = await db.$count(ae, and(eq(ae.userId, userId), sql`substr(${ae.createdAt}, 1, 10) = ${isoDay(now)}`));
  return { open: done >= DAY_ANSWERS, done: Math.min(done, DAY_ANSWERS), need: DAY_ANSWERS };
}
const locked = async (userId: string, game: Game, now: Date) => isFun(game) && !(await playPass(userId, now)).open;

export async function startMatch(fromId: string, input: z.infer<typeof NewMatch>, now = new Date()): Promise<{ id: string } | { error: "off" | "mate" | "locked" | "limit" | "open" }> {
  const cls = (await classmates(fromId)).find((x) => x.id === input.classId);
  if (!cls) return { error: "off" };
  if (!cls.mates.some((x) => x.id === input.toId)) return { error: "mate" };
  if (await locked(fromId, input.game, now)) return { error: "locked" };
  const db = await getDb();
  const [a, b] = [fromId, input.toId];
  await db.delete(m).where(lt(m.updatedAt, since(now))).run();
  const keys = [`match:${a}`, `match:${a}:${b}`] as const;
  if (await take(keys[0], LIMITS.matchUser, now.getTime())) return { error: "limit" };
  if (await take(keys[1], LIMITS.matchPair, now.getTime())) {
    await refund(keys[0]);
    return { error: "limit" };
  }
  const id = newId(), at = now.toISOString();
  const state: State = input.game === "sea" ? { moves: [], fleets: [null, null] } : { moves: [] };
  // One statement, so parallel challenges can't open two. A match neither can see any more
  // (duels off in its class, or one of them left it) doesn't stand in the way.
  const res = await db.run(sql`
    insert into matches (id, class_id, from_id, to_id, game, status, from_first, state, version, created_at, updated_at)
    select ${id}, ${input.classId}, ${a}, ${b}, ${input.game}, 'invited', ${randomInt(2)}, ${JSON.stringify(state)}, 0, ${at}, ${at}
    where not exists (
      select 1 from matches x join classes k on k.id = x.class_id and k.duels = 1
      where x.game = ${input.game} and x.status <> 'done' and x.updated_at >= ${since(now)}
        and ((x.from_id = ${a} and x.to_id = ${b}) or (x.from_id = ${b} and x.to_id = ${a}))
        and (select count(*) from class_members y where y.class_id = x.class_id and y.user_id in (${a}, ${b})) = 2)`);
  if (res.rowsAffected) return { id };
  await Promise.all(keys.map(refund));
  return { error: "open" };
}

/** The challenged pupil says no: the match is gone for both. Once accepted, it can only be resigned. */
export async function declineMatch(userId: string, id: string) {
  const db = await getDb();
  return (await db.delete(m).where(and(eq(m.id, id), eq(m.toId, userId), eq(m.status, "invited"))).run()).rowsAffected > 0;
}

/** The pupil's matches in classes that still allow them, where both still are, last played first. */
async function rowsOf(userId: string, now: Date, id?: string) {
  const db = await getDb();
  const from = alias(u, "from_user"), to = alias(u, "to_user"), fromIn = alias(cm, "from_in"), toIn = alias(cm, "to_in");
  const rows = await db
    .select({ match: m, from: from.displayName, to: to.displayName })
    .from(m)
    .innerJoin(c, and(eq(c.id, m.classId), eq(c.duels, true)))
    .innerJoin(from, and(eq(from.id, m.fromId), eq(from.disabled, false)))
    .innerJoin(to, and(eq(to.id, m.toId), eq(to.disabled, false)))
    .innerJoin(fromIn, and(eq(fromIn.classId, m.classId), eq(fromIn.userId, m.fromId)))
    .innerJoin(toIn, and(eq(toIn.classId, m.classId), eq(toIn.userId, m.toId)))
    .where(and(or(eq(m.fromId, userId), eq(m.toId, userId)), gte(m.updatedAt, since(now)), id ? eq(m.id, id) : undefined))
    .orderBy(desc(m.updatedAt))
    .all();
  return rows.flatMap(({ match, from, to }) => {
    const parsed = StoredState.safeParse(match.state);
    if (!parsed.success) return [];
    const iStarted = match.fromId === userId;
    return [{ match, state: parsed.data as State, iStarted, seat: seatOf(match.fromFirst === iStarted), other: iStarted ? to : from }];
  });
}
type Row = Awaited<ReturnType<typeof rowsOf>>[number];

/** Whether the match waits for this pupil: an invitation, ships to place, or their move. */
function waitsForMe({ match, state, iStarted, seat }: Row) {
  if (match.status !== "playing") return match.status === "invited" && !iStarted;
  return state.fleets && !state.fleets[seat] ? true : turnOf(match.game, state) === seat;
}
const resultOf = (r: Row) => {
  const o = r.match.status === "done" ? outcomeOf(r.match.game, r.state) : null;
  return o && { result: o.winner === null ? ("draw" as const) : o.winner === r.seat ? ("won" as const) : ("lost" as const), reason: o.reason };
};

export async function myMatches(userId: string, now = new Date()) {
  return (await rowsOf(userId, now)).map((r) => ({ id: r.match.id, game: r.match.game, other: r.other, invite: r.match.status === "invited" && !r.iStarted, myTurn: waitsForMe(r), result: resultOf(r)?.result ?? null }));
}

/** The invitations this pupil has not answered. Asked every few seconds, so it replays no games. */
export const myInvites = async (userId: string, now = new Date()) => (await rowsOf(userId, now)).filter((r) => r.match.status === "invited" && !r.iStarted).map((r) => ({ id: r.match.id, game: r.match.game, from: r.other }));

/** How many matches wait for this pupil. */
export const myTurns = async (userId: string, now = new Date()) => (await rowsOf(userId, now)).filter(waitsForMe).length;

type SeaSide = { shots: { cell: number; hit: boolean }[]; sunk: Ship[] };
export type MatchView = {
  id: string;
  game: Game;
  other: string;
  iStarted: boolean;
  status: "invited" | "playing" | "done";
  seat: Seat;
  version: number;
  myTurn: boolean;
  /** Everything but sea battle, whose board is in `sea`. */
  moves: (string | number)[];
  draw: "mine" | "theirs" | null;
  result: { result: "won" | "lost" | "draw"; reason: Outcome["reason"] } | null;
  /** `mine`/`theirs`: shots at my and their fleet. `ready`: both fleets are placed. `enemy` is their fleet, only once the match is over. */
  sea: { fleet: Ship[] | null; ready: boolean; mine: SeaSide; theirs: SeaSide; last: { cell: number; atMe: boolean } | null; enemy: Ship[] | null } | null;
  /** Today's learning, for the entertainment games. */
  pass: PlayPass | null;
};

function seaView({ match, state, seat }: Row): MatchView["sea"] {
  if (!state.fleets) return null;
  const [mine, theirs] = [state.fleets[seat], state.fleets[1 - seat]];
  const none: SeaSide = { shots: [], sunk: [] };
  const enemy = match.status === "done" ? theirs : null;
  if (!mine || !theirs) return { fleet: mine, ready: false, mine: none, theirs: none, last: null, enemy };
  const moves = state.moves as number[];
  const [f0, f1] = state.fleets as [Ship[], Ship[]];
  const p = seaPlay([f0, f1], moves);
  const side = (by: Seat): SeaSide => ({ shots: p.shots[by].map((cell) => ({ cell, hit: p.isHit(by, cell) })), sunk: p.sunk(by) });
  return {
    fleet: mine,
    ready: true,
    mine: side((1 - seat) as Seat),
    theirs: side(seat),
    last: moves.length ? { cell: moves[moves.length - 1], atMe: p.lastBy !== seat } : null,
    enemy,
  };
}

async function viewOf(userId: string, r: Row, now: Date): Promise<MatchView> {
  const { match, state, seat, other, iStarted } = r;
  return {
    id: match.id,
    game: match.game,
    other,
    iStarted,
    status: match.status,
    seat,
    version: match.version,
    myTurn: waitsForMe(r),
    moves: match.game === "sea" ? [] : state.moves,
    draw: match.status !== "playing" || typeof state.draw !== "number" ? null : state.draw === seat ? "mine" : "theirs",
    result: resultOf(r),
    sea: seaView(r),
    pass: isFun(match.game) && match.status !== "done" ? await playPass(userId, now) : null,
  };
}

/** One match as its player sees it, without the other's secrets; null for anyone else. */
export async function getMatch(userId: string, id: string, now = new Date()): Promise<MatchView | null> {
  const [r] = await rowsOf(userId, now, id);
  return r ? viewOf(userId, r, now) : null;
}

/** The match after this pupil's action, or why it doesn't count. */
function apply({ match, state, seat, iStarted }: Row, action: MatchAction): Pick<Row["match"], "status" | "state"> | null {
  if (action.do === "accept") return match.status === "invited" && !iStarted ? { status: "playing", state } : null;
  if (match.status !== "playing") return null;
  let next: State | null = null;
  if (action.do === "move") next = withMove(match.game, state, seat, action.move);
  else if (action.do === "resign") next = { ...state, resigned: seat };
  else if (action.do === "draw") {
    if (match.game === "chess" && state.draw !== seat) next = { ...state, draw: state.draw === undefined ? seat : "agreed" };
  } else if (state.fleets && !state.fleets[seat] && validFleet(action.ships)) {
    next = { ...state, fleets: seat === 0 ? [action.ships, state.fleets[1]] : [state.fleets[0], action.ships] };
  }
  return next && { status: outcomeOf(match.game, next) ? "done" : "playing", state: next };
}

export async function actMatch(userId: string, id: string, action: MatchAction, now = new Date()): Promise<{ view: MatchView } | { error: "gone" | "locked" | "refused" }> {
  const [r] = await rowsOf(userId, now, id);
  if (!r) return { error: "gone" };
  // Giving up is always possible; anything else in an entertainment game comes after the day's learning.
  if (action.do !== "resign" && (await locked(userId, r.match.game, now))) return { error: "locked" };
  const next = apply(r, action);
  if (!next) return { error: "refused" };
  const db = await getDb();
  const set = { ...next, version: r.match.version + 1, updatedAt: now.toISOString() };
  // Only over the state it was read with, so two moves at the same moment can't both count.
  const res = await db.update(m).set(set).where(and(eq(m.id, id), eq(m.version, r.match.version))).run();
  if (!res.rowsAffected) {
    // Placing ships and giving up don't depend on what the other one just did; each player does them once.
    return action.do === "fleet" || action.do === "resign" ? actMatch(userId, id, action, now) : { error: "refused" };
  }
  return { view: await viewOf(userId, { ...r, match: { ...r.match, ...set }, state: next.state }, now) };
}
