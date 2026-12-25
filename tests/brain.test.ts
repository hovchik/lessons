import { test } from "node:test";
import assert from "node:assert/strict";
import { LEVELS, levelFor, type Level } from "../src/lib/brain";
import { CODE, cleanGuess, makeCode, scoreGuess } from "../src/lib/brain/code";
import { canMove, HANOI_DISCS, isMoved, leastMoves, moveDisc, startPegs, type Pegs } from "../src/lib/brain/hanoi";
import { computerMove, makeNim, nimSum, takeStones, winningMove } from "../src/lib/brain/nim";
import { clueOf, cluesOf, makeNonogram, NONOGRAM, solveByLines, type Clues } from "../src/lib/brain/nonogram";
import { boxOf, conflicts, makeSudoku, nextStep, SUDOKU } from "../src/lib/brain/sudoku";
import { calculate, makeTarget, solveTarget, TARGET } from "../src/lib/brain/target";
import { rat, seeded } from "../src/lib/calc";

const SEEDS = Array.from({ length: 40 }, (_, i) => i + 1);

/** Plain backtracking, on purpose not the solver the generator uses. Stops at two. */
function countSudoku(level: Level, grid: number[]): number {
  const { n } = SUDOKU[level];
  let best = -1;
  let fits: number[] = [];
  for (let c = 0; c < grid.length; c++) {
    if (grid[c]) continue;
    const free = Array.from({ length: n }, (_, i) => i + 1).filter(
      (v) => !grid.some((x, d) => x === v && (d % n === c % n || Math.floor(d / n) === Math.floor(c / n) || boxOf(level, d) === boxOf(level, c))),
    );
    if (best < 0 || free.length < fits.length) [best, fits] = [c, free];
  }
  if (best < 0) return 1;
  let total = 0;
  for (const v of fits) {
    total += countSudoku(level, grid.map((x, c) => (c === best ? v : x)));
    if (total > 1) break;
  }
  return total;
}

test("sudoku: valid, one solution, and every hint is right to the end", () => {
  for (const level of LEVELS) {
    for (const seed of SEEDS.slice(0, 15)) {
      const { puzzle, solution } = makeSudoku(level, seeded(seed));
      assert.ok(!solution.includes(0) && conflicts(level, solution).size === 0, "a full valid grid");
      assert.ok(puzzle.every((v, i) => !v || v === solution[i]));
      assert.ok(puzzle.filter(Boolean).length <= SUDOKU[level].givens + 4, `${level} ${seed}: enough empty cells`);
      assert.equal(countSudoku(level, puzzle), 1, `${level} ${seed}`);
      const grid = [...puzzle];
      while (grid.includes(0)) {
        const hint = nextStep(level, grid);
        assert.ok(hint, `${level} ${seed}: always a next step`);
        assert.equal(hint.value, solution[hint.cell]);
        assert.ok(!hint.unit || hint.unit.cells.includes(hint.cell));
        grid[hint.cell] = hint.value;
      }
    }
  }
  assert.deepEqual([...conflicts("easy", [1, 0, 0, 1, ...Array(12).fill(0)])], [0, 3]);
});

test("code breaker: different digits, honest scoring", () => {
  for (const level of LEVELS) {
    for (const seed of SEEDS) {
      const code = makeCode(level, seeded(seed));
      assert.equal(code.length, CODE[level].places);
      assert.equal(cleanGuess(level, code), code);
    }
  }
  assert.deepEqual(scoreGuess("1234", "1243"), { placed: 2, moved: 2 });
  assert.deepEqual(scoreGuess("1234", "5678"), { placed: 0, moved: 0 });
  assert.equal(cleanGuess("easy", "11a9254"), "125");
});

function countNonograms({ rows, cols }: Clues): number {
  const n = rows.length;
  const lines = Array.from({ length: 1 << n }, (_, m) => Array.from({ length: n }, (_, i) => !!(m & (1 << i))));
  const options = rows.map((r) => lines.filter((l) => clueOf(l).join() === r.join()));
  const go = (picked: boolean[][]): number => {
    if (picked.length === n) return cluesOf(picked.flat(), n).cols.join("|") === cols.join("|") ? 1 : 0;
    return options[picked.length].reduce((sum, l) => sum + go([...picked, l]), 0);
  };
  return go([]);
}

test("nonogram: line logic alone finds the one picture", () => {
  for (const level of LEVELS) {
    for (const seed of SEEDS) {
      const { clues, solution } = makeNonogram(level, seeded(seed));
      assert.deepEqual(solveByLines(clues), solution);
      const share = solution.filter(Boolean).length / NONOGRAM[level] ** 2;
      assert.ok(share > 0.2 && share < 0.9, `${level} ${seed}: ${share}`);
      if (level === "easy") assert.equal(countNonograms(clues), 1);
    }
  }
  assert.deepEqual(clueOf([true, true, false, true]), [2, 1]);
  assert.deepEqual(clueOf([false]), [0]);
});

test("hanoi: only smaller on bigger, and 2^n − 1 moves are enough", () => {
  assert.ok(!canMove([[3], [1], [2]], 0, 1) && canMove([[3], [1], [2]], 1, 0));
  assert.ok(!canMove([[], [1], []], 0, 1) && !canMove([[1], [], []], 0, 0));
  const stuck: Pegs = [[3], [1], [2]];
  assert.equal(moveDisc(stuck, 0, 1), stuck);
  for (const discs of HANOI_DISCS) {
    let pegs = startPegs(discs);
    let moves = 0;
    const carry = (k: number, from: number, to: number) => {
      if (!k) return;
      const spare = 3 - from - to;
      carry(k - 1, from, spare);
      assert.ok(canMove(pegs, from, to));
      pegs = moveDisc(pegs, from, to);
      moves++;
      carry(k - 1, spare, to);
    };
    carry(discs, 0, 2);
    assert.ok(isMoved(pegs));
    assert.equal(moves, leastMoves(discs));
  }
});

test("nim: the winning move exists exactly when the position can be won", () => {
  // The truth by exhaustive search, for every position with up to four piles of up to seven.
  const memo = new Map<string, boolean>();
  const wins = (piles: number[]): boolean => {
    const key = [...piles].sort().join();
    let w = memo.get(key);
    if (w === undefined) {
      w = piles.some((p, pile) => Array.from({ length: p }, (_, i) => i + 1).some((take) => !wins(takeStones(piles, { pile, take }))));
      memo.set(key, w);
    }
    return w;
  };
  for (let k = 0; k < 8 ** 4; k++) {
    const piles = [k & 7, (k >> 3) & 7, (k >> 6) & 7, k >> 9];
    const move = winningMove(piles);
    assert.equal(!!move, wins(piles), piles.join());
    if (move) {
      assert.ok(move.take >= 1 && move.take <= piles[move.pile]);
      assert.ok(!wins(takeStones(piles, move)), piles.join());
      assert.deepEqual(computerMove(piles, "hard", () => 0.99), move);
    }
  }
});

test("nim: the pupil can always win from the start, and every computer move is legal", () => {
  for (const level of LEVELS) {
    for (const seed of SEEDS) {
      const rng = seeded(seed);
      let piles = makeNim(level, rng);
      assert.notEqual(nimSum(piles), 0);
      for (;;) {
        piles = takeStones(piles, winningMove(piles)!);
        if (!piles.some(Boolean)) break;
        const move = computerMove(piles, level, rng);
        assert.ok(move.take >= 1 && move.take <= piles[move.pile]);
        piles = takeStones(piles, move);
        assert.ok(piles.some(Boolean), "the computer never gets the last stone");
      }
    }
  }
});

test("make the target: always solvable, and the shown solution is right", () => {
  for (const level of LEVELS) {
    for (const seed of SEEDS) {
      const { nums, target, solution } = makeTarget(level, seeded(seed));
      assert.equal(target, TARGET[level].target);
      assert.deepEqual(solution.match(/\d+/g)!.map(Number).sort(), [...nums].sort());
      const value = Function(`return ${solution.replaceAll("−", "-").replaceAll("×", "*").replaceAll("÷", "/")}`)() as number;
      assert.ok(Math.abs(value - target) < 1e-9, solution);
      if (level === "easy") assert.doesNotMatch(solution, /[×÷]/);
      if (level === "hard") assert.match(solution, /[×÷]/);
    }
  }
  // The classic that needs a fraction: 8 ÷ (3 − 8 ÷ 3).
  assert.equal(solveTarget([3, 3, 8, 8], 24, { whole: true }), null);
  assert.ok(solveTarget([3, 3, 8, 8], 24));
  assert.equal(solveTarget([1, 1, 1, 1], 24), null);
  assert.equal(calculate(rat(1), "÷", rat(0)), null);
});

test("levels follow the grade, and puzzles are made quickly", () => {
  assert.deepEqual([null, 1, 5, 12].map(levelFor), ["easy", "easy", "middle", "hard"]);
  for (const make of [makeSudoku, makeNonogram, makeTarget]) {
    make("hard", seeded(0)); // warm up
    const times = SEEDS.map((s) => {
      const t = performance.now();
      make("hard", seeded(s));
      return performance.now() - t;
    }).sort((a, b) => a - b);
    console.log(make.name, "median", times[20].toFixed(1), "max", times[39].toFixed(1));
    assert.ok(times[20] < 60, `${make.name}: ${times[20]} ms`);
  }
});
