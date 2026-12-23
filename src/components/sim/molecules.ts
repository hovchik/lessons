/** Molecules as physics: elastic collisions for gases, attraction and repulsion for ice and water. No React here, so it can be tested. */

export type Mol = { x: number; y: number; vx: number; vy: number; r: number; m: number; c: number; a: number; w: number; hx?: number; hy?: number };
export type Box = { x0: number; x1: number; y0: number; y1: number };

/** A normally distributed number (Box–Muller): molecule speeds come out as Maxwell's distribution. */
export const gauss = (rnd = Math.random) => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());

/** Keeps a molecule inside the box; returns how many walls it hit. */
export function bounce(p: Mol, b: Box) {
  let h = 0;
  if (p.x < b.x0 + p.r) { p.x = b.x0 + p.r; if (p.vx < 0) { p.vx = -p.vx; h++; } }
  if (p.x > b.x1 - p.r) { p.x = b.x1 - p.r; if (p.vx > 0) { p.vx = -p.vx; h++; } }
  if (p.y < b.y0 + p.r) { p.y = b.y0 + p.r; if (p.vy < 0) { p.vy = -p.vy; h++; } }
  if (p.y > b.y1 - p.r) { p.y = b.y1 - p.r; if (p.vy > 0) { p.vy = -p.vy; h++; } }
  return h;
}

/** Elastic collisions between all touching pairs: momentum and kinetic energy are kept. */
export function collide(ps: Mol[]) {
  for (let i = 0; i < ps.length; i++) {
    for (let j = i + 1; j < ps.length; j++) {
      const a = ps[i], b = ps[j];
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d === 0 || d >= a.r + b.r) continue;
      const nx = dx / d, ny = dy / d;
      const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      const M = a.m + b.m, over = a.r + b.r - d;
      a.x -= (nx * over * b.m) / M; a.y -= (ny * over * b.m) / M;
      b.x += (nx * over * a.m) / M; b.y += (ny * over * a.m) / M;
      if (v >= 0) continue; // already moving apart
      const k = (2 * v) / M;
      a.vx += k * b.m * nx; a.vy += k * b.m * ny;
      b.vx -= k * a.m * nx; b.vy -= k * a.m * ny;
    }
  }
}

/** Moves a gas by dt. `speed` is the root-mean-square speed its temperature asks for; `box` may differ per molecule. */
export function stepGas(ps: Mol[], dt: number, speed: number, box: (p: Mol) => Box) {
  let hits = 0;
  const n = Math.max(1, Math.ceil(dt / 0.01));
  for (let s = 0; s < n; s++) {
    for (const p of ps) {
      p.x += (p.vx * dt) / n;
      p.y += (p.vy * dt) / n;
      p.a += (p.w * dt) / n;
      hits += bounce(p, box(p));
    }
    collide(ps);
  }
  // The walls slowly bring the gas to their own temperature.
  const now = Math.sqrt(ps.reduce((e, p) => e + p.m * (p.vx ** 2 + p.vy ** 2), 0) / ps.reduce((e, p) => e + p.m, 0)) || 1;
  const k = 1 + (speed / now - 1) * Math.min(1, dt * 4);
  for (const p of ps) { p.vx *= k; p.vy *= k; }
  return hits;
}

const EPS = 3000, REST = 14.5; // depth of the attraction and the distance where it turns into repulsion

/** Water by the forces between its molecules, shaken by the heat of the vessel (Langevin dynamics). */
export function stepWater(ps: Mol[], dt: number, phase: "solid" | "liquid" | "vapour", kT: number, box: Box) {
  const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
  const drag = phase === "vapour" ? 0.8 : 3;
  const kick = Math.sqrt(2 * drag * kT * h);
  for (let s = 0; s < n; s++) {
    const f = ps.map((p) => (phase === "solid" ? { x: (p.hx! - p.x) * 60, y: (p.hy! - p.y) * 60 } : { x: 0, y: phase === "liquid" ? 140 : 0 }));
    for (let i = 0; i < ps.length; i++) {
      for (let j = i + 1; j < ps.length; j++) {
        const dx = ps[j].x - ps[i].x, dy = ps[j].y - ps[i].y, d = Math.max(REST * 0.75, Math.hypot(dx, dy));
        if (d > REST * 2.5) continue;
        const q = (REST / d) ** 6;
        const F = (12 * EPS * (q * q - q)) / d / d;
        f[i].x -= F * dx; f[i].y -= F * dy;
        f[j].x += F * dx; f[j].y += F * dy;
      }
    }
    ps.forEach((p, i) => {
      p.vx += f[i].x * h - drag * p.vx * h + kick * gauss();
      p.vy += f[i].y * h - drag * p.vy * h + kick * gauss();
      p.x += p.vx * h;
      p.y += p.vy * h;
      if (phase === "solid") p.a += -p.a * 4 * h + 0.25 * Math.sqrt(h) * gauss(); // held in the crystal, it only rocks
      else p.a += p.w * h * (phase === "vapour" ? 2 : 1);
      bounce(p, box);
    });
  }
}
