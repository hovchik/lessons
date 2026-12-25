import assert from "node:assert/strict";
import { test } from "node:test";
import * as React from "react";
import { SimReport } from "../src/components/sim/kit";
import { checkSimBlocks } from "../src/components/sim/validate";
import { courses } from "../src/content";
import { MISSIONS, missionById, type SimValues } from "../src/content/missions";
import { subjects } from "../src/content/subjects";
import { parseArtSpec } from "../src/lib/art/spec";

/* A tiny React without a browser: it runs a real widget, lets the test use its real buttons and
   sliders (limits and steps included) and collects what the widget reports to the mission. */

type El = { type: unknown; props: Record<string, unknown> & { children?: unknown } };
type Host = { type: string; props: El["props"]; text: string };
type Cell = { v?: unknown; deps?: unknown[] };
(globalThis as { React?: unknown }).React = React; // tsx compiles JSX to React.createElement
globalThis.requestAnimationFrame ??= () => 0; // nothing needs to move here
globalThis.cancelAnimationFrame ??= () => {};
const internals = (React as unknown as Record<string, { H: unknown }>).__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

async function open(sim: string) {
  const spec = parseArtSpec(sim);
  const Widget = (await import(`../src/components/sim/widgets/${spec.widget}.tsx`)).default;
  const cells = new Map<string, Cell[]>();
  let hosts: Host[] = [], dirty = true, effects: Array<() => void> = [], values: SimValues = {};
  const run = (path: string, call: () => unknown) => {
    const mine = cells.get(path) ?? cells.set(path, []).get(path)!;
    let i = 0;
    const same = (a?: unknown[], b?: unknown[]) => !!a && !!b && a.every((x, k) => Object.is(x, b[k]));
    const cell = (init: () => unknown) => { const k = i++; return (mine[k] ??= { v: init() }); };
    const memo = (f: () => unknown, deps?: unknown[]) => { const c = cell(() => undefined); if (!same(c.deps, deps)) { c.v = f(); c.deps = deps; } return c.v; };
    const effect = (f: () => void, deps?: unknown[]) => { const c = cell(() => undefined); if (!same(c.deps, deps)) { c.deps = deps; effects.push(f); } };
    internals.H = {
      useState(init: unknown) {
        const c = cell(() => (typeof init === "function" ? init() : init));
        return [c.v, (n: unknown) => { const v = typeof n === "function" ? n(c.v) : n; if (!Object.is(v, c.v)) { c.v = v; dirty = true; } }];
      },
      useRef: (v: unknown) => cell(() => ({ current: v })).v,
      useMemo: memo,
      useCallback: (f: unknown, deps?: unknown[]) => memo(() => f, deps),
      useEffect: effect,
      useLayoutEffect: effect,
      useContext: (c: unknown) => (c === SimReport ? (v: SimValues) => { values = v; } : (c as { _currentValue: unknown })._currentValue),
    };
    const out = call();
    internals.H = null;
    return out;
  };
  const walk = (node: unknown, path: string): string => {
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map((n, k) => walk(n, `${path}.${k}`)).join("");
    if (!node || typeof node !== "object") return "";
    const { type, props } = node as El;
    if (typeof type === "function") return type.name === "ArtText" ? "" : walk(run(path, () => type(props)), `${path}>${type.name}`);
    if (typeof type !== "string" && typeof type !== "symbol") return ""; // icons
    const text = walk(props.children, `${path}/`);
    if (typeof type === "string") hosts.push({ type, props, text });
    return text;
  };
  const draw = () => {
    for (let n = 0; dirty; n++) {
      assert.ok(n < 50, `${sim}: never settles`);
      dirty = false; hosts = []; effects = [];
      walk({ type: Widget, props: { spec, lang: "en" } }, "");
      effects.forEach((f) => f());
    }
  };
  draw();
  return {
    values: () => values,
    /** Clicks or taps whatever carries this name, as many times as asked; `nth` picks among twins. */
    press(name: string, times = 1, nth = 0) {
      for (let n = 0; n < times; n++) {
        const h = hosts.filter((x) => (x.props.onClick ?? x.props.onPointerDown) && ((x.props["aria-label"] ?? x.text) as string).trim() === name)[nth];
        assert.ok(h, `${sim}: nothing named "${name}" in ${hosts.filter((x) => x.props.onClick ?? x.props.onPointerDown).map((x) => x.props["aria-label"] ?? x.text).join(" | ")}`);
        assert.ok(!h.props.disabled, `${sim}: "${name}" is disabled`);
        ((h.props.onClick ?? h.props.onPointerDown) as (e: object) => void)({});
        draw();
      }
    },
    /** Moves the slider whose label starts with this name to a value it can really stand on. */
    slide(name: string, to: number, nth = 0) {
      const label = hosts.filter((x) => x.type === "label" && x.text.startsWith(name))[nth];
      assert.ok(label, `${sim}: no slider "${name}" in ${hosts.filter((x) => x.type === "label").map((x) => x.text).join(" | ")}`);
      const p = hosts.slice(0, hosts.indexOf(label)).findLast((x) => x.type === "input")!.props as { min: number; max: number; step: number; onChange: (e: object) => void };
      const steps = (to - p.min) / p.step;
      assert.ok(to >= p.min && to <= p.max && Math.abs(steps - Math.round(steps)) < 1e-9, `${sim}: "${name}" cannot stand on ${to}`);
      p.onChange({ target: { value: String(to) } });
      draw();
    },
  };
}
type Sim = Awaited<ReturnType<typeof open>>;

/** One way to win each mission for grades 1–7, played on the real simulation. */
const PLAY: Record<string, (s: Sim) => void> = {
  "same-twice-fourteen": (s) => { s.press("More: First number", 2); s.press("Less: Second number"); },
  "three-more-nine-all": (s) => { s.press("More: Top row", 2); s.press("Less: Bottom row", 3); },
  "twenty-with-one-ten": (s) => s.press("More: Ones", 6),
  "three-hours-later": (s) => s.press("More: Hours", 3),
  "frog-lands-on-eight": (s) => { s.press("More: Start", 2); s.press("More: Jump", 5); },
  "little-bird-sound": (s) => { s.slide("Pitch", 5); s.slide("Loudness", 1); },
  "eighteen-in-rows": (s) => { s.press("More: Rows", 4); s.press("Less: In a row", 4); },
  "square-fence-twenty": (s) => { s.press("Less: Length"); s.press("More: Width", 3); },
  "train-arrives": (s) => { s.press("More: Hours"); s.press("Less: Minutes", 8); },
  "box-all-alone": (s) => { s.press("Take 6 off both sides"); s.slide("Try a value of x", 8); },
  "knight-four-pawns": (s) => ["c3", "e4", "d6", "f5"].forEach((q) => s.press(q)),
  "shortest-fence": (s) => { s.press("More: Length", 2); s.press("More: Width"); },
  "four-each-three-left": (s) => { s.slide("Objects", 19); s.press("Deal all"); },
  "two-hundreds-only": (s) => { s.press("Less: Hundreds"); s.press("More: Tens", 6); s.press("Less: Ones", 2); },
  "equal-slices": (s) => { s.press("More: Denominator", 1, 1); s.press("More: Second fraction: Numerator"); },
  "two-rooks-mate": (s) => { s.press("b1"); s.press("b8"); },
  "meet-in-three-hours": (s) => { s.slide("Speed of the second", 18); s.slide("Time", 3); },
  "box-of-thirty-six": (s) => { s.press("Less: Length"); s.press("More: Height", 2); },
  "nine-of-twenty-four": (s) => { s.press("More: Denominator", 6); s.press("More: Numerator", 2); },
  "uneven-seesaw": (s) => { s.slide("arm", 2, 0); s.slide("arm", 4, 1); },
  "longest-map-path": (s) => { s.press("1 : 25,000"); s.slide("On the map", 12); },
  "one-whole-pie": (s) => { s.press("More: Denominator", 2, 1); s.press("More: Second fraction: Numerator", 3); },
  "discount-forty-five": (s) => s.slide("The number", 300),
  "average-without-eight": (s) => { s.slide("Mark 1", 7); s.slide("Mark 4", 9); },
  "cat-draws-octagon": (s) => { s.slide("Repeat", 8); s.slide("Turn, degrees", 45); s.slide("Steps", 70); },
  "iron-floats": (s) => { s.press("iron"); s.press("mercury"); },
  "fifth-from-elsewhere": (s) => { s.press("A"); s.press("Move the lower note"); s.press("D"); },
  "three-lamps-most": (s) => { s.press("All off"); s.press("01282⁷"); s.press("0642⁶"); s.press("0322⁵"); },
  "grey-light": (s) => { s.slide("Red", 150); s.slide("Green", 150); s.slide("Blue", 152); },
  "down-to-minus-five": (s) => s.press("Less: b", 12),
  "sixty-km-in-time": (s) => { s.slide("Speed", 24); s.slide("Time", 2.5); },
  "thrifty-magnet": (s) => { s.press("Iron core"); s.slide("Turns", 20); s.slide("Current I", 0.5); },
  "square-sixty-four": (s) => { s.press("More: a", 2); s.press("More: b"); },
  "median-stays-five": (s) => [5, 5, 5, 10, 10].forEach((v, k) => s.slide(`Mark ${k + 1}`, v)),
  "tug-of-war": (s) => { s.slide("F₁", 50); s.slide("Angle", 180); },
  "quarter-of-the-force": (s) => { s.press("Block and tackle"); s.slide("Load P", 400); s.slide("Lift the load by", 30); },
};

test("the missions keep their old ids, and every one is complete and leads to a real lesson", () => {
  assert.equal(new Set(MISSIONS.map((m) => m.id)).size, MISSIONS.length);
  for (const id of ["lever-one-for-three", "ohm-half-amp", "parallel-three-ohms", "lens-twice", "pendulum-second", "carts-stop", "satellite-circle", "cannon-over-the-wall", "ten-percent", "neutral-point", "blast-furnace"]) assert.ok(missionById(id), id);
  for (const m of MISSIONS) {
    for (const l of ["en", "hy", "ru"] as const) for (const k of ["title", "task", "hint", "why"] as const) assert.ok(m[k][l].trim(), `${m.id} ${k} ${l}`);
    for (const k of ["title", "task", "hint", "why"] as const) assert.doesNotMatch(m[k].hy, /[Ѐ-ӿ]|[Ա-և][a-zA-Z]|[a-zA-Z][Ա-և]/, `${m.id} ${k}: a foreign letter in Armenian`);
    assert.ok(subjects.some((s) => s.id === m.subject), `${m.id}: ${m.subject}`);
    const course = courses.find((c) => c.subject === m.subject && c.grade === m.grade);
    assert.ok(course?.units.some((u) => u.lessons.some((x) => x.slug === m.lesson)), `${m.id}: no lesson ${m.subject} ${m.grade} ${m.lesson}`);
    assert.deepEqual(checkSimBlocks(`~~~sim\n${m.sim}\n~~~\n`), [], m.id);
  }
});

test("grades 1 to 7 have at least four missions each, in grade order", () => {
  for (let g = 1; g <= 7; g++) assert.ok(MISSIONS.filter((m) => m.grade === g).length >= 4, `grade ${g}`);
  assert.deepEqual(MISSIONS.map((m) => m.grade), MISSIONS.map((m) => m.grade).sort((a, b) => a - b));
});

test("no mission is solved at the start, and nothing reported solves nothing", async () => {
  for (const m of MISSIONS) {
    const s = await open(m.sim);
    assert.ok(Object.keys(s.values()).length, `${m.id}: the simulation reports nothing`);
    assert.equal(m.solved(s.values()), false, `${m.id}: solved at the start`);
    assert.equal(m.solved({}), false, m.id);
  }
});

test("every new mission can be won with the simulation's own controls", async () => {
  const old = MISSIONS.slice(MISSIONS.findIndex((m) => m.id === "lever-one-for-three")).map((m) => m.id);
  assert.deepEqual(Object.keys(PLAY).sort(), MISSIONS.map((m) => m.id).filter((id) => !old.includes(id)).sort());
  for (const [id, play] of Object.entries(PLAY)) {
    const m = missionById(id)!, s = await open(m.sim);
    play(s);
    assert.equal(m.solved(s.values()), true, `${id}: ${JSON.stringify(s.values())}`);
  }
});

test("a near miss or a shortcut does not win", async () => {
  const no: Record<string, (s: Sim) => void> = {
    "twenty-with-one-ten": (s) => { s.press("More: Ones", 6); s.press("Swap 10 ones for 1 ten"); },
    "eighteen-in-rows": (s) => { s.press("More: Rows"); s.press("Less: In a row"); }, // 3 rows of 6
    "four-each-three-left": (s) => s.slide("Objects", 19), // not dealt out yet
    "equal-slices": (s) => { s.press("Less: First fraction: Numerator"); s.press("Less: Second fraction: Numerator"); },
    "two-rooks-mate": (s) => { s.press("a7"); s.press("a8"); },
    "knight-four-pawns": (s) => ["c3", "b1", "c3", "e4", "d6", "f5"].forEach((q) => s.press(q)),
    "meet-in-three-hours": (s) => { s.slide("Speed of the first", 18); s.slide("Speed of the second", 12); s.slide("Time", 3); },
    "cat-draws-octagon": (s) => { s.slide("Repeat", 8); s.slide("Turn, degrees", 45); }, // off the stage
    "median-stays-five": (s) => { [5, 5, 5, 8, 10].forEach((v, k) => s.slide(`Mark ${k + 1}`, v)); s.press("Typo: 100 instead of the last mark"); },
    "thrifty-magnet": (s) => { s.press("Iron core"); s.slide("Turns", 20); },
    "quarter-of-the-force": (s) => { s.press("Block and tackle"); s.slide("Load P", 400); s.slide("Lift the load by", 30); s.press("Real pulleys (weight and friction)"); },
  };
  for (const [id, play] of Object.entries(no)) {
    const m = missionById(id)!, s = await open(m.sim);
    play(s);
    assert.equal(m.solved(s.values()), false, `${id}: ${JSON.stringify(s.values())}`);
  }
});
