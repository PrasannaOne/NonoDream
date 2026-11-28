
import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePuzzle, solveLogically } from '../web-port/puzzle-engine.js';
import { countSolutionsIndependently, countSolutionsIndependentlyDetailed } from '../benchmarks/independent-row-mask-oracle.js';

test('independent row-mask oracle differentially verifies seeded generated puzzles', () => {
  const cases = [];
  for (const size of [5, 6, 7]) {
    for (let sample = 0; sample < 20; sample++) {
      const puzzle = generatePuzzle({
        level: sample + 1,
        seed: `nonodream-v1-8-oracle-${size}-${sample}`,
        size,
        maxAttempts: 500,
        includeSolverTrace: true
      });
      const exactCount = countSolutionsIndependently(puzzle.clues, size, size, 2);
      assert.equal(exactCount, 1, `independent uniqueness failure at ${size}x${size}, sample ${sample}`);
      const solved = solveLogically(puzzle.clues, size, size, {
        includeTrace: true,
        allowContradictionProof: true,
        maxContradictionProbes: 16,
        maxForcingPairProbes: 3,
        maxLinePatternProbes: 16,
        maxLinePatternDepth: 2,
        maxPairedLineChecks: 5000
      });
      assert.equal(solved.solved, true, `production solver stalled at ${size}x${size}, sample ${sample}`);
      assert.deepEqual(solved.board, puzzle.solution, `production solver disagreed with generator at ${size}x${size}, sample ${sample}`);
      cases.push(`${size}:${sample}`);
    }
  }
  assert.equal(cases.length, 60);
});


test('independent oracle verifies 8x8 through 10x10 with strict per-case node budgets', { timeout: 30000 }, () => {
  let cases = 0;
  for (const size of [8, 9, 10]) {
    for (let sample = 0; sample < 12; sample++) {
      const puzzle = generatePuzzle({
        level: sample + 1,
        seed: `nonodream-v1-9-oracle-${size}-${String(sample).padStart(4, '0')}`,
        size,
        maxAttempts: 1200,
        includeSolverTrace: true
      });
      const exact = countSolutionsIndependentlyDetailed(puzzle.clues, size, size, 2, 2_000_000);
      assert.equal(exact.exhausted, false, `${size}x${size} oracle budget exhausted at sample ${sample}`);
      assert.equal(exact.count, 1, `${size}x${size} independent uniqueness at sample ${sample}`);
      const solved = solveLogically(puzzle.clues, size, size, {
        includeTrace: true,
        allowContradictionProof: true,
        maxContradictionProbes: 16,
        maxForcingPairProbes: 3,
        maxLinePatternProbes: 16,
        maxLinePatternDepth: 2,
        maxPairedLineChecks: 5000
      });
      assert.equal(solved.solved, true, `${size}x${size} production solver at sample ${sample}`);
      assert.deepEqual(solved.board, puzzle.solution, `${size}x${size} generated-solution agreement at sample ${sample}`);
      cases++;
    }
  }
  assert.equal(cases, 36);
});

test('independent oracle reports bounded-out separately from a proven solution count', () => {
  const puzzle = generatePuzzle({ size: 10, level: 4, seed: 'nonodream-v1-9-budget-fixture', maxAttempts: 1200 });
  const bounded = countSolutionsIndependentlyDetailed(puzzle.clues, 10, 10, 2, 1);
  assert.equal(bounded.exhausted, true);
  assert.equal(bounded.complete, false);
  assert.ok(bounded.nodes <= 1);
});


test('independent row-mask oracle extends exact differential checks through 15x15', { timeout: 120000 }, () => {
  let cases = 0;
  let totalNodes = 0;
  const nodeBudget = 5_000_000;
  for (const size of [11, 12, 13, 14, 15]) {
    for (let sample = 0; sample < 6; sample++) {
      const puzzle = generatePuzzle({
        level: (sample % 5) + 1,
        seed: `nonodream-v1-10-oracle-${size}-${String(sample).padStart(4, '0')}`,
        size,
        maxAttempts: 1800,
        includeSolverTrace: true
      });
      const exact = countSolutionsIndependentlyDetailed(puzzle.clues, size, size, 2, nodeBudget);
      assert.equal(exact.exhausted, false, `${size}x${size} oracle budget exhausted at sample ${sample}; nodes=${exact.nodes}`);
      assert.equal(exact.count, 1, `${size}x${size} independent uniqueness at sample ${sample}`);
      const solved = solveLogically(puzzle.clues, size, size, {
        includeTrace: true,
        allowContradictionProof: true,
        maxContradictionProbes: 16,
        maxForcingPairProbes: 3,
        maxLinePatternProbes: 16,
        maxLinePatternDepth: 2,
        maxPairedLineChecks: 5000
      });
      assert.equal(solved.solved, true, `${size}x${size} production solver at sample ${sample}`);
      assert.deepEqual(solved.board, puzzle.solution, `${size}x${size} generated-solution agreement at sample ${sample}`);
      totalNodes += exact.nodes;
      cases++;
    }
  }
  assert.equal(cases, 30);
  assert.ok(totalNodes > 0);
});


test('independent oracle chooses the lower-branching orientation without changing exact counts', () => {
  const clues = {
    rows: [[1, 1], [2, 1], [1, 1], [1, 2], [1, 1]],
    columns: [[1, 1], [1, 2], [1], [1, 2], [3]]
  };
  const exact = countSolutionsIndependentlyDetailed(clues, 5, 5, 2, 100_000);
  assert.equal(exact.orientation, 'columns');
  assert.equal(exact.exhausted, false);
  assert.equal(exact.complete, true);
  assert.equal(exact.count, 1);
});
