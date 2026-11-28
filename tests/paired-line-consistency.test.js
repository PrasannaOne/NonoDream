import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';

const pairedFixture = {
  solution: [
    [false, false, false, true, true],
    [false, true, false, false, true],
    [false, false, false, false, true],
    [false, true, true, false, true],
    [true, false, true, false, false]
  ]
};

const baseOptions = {
  maxContradictionProbes: 0,
  maxForcingPairProbes: 0,
  maxLinePatternProbes: 0
};

test('paired-line check budgets are strict and partial work never becomes a false deduction', () => {
  const clues = calculateClues(pairedFixture.solution);
  const noBudget = solveLogically(clues, 5, 5, { ...baseOptions, maxPairedLineChecks: 0 });
  const tinyBudget = solveLogically(clues, 5, 5, { ...baseOptions, maxPairedLineChecks: 1, includeTrace: true });
  assert.equal(noBudget.status, 'stalled');
  assert.equal(tinyBudget.status, 'stalled');
  assert.equal(tinyBudget.solved, false);
  assert.equal(tinyBudget.pairedLineChecks, 1);
  assert.equal(tinyBudget.pairedLinePatternRemovals, 0);
});

test('paired-line proof is repeatable and respects the configured probe ceiling', () => {
  const clues = calculateClues(pairedFixture.solution);
  const a = solveLogically(clues, 5, 5, { ...baseOptions, maxPairedLineChecks: 40, includeTrace: true });
  const b = solveLogically(clues, 5, 5, { ...baseOptions, maxPairedLineChecks: 40, includeTrace: true });
  assert.equal(a.pairedLineChecks, 40);
  assert.equal(a.pairedLineChecks, b.pairedLineChecks);
  assert.deepEqual(a.board, b.board);
  assert.ok(a.solved);
  assert.deepEqual(a.board, pairedFixture.solution);
});

test('bounded paired-line propagation never contradicts or solves a different seeded solution', { timeout: 30000 }, () => {
  const rng = createRng('paired-line-soundness-fuzz-v1');
  let solvedCount = 0;
  for (let sample = 0; sample < 360; sample++) {
    const size = 5 + (sample % 6);
    const density = 0.30 + rng() * 0.40;
    const solution = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => rng() < density)
    );
    const clues = calculateClues(solution);
    const budget = [1, 8, 32, 100, 500, 1500][sample % 6];
    const result = solveLogically(clues, size, size, {
      ...baseOptions,
      maxPairedLineChecks: budget
    });
    assert.notEqual(result.status, 'contradiction', `sample ${sample} (${size}x${size})`);
    assert.ok(result.pairedLineChecks <= budget, `sample ${sample} exceeded budget`);
    if (result.solved) {
      solvedCount++;
      assert.deepEqual(result.board, solution, `sample ${sample} returned a different solution`);
    }
  }
  assert.ok(solvedCount > 0, 'fuzz corpus should include some completed boards');
});
