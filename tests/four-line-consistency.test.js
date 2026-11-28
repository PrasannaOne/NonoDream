import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateClues, createRng, generatePuzzle, solveLogically } from '../web-port/puzzle-engine.js';
import { countSolutionsIndependentlyDetailed } from '../benchmarks/independent-row-mask-oracle.js';

const clues = {
  rows: [[1,1],[1,2,2],[2,2,1],[1,3,3],[1,1,1,1],[2,6],[1,1,1],[2,2,1,2],[8],[1,1,1,1,2],[3,1,1]],
  columns: [[6],[1,1,1,2],[1,1,3],[2,2,1],[4,4],[1,1,1,1],[2,6],[1,2,1],[1,1,1],[1,1,1,1,1],[4,1,2]]
};
const initialBoard = [
  [-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1],
  [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
  [-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1],
  [-1,1,-1,-1,1,-1,-1,0,-1,-1,-1],
  [-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1],
  [-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
  [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
  [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
  [-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1],
  [-1,0,-1,0,-1,-1,-1,-1,-1,1,-1],
  [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]
];

test('four-line consistency proves two cells unavailable to every exact completion', () => {
  const withoutFour = solveLogically(clues, 11, 11, {
    initialBoard, maxThreeLineChecks: 50000, maxFourLineChecks: 0
  });
  assert.equal(withoutFour.status, 'stalled');
  assert.equal(withoutFour.fourLineChecks, 0);

  const withFour = solveLogically(clues, 11, 11, {
    initialBoard, maxThreeLineChecks: 50000, maxFourLineChecks: 50000, includeTrace: true
  });
  assert.equal(withFour.board[0][4], 0);
  assert.equal(withFour.board[4][4], 1);
  assert.ok(withFour.fourLinePatternRemovals >= 1);
  assert.ok(withFour.hybridDomainPrunings >= 6);
  const step = withFour.trace.find(item => item.technique === 'four-line-consistency' && item.forcedCells >= 2);
  assert.ok(step, 'trace should identify the four-line proof');

  // Independently reject each opposite value using a row-mask DFS that does
  // not call the production solver or its candidate-domain implementation.
  for (const [row, col, value] of [[0,4,0],[4,4,1]]) {
    const counterexampleBoard = initialBoard.map(line => line.slice());
    counterexampleBoard[row][col] = 1 - value;
    const exact = countSolutionsIndependentlyDetailed(clues, 11, 11, 2, 5_000_000, counterexampleBoard);
    assert.equal(exact.exhausted, false);
    assert.equal(exact.count, 0, `opposite value at ${row},${col} must have no exact completion`);
  }
});


test('four-line reasoning solves a generated unique 15x15 puzzle that stalls without it', () => {
  const diagnostics = {};
  const puzzle = generatePuzzle({
    level: 134,
    seed: 'nonodream-v114-fourline-activation-34',
    difficulty: 'hard',
    size: 15,
    maxAttempts: 1000,
    maxFourLineChecks: 50000,
    includeSolverTrace: true,
    diagnostics
  });
  const baseline = solveLogically(puzzle.clues, 15, 15, {
    maxFourLineChecks: 0,
    includeTrace: true
  });
  assert.equal(baseline.status, 'stalled');
  assert.equal(diagnostics.solverResult.solved, true);
  assert.equal(diagnostics.solverResult.fourLinePatternRemovals, 8);
  const step = diagnostics.solverResult.trace.find(item => item.technique === 'four-line-consistency');
  assert.ok(step);
  assert.equal(step.forcedCells, 3);
  assert.deepEqual(diagnostics.solverResult.board, puzzle.solution);

  const exact = countSolutionsIndependentlyDetailed(puzzle.clues, 15, 15, 2, 5_000_000, null, 'columns');
  assert.equal(exact.exhausted, false);
  assert.equal(exact.count, 1);
  assert.equal(exact.orientation, 'columns');
});

test('four-line budget exhaustion never prunes an incomplete quadruple', () => {
  const result = solveLogically(clues, 11, 11, {
    initialBoard, maxThreeLineChecks: 50000, maxFourLineChecks: 1
  });
  assert.equal(result.status, 'stalled');
  assert.equal(result.proofBudgetExhausted, true);
  assert.equal(result.stopReason, 'proof-budget-exhausted');
  assert.equal(result.fourLinePatternRemovals, 0);
  assert.equal(result.board[0][4], -1);
  assert.equal(result.board[4][4], -1);
});

test('bounded four-line reasoning agrees with 110 known-valid partial boards', () => {
  const rng = createRng('nonodream-four-line-soundness-v1');
  let checkedCells = 0;
  for (let caseIndex = 0; caseIndex < 110; caseIndex++) {
    const size = 5 + (caseIndex % 11);
    const solution = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => rng() < 0.47)
    );
    const board = solution.map(row => row.map(value => rng() < 0.18 ? Number(value) : -1));
    const budget = [1, 1000, 12000, 50000][caseIndex % 4];
    const result = solveLogically(calculateClues(solution), size, size, {
      initialBoard: board, maxThreeLineChecks: 12000, maxFourLineChecks: budget
    });
    assert.notEqual(result.status, 'contradiction', `valid partial board ${caseIndex} was rejected`);
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        if (result.board[row][col] === -1) continue;
        assert.equal(Boolean(result.board[row][col]), Boolean(solution[row][col]),
          `wrong commitment at case ${caseIndex}, cell ${row},${col}`);
        checkedCells++;
      }
    }
  }
  assert.ok(checkedCells > 0);
});

test('four-line consistency proves the fixture through the column-primary path alone', () => {
  const result = solveLogically(clues, 11, 11, {
    initialBoard,
    maxThreeLineChecks: 0,
    maxFourLineChecks: 50000,
    fourLineAxisFilter: 'columns',
    includeTrace: true
  });

  assert.equal(result.status, 'stalled');
  assert.equal(result.board[0][4], 0);
  assert.equal(result.board[4][4], 1);
  assert.ok(result.fourLineColumnChecks > 0);
  assert.equal(result.fourLineRowChecks, 0);
  assert.equal(result.fourLineChecks, result.fourLineColumnChecks);
  assert.ok(result.fourLineColumnPatternRemovals >= 2);
  const step = result.trace.find(item => item.technique === 'four-line-consistency');
  assert.equal(step.axis, 'columns-quadruples');
  assert.equal(step.rowChecks, 0);
  assert.ok(step.columnChecks > 0);
  assert.ok(step.propagationCycles >= 2);

  for (const [row, column, value] of [[0, 4, 0], [4, 4, 1]]) {
    const opposite = initialBoard.map(line => line.slice());
    opposite[row][column] = 1 - value;
    const exact = countSolutionsIndependentlyDetailed(
      clues, 11, 11, 2, 5_000_000, opposite
    );
    assert.equal(exact.exhausted, false);
    assert.equal(exact.count, 0);
  }
});

test('four-line budget boundary never exceeds its cap or commits partial-tuple results', () => {
  const budgets = [1, 100, 1000, 12000, 25000, 49984, 50000];
  for (const budget of budgets) {
    const result = solveLogically(clues, 11, 11, {
      initialBoard,
      maxThreeLineChecks: 0,
      maxFourLineChecks: budget,
      includeTrace: true
    });
    assert.notEqual(result.status, 'contradiction', `valid fixture contradicted at budget ${budget}`);
    assert.ok(result.fourLineChecks <= budget, `budget ${budget} was exceeded`);
    assert.equal(
      result.fourLineRowChecks + result.fourLineColumnChecks,
      result.fourLineChecks,
      `axis counters do not reconcile at budget ${budget}`
    );
    if (budget === 1) {
      assert.equal(result.fourLinePatternRemovals, 0);
      assert.equal(result.board[0][4], -1);
      assert.equal(result.board[4][4], -1);
    }
    if (budget >= 49984) {
      assert.ok(result.fourLinePatternRemovals >= 2);
      assert.equal(result.board[0][4], 0);
      assert.equal(result.board[4][4], 1);
    }
  }
});

test('four-line axis diagnostic accepts only both, rows, or columns', () => {
  const result = solveLogically(clues, 11, 11, {
    initialBoard,
    maxFourLineChecks: 50000,
    fourLineAxisFilter: 'diagonal'
  });
  assert.equal(result.status, 'invalid');
  assert.equal(result.stopReason, 'invalid-input');
});
