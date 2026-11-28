import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateClues,
  createRng,
  countSolutions,
  generatePuzzle,
  solveLogically,
  validateSolution,
  HUMAN_TECHNIQUE_CATALOGUE
} from '../web-port/puzzle-engine.js';
import { analyzePuzzleDifficulty } from '../web-port/difficulty-analyzer.js';

test('solution validator accepts 15x15 and rejects 16x16', () => {
  assert.equal(validateSolution(Array.from({ length: 15 }, () => Array(15).fill(false))), true);
  assert.equal(validateSolution(Array.from({ length: 16 }, () => Array(16).fill(false))), false);
});

test('solver emits named human-logic traces without changing its solving result', () => {
  const solution = [
    [true, true, false, false, true],
    [true, true, true, false, true],
    [false, true, true, true, false],
    [false, false, true, true, false],
    [true, false, false, true, true]
  ];
  const clues = calculateClues(solution);
  const basic = solveLogically(clues, 5, 5);
  const traced = solveLogically(clues, 5, 5, { includeTrace: true });
  assert.equal(traced.solved, basic.solved);
  assert.equal(traced.status, 'solved');
  assert.ok(Array.isArray(traced.trace));
  assert.ok(traced.trace.length > 0);
  assert.ok(traced.trace.every(step => ['single-line-pattern', 'line-overlap', 'single-cell-contradiction-proof', 'forcing-pair-proof', 'line-pattern-contradiction-proof', 'three-line-consistency', 'four-line-consistency', 'five-line-consistency', 'paired-line-consistency'].includes(step.technique)));
  assert.ok(traced.trace.every(step => step.cells.length === step.forcedCells && step.explanation.length > 0));
});

test('difficulty analyser exposes its provisional deterministic solver scope', () => {
  const solution = [
    [true, true, false, false, true],
    [true, true, true, false, true],
    [false, true, true, true, false],
    [false, false, true, true, false],
    [true, false, false, true, true]
  ];
  const analysis = analyzePuzzleDifficulty(calculateClues(solution), 5, 5);
  assert.equal(analysis.solverScope, 'human-line-logic-with-single-cell-two-cell-nested-line-pattern-three-line-consistency-four-line-consistency-five-line-consistency-grouped-band-consistency-and-paired-line-consistency-proofs');
  assert.ok(analysis.techniqueCounts);
  assert.ok(analysis.forcedCellCount > 0);
  assert.ok(Number.isInteger(analysis.proofBranchStepCount));
  assert.equal(analysis.solved, true);
  assert.equal(analysis.fiveLineChecks, 0, 'standalone analysis must not run Worker-only five-line reasoning');
  assert.ok(Number.isFinite(analysis.score));
});


test('single-cell contradiction proof solves a unique puzzle that basic line logic stalls on', () => {
  const clues = {
    rows: [[2, 2], [4, 1], [1], [1, 1, 2], [1, 2], [1, 1, 1], [2]],
    columns: [[2, 1], [2, 1], [2], [1, 3], [1, 1, 1], [1, 1, 2], [2, 1]]
  };
  assert.equal(countSolutions(clues, 7, 7, 2), 1);
  assert.equal(solveLogically(clues, 7, 7).status, 'stalled');
  const advanced = solveLogically(clues, 7, 7, {
    includeTrace: true,
    includeProofTrails: true,
    allowContradictionProof: true,
    maxContradictionProbes: 64
  });
  assert.equal(advanced.solved, true);
  const proof = advanced.trace.find(step => step.technique === 'single-cell-contradiction-proof');
  assert.ok(proof);
  assert.equal(proof.forcedCells, 1);
  assert.match(proof.explanation, /contradiction/);
  assert.ok(advanced.contradictionProbes > 0);
});


test('two-cell forcing proves shared values only after checking all four combinations', () => {
  const clues = {
    rows: [[1, 1], [3], [1], [4], [2]],
    columns: [[1, 1], [1, 2], [3], [1, 1], [1, 1]]
  };
  const partial = [
    [-1, -1, 0, -1, -1],
    [-1, -1, -1, -1, -1],
    [-1, 0, 1, 0, -1],
    [-1, -1, -1, -1, -1],
    [1, -1, -1, -1, 0]
  ];
  const basic = solveLogically(clues, 5, 5, { initialBoard: partial });
  assert.equal(basic.status, 'stalled');

  const forced = solveLogically(clues, 5, 5, {
    initialBoard: partial,
    includeTrace: true,
    includeProofTrails: true,
    maxForcingPairProbes: 1
  });
  assert.equal(forced.solved, true);
  assert.equal(forced.forcingPairProbes, 1);
  const proof = forced.trace.find(step => step.technique === 'forcing-pair-proof');
  assert.ok(proof);
  assert.equal(proof.rejectedCases, 3);
  assert.equal(proof.viableCases, 1);
  assert.equal(proof.caseSummary.tested, 4);
  assert.equal(proof.caseSummary.rejected.length, 3);
  assert.equal(proof.caseSummary.viable.length, 1);
  assert.equal(countSolutions(clues, 5, 5, 2), 1);
  assert.equal(proof.forcedCells, 2);
  assert.match(proof.explanation, /All four combinations/);
  assert.deepEqual(forced.board, [
    [true, false, false, false, true],
    [false, true, true, true, false],
    [false, false, true, false, false],
    [false, true, true, true, true],
    [true, true, false, false, false]
  ]);
});

test('adaptive generator can create a 15x15 unique, human-logic-solvable puzzle', { timeout: 30000 }, () => {
  const puzzle = generatePuzzle({
    difficulty: 'easy', level: 1, seed: 'nonodream-15x15-test-seed',
    size: 15, maxAttempts: 1500
  });
  assert.equal(puzzle.width, 15);
  assert.equal(puzzle.height, 15);
  assert.equal(countSolutions(puzzle.clues, 15, 15, 2), 1);
  assert.equal(solveLogically(puzzle.clues, 15, 15, { allowContradictionProof: true, maxContradictionProbes: 16 }).solved, true);
});


test('complete candidate boards that violate a row clue are rejected as contradictions', () => {
  const solution = [
    [true, false, false, false, false],
    [false, true, true, false, false],
    [false, false, false, true, false],
    [false, false, false, false, true],
    [true, true, false, false, false]
  ];
  const clues = calculateClues(solution);
  const inconsistent = solution.map(row => row.map(value => value ? 1 : 0));
  inconsistent[0][1] = 1;
  const result = solveLogically(clues, 5, 5, { initialBoard: inconsistent });
  assert.equal(result.status, 'contradiction');
  assert.equal(result.solved, false);
});

test('seeded puzzles across the supported range preserve clue, uniqueness, solver and replay invariants', () => {
  const cases = [
    { size: 5, budget: 0 }, { size: 6, budget: 1 }, { size: 7, budget: 2 },
    { size: 8, budget: 3 }, { size: 9, budget: 4 }, { size: 10, budget: 5 },
    { size: 11, budget: 6 }, { size: 12, budget: 7 }, { size: 13, budget: 8 },
    { size: 14, budget: 10 }, { size: 15, budget: 12 }
  ];
  for (const [index, item] of cases.entries()) {
    const seed = `nonodream-invariant-${item.size}x${item.size}`;
    const options = {
      size: item.size, seed, level: index + 1, maxAttempts: 5000,
      maxContradictionProbes: item.budget
    };
    const puzzle = generatePuzzle(options);
    assert.equal(countSolutions(puzzle.clues, item.size, item.size, 2), 1, `${item.size}x${item.size} uniqueness`);
    assert.deepEqual(calculateClues(puzzle.solution), puzzle.clues, `${item.size}x${item.size} clue consistency`);
    const solved = solveLogically(puzzle.clues, item.size, item.size, {
      allowContradictionProof: true, maxContradictionProbes: item.budget
    });
    assert.equal(solved.solved, true, `${item.size}x${item.size} human solver`);
    assert.deepEqual(solved.board, puzzle.solution, `${item.size}x${item.size} reconstructed board`);
    const replay = generatePuzzle({ ...options, exactAttempt: puzzle.attempts - 1 });
    assert.equal(replay.fingerprint, puzzle.fingerprint, `${item.size}x${item.size} replay identity`);
  }
});


test('every advertised human technique is implemented and modelled', async () => {
  const { PLAYER_TECHNIQUES } = await import('../web-port/bayesian-player-model.js');
  assert.deepEqual(Object.keys(HUMAN_TECHNIQUE_CATALOGUE).sort(), Object.keys(PLAYER_TECHNIQUES).sort());
  assert.ok(!Object.hasOwn(HUMAN_TECHNIQUE_CATALOGUE, 'cross-line-domain-consistency'));
});


test('solver distinguishes invalid input, proven contradiction, ordinary stall and exhausted proof budget', () => {
  const invalid = solveLogically({ rows: [[2]], columns: [[1]] }, 1, 1);
  assert.equal(invalid.status, 'invalid');
  assert.equal(invalid.stopReason, 'invalid-input');
  assert.equal(invalid.proofBudgetExhausted, false);

  const inconsistent = solveLogically({ rows: [[1]], columns: [[0]] }, 1, 1);
  assert.equal(inconsistent.status, 'contradiction');
  assert.equal(inconsistent.stopReason, 'proven-contradiction');

  const clues = { rows: [[1, 1], [3], [1], [4], [2]], columns: [[1, 1], [1, 2], [3], [1, 1], [1, 1]] };
  const ordinary = solveLogically(clues, 5, 5);
  assert.equal(ordinary.status, 'stalled');
  assert.equal(ordinary.stopReason, 'no-available-deduction');
  assert.equal(ordinary.proofBudgetExhausted, false);

  const bounded = solveLogically(clues, 5, 5, { maxPairedLineChecks: 1 });
  assert.equal(bounded.status, 'stalled');
  assert.equal(bounded.stopReason, 'proof-budget-exhausted');
  assert.equal(bounded.proofBudgetExhausted, true);
  assert.equal(bounded.pairedLineChecks, 1);

  const solution = [
    [true, false, false, false, true],
    [false, true, true, true, false],
    [false, false, true, false, false],
    [false, true, true, true, true],
    [true, true, false, false, false]
  ];
  const lineBounded = solveLogically(clues, 5, 5, { maxLinePatternProbes: 1, maxLinePatternDepth: 2 });
  assert.equal(lineBounded.status, 'stalled');
  assert.equal(lineBounded.stopReason, 'proof-budget-exhausted');
  assert.equal(lineBounded.linePatternProbes, 1);
  const pairedBounded = solveLogically(clues, 5, 5, { maxPairedLineChecks: 1 });
  assert.equal(pairedBounded.status, 'stalled');
  assert.equal(pairedBounded.stopReason, 'proof-budget-exhausted');
  assert.equal(pairedBounded.pairedLineChecks, 1);
  for (const partial of [lineBounded, pairedBounded]) {
    for (let row = 0; row < 5; row++) for (let col = 0; col < 5; col++) {
      if (partial.board[row][col] !== -1) assert.equal(Boolean(partial.board[row][col]), solution[row][col], `unproven branch changed ${row},${col}`);
    }
  }
});


test('adversarial low-budget solver profiles never invent a contradiction or commit a wrong cell', () => {
  const profiles = [
    { name: 'ordinary-line-only', options: {} },
    { name: 'single-cell-one-probe', options: { allowContradictionProof: true, maxContradictionProbes: 1 } },
    { name: 'forcing-pair-one-probe', options: { maxForcingPairProbes: 1 } },
    { name: 'line-pattern-one-probe', options: { maxLinePatternProbes: 1, maxLinePatternDepth: 2 } },
    { name: 'paired-line-one-check', options: { maxPairedLineChecks: 1 } },
    { name: 'all-techniques-tight-budget', options: {
      allowContradictionProof: true, maxContradictionProbes: 1,
      maxForcingPairProbes: 1, maxLinePatternProbes: 1,
      maxLinePatternDepth: 2, maxPairedLineChecks: 1
    } }
  ];
  let checked = 0;
  for (const size of [5, 8, 12, 15]) {
    for (let sample = 0; sample < 3; sample++) {
      const puzzle = generatePuzzle({
        size,
        level: sample + 1,
        seed: `nonodream-v1-10-adversarial-${size}-${sample}`,
        maxAttempts: 1800
      });
      for (const profile of profiles) {
        const result = solveLogically(puzzle.clues, size, size, profile.options);
        assert.notEqual(result.status, 'contradiction', `${size}x${size} valid fixture contradicted under ${profile.name}`);
        for (let row = 0; row < size; row++) {
          for (let col = 0; col < size; col++) {
            const cell = result.board[row][col];
            if (cell === -1) continue;
            assert.equal(Boolean(cell), puzzle.solution[row][col],
              `${size}x${size} ${profile.name} committed an incorrect cell at ${row},${col}`);
          }
        }
        if (result.solved) assert.deepEqual(result.board, puzzle.solution);
        checked++;
      }
    }
  }
  assert.equal(checked, 72);
});



test('randomized known-solution partial boards never trigger false contradictions or wrong deductions', { timeout: 30000 }, () => {
  const sizes = [5, 7, 10, 12, 15];
  const densities = [0, 0.08, 0.2, 0.48, 0.68, 0.88, 1];
  const proofOptions = {
    includeTrace: true,
    allowContradictionProof: true,
    maxContradictionProbes: 16,
    maxForcingPairProbes: 3,
    maxLinePatternProbes: 16,
    maxLinePatternDepth: 2,
    maxPairedLineChecks: 5000
  };
  let checked = 0;
  for (const size of sizes) {
    for (let sample = 0; sample < 25; sample++) {
      const rng = createRng(`nonodream-v1-11-proof-property-test-${size}-${sample}`);
      const density = densities[sample % densities.length];
      const solution = Array.from({ length: size }, () =>
        Array.from({ length: size }, () => rng() < density));
      const clues = calculateClues(solution);
      const revealRate = [0.02, 0.08, 0.2, 0.35, 0.55, 0.8, 1][Math.floor(sample / densities.length) % 7];
      const initialBoard = solution.map(row => row.map(value =>
        rng() < revealRate ? (value ? 1 : 0) : -1));
      const result = solveLogically(clues, size, size, { ...proofOptions, initialBoard });
      assert.notEqual(result.status, 'contradiction', `${size}x${size} sample ${sample} falsely contradicted a valid partial board`);
      assert.equal(result.board.length, size);
      for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
          const actual = result.board[row][col];
          const known = initialBoard[row][col];
          if (known !== -1) assert.equal(Boolean(actual), Boolean(known), `${size}x${size} changed known input ${row},${col}`);
          if (actual !== -1) assert.equal(Boolean(actual), solution[row][col], `${size}x${size} unsound deduction at ${row},${col}`);
        }
      }
      if (result.solved) assert.deepEqual(result.board, solution);
      checked++;
    }
  }
  assert.equal(checked, 125);
});


test('three-line consistency proves a forced cell where ordinary line logic stalls', () => {
  const clues = {
    rows: [[1], [1, 1], [2], [1], [1, 1]],
    columns: [[0], [1, 1], [1], [1, 1], [1, 2]]
  };
  const initialBoard = [
    [-1, -1, 0, -1, -1],
    [-1, -1, -1, -1, -1],
    [-1, -1, -1, -1, -1],
    [-1, 0, 0, 0, -1],
    [-1, -1, 0, -1, -1]
  ];
  const solution = [
    [false, false, false, true, false],
    [false, true, false, false, true],
    [false, false, true, true, false],
    [false, false, false, false, true],
    [false, true, false, false, true]
  ];
  assert.equal(countSolutions(clues, 5, 5, 2), 1);
  assert.equal(solveLogically(clues, 5, 5, { initialBoard }).status, 'stalled');
  const advanced = solveLogically(clues, 5, 5, {
    initialBoard, includeTrace: true, maxThreeLineChecks: 50000
  });
  assert.equal(advanced.solved, true);
  const proof = advanced.trace.find(step => step.technique === 'three-line-consistency' && step.forcedCells > 0);
  assert.ok(proof);
  assert.ok(proof.removedPatterns > 0);
  assert.ok(proof.tripleChecks > 0);
  assert.deepEqual(advanced.board, solution);
});

test('three-line proof-budget exhaustion preserves untested tuples and never invents contradiction', () => {
  const clues = {
    rows: [[1], [1, 1], [2], [1], [1, 1]],
    columns: [[0], [1, 1], [1], [1, 1], [1, 2]]
  };
  const initialBoard = [
    [-1, -1, 0, -1, -1],
    [-1, -1, -1, -1, -1],
    [-1, -1, -1, -1, -1],
    [-1, 0, 0, 0, -1],
    [-1, -1, 0, -1, -1]
  ];
  const result = solveLogically(clues, 5, 5, {
    initialBoard, maxThreeLineChecks: 1
  });
  assert.notEqual(result.status, 'contradiction');
  assert.equal(result.proofBudgetExhausted, true);
  assert.equal(result.stopReason, 'proof-budget-exhausted');
});
