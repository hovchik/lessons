import type { Seat } from "./index";

/** Sea battle on a 10×10 board. Cells are numbered row by row from the top left: 0 = A1, 99 = J10. */
export const SEA = 10;
/** The lengths of the ten ships. */
export const FLEET = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1] as const;
/** A ship's top left cell, its length, and whether it goes down instead of right. */
export type Ship = { at: number; len: number; down: boolean };

export const shipCells = (s: Ship) => Array.from({ length: s.len }, (_, i) => s.at + i * (s.down ? SEA : 1));

/** Whether the ship is on the board and touches none of the others, not even at a corner. */
export function fits(ship: Ship, others: readonly Ship[]): boolean {
  const c = ship.at % SEA, r = Math.floor(ship.at / SEA);
  if (ship.at < 0 || r >= SEA || (ship.down ? r : c) + ship.len > SEA) return false;
  const cells = shipCells(ship);
  return others.every((o) => shipCells(o).every((a) => cells.every((b) => Math.abs((a % SEA) - (b % SEA)) > 1 || Math.abs(Math.floor(a / SEA) - Math.floor(b / SEA)) > 1)));
}

export const validFleet = (ships: readonly Ship[]) =>
  ships.map((s) => s.len).sort((a, b) => b - a).join() === FLEET.join() && ships.every((s, i) => fits(s, ships.slice(0, i)));

export function randomFleet(): Ship[] {
  for (;;) {
    const ships: Ship[] = [];
    for (const len of FLEET) {
      const free = Array.from({ length: SEA * SEA * 2 }, (_, i) => ({ at: i >> 1, len, down: i % 2 === 1 })).filter((s) => fits(s, ships));
      if (free.length) ships.push(free[Math.floor(Math.random() * free.length)]);
    }
    if (ships.length === FLEET.length) return ships;
  }
}

/** Plays the shots in order: seat 0 begins, and a hit gives another shot. `shots[s]` are the shots of seat s. */
export function seaPlay(fleets: readonly [Ship[], Ship[]], moves: readonly number[]) {
  const cells = fleets.map((f) => new Set(f.flatMap(shipCells)));
  const shots: [number[], number[]] = [[], []];
  const isHit = (by: Seat, cell: number) => cells[1 - by].has(cell);
  let turn: Seat = 0, lastBy: Seat | null = null;
  for (const m of moves) {
    lastBy = turn;
    shots[turn].push(m);
    if (!isHit(turn, m)) turn = (1 - turn) as Seat;
  }
  const sunk = (s: Seat) => fleets[1 - s].filter((x) => shipCells(x).every((c) => shots[s].includes(c)));
  const won = ([0, 1] as const).find((s) => sunk(s).length === fleets[1 - s].length) ?? null;
  return { turn, lastBy, shots, isHit, sunk, won };
}
