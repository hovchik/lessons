import { test } from "node:test";
import assert from "node:assert/strict";
import { collide, gauss, stepGas, stepWater, type Mol } from "../src/components/sim/molecules";

const box = { x0: 0, x1: 200, y0: 0, y1: 170 };
const mol = (x: number, y: number, vx = 0, vy = 0, m = 1): Mol => ({ x, y, vx, vy, m, r: 6, c: 0, a: 0, w: 0, hx: x, hy: y });
const energy = (ps: Mol[]) => ps.reduce((e, p) => e + (p.m * (p.vx ** 2 + p.vy ** 2)) / 2, 0);

test("a collision keeps momentum and energy, for unequal masses too", () => {
  const ps = [mol(50, 50, 40, 10), mol(60, 53, -30, 0, 20)];
  const e = energy(ps), px = ps[0].vx + 20 * ps[1].vx, py = ps[0].vy + 20 * ps[1].vy;
  collide(ps);
  assert.ok(ps[0].vx < 0, "the light one bounces back");
  assert.ok(Math.abs(energy(ps) - e) < 1e-6);
  assert.ok(Math.abs(ps[0].vx + 20 * ps[1].vx - px) < 1e-9 && Math.abs(ps[0].vy + 20 * ps[1].vy - py) < 1e-9);
});

test("a gas reaches the speed of its temperature and stays in the vessel", () => {
  const ps = Array.from({ length: 40 }, (_, i) => mol(20 + (i % 8) * 20, 20 + Math.floor(i / 8) * 25, gauss() * 20, gauss() * 20));
  for (let i = 0; i < 300; i++) stepGas(ps, 1 / 60, 90, () => box);
  assert.ok(Math.abs(Math.sqrt((2 * energy(ps)) / 40) - 90) < 5);
  for (const p of ps) assert.ok(p.x >= 0 && p.x <= 200 && p.y >= 0 && p.y <= 170);
});

test("ice keeps its lattice, water makes a pool, steam fills the vessel", () => {
  const ps = Array.from({ length: 35 }, (_, i) => mol(55 + (i % 7) * 14.5 + (Math.floor(i / 7) % 2) * 7, 160 - Math.floor(i / 7) * 13));
  const run = (phase: "solid" | "liquid" | "vapour", kT: number) => { for (let i = 0; i < 360; i++) stepWater(ps, 1 / 60, phase, kT, box); };
  const top = () => Math.min(...ps.map((p) => p.y));
  run("solid", 200);
  assert.ok(ps.every((p) => Math.hypot(p.x - p.hx!, p.y - p.hy!) < 7));
  run("liquid", 1300);
  assert.ok(ps.filter((p) => p.y > 85).length >= 30, "the pool lies at the bottom");
  run("vapour", 9000);
  assert.ok(top() < 60, "steam rises to the top");
  assert.ok(ps.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y)));
});
