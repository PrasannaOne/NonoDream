import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';
import { fiveLineUnique8x8, fiveLineUnique8x8Row } from '../benchmarks/fixtures/five-line-consistency-cases.js';
import { countSolutionsIndependentlyDetailed } from '../benchmarks/independent-row-mask-oracle.js';

const solution = fiveLineUnique8x8.solutionRows.map(row => [...row].map(value => value === '1'));
const clues = fiveLineUnique8x8.clues;
const blankBoard = () => Array.from({ length: fiveLineUnique8x8.size }, () => Array(fiveLineUnique8x8.size).fill(-1));

function historicalFourLineBaseline() {
  return solveLogically(clues, 8, 8, {
    initialBoard: fiveLineUnique8x8.afterV117FourLineStall.map(row => row.slice()),
    maxThreeLineChecks: 0,
    maxFourLineChecks: 0,
    maxFiveLineChecks: 0,
    includeTrace: true
  });
}

test('five-line fixture clues match its solution and are independently unique', () => {
  assert.deepEqual(calculateClues(solution), clues);
  const exact = countSolutionsIndependentlyDetailed(clues, 8, 8, 2, 500000);
  assert.equal(exact.exhausted, false);
  assert.equal(exact.count, 1);
  assert.equal(exact.complete, true);
  assert.equal(exact.orientation, 'columns');
  assert.equal(exact.nodes, 2449);
});

test('shared hybrid propagation combines three-/four-line eliminations and solves the column fixture without five-line work', () => {
  const result = solveLogically(clues, 8, 8, {
    initialBoard: blankBoard(),
    maxThreeLineChecks: 50000,
    maxFourLineChecks: 50000,
    maxFiveLineChecks: 0,
    includeTrace: true
  });
  assert.equal(result.solved, true);
  assert.deepEqual(result.board, solution);
  assert.equal(result.fiveLineChecks, 0);
  assert.ok(result.threeLinePatternRemovals > 0);
  assert.ok(result.fourLinePatternRemovals > 0);
  assert.ok(result.hybridDomainPrunings >= result.threeLinePatternRemovals + result.fourLinePatternRemovals);
  assert.ok(result.hybridBoardFilterRemovals > 0);
  assert.ok(result.trace.some(item => item.technique === 'three-line-consistency'));
  assert.ok(result.trace.some(item => item.technique === 'four-line-consistency'));
});

test('five-column consistency retains its independently verified proof on the stored v1.17 four-line-stall state', () => {
  const baseline = historicalFourLineBaseline();
  assert.equal(baseline.status, 'stalled');
  assert.equal(baseline.fiveLineChecks, 0);
  assert.equal(baseline.board[1][1], -1);
  assert.equal(baseline.board[3][1], -1);

  const result = solveLogically(clues, 8, 8, {
    initialBoard: fiveLineUnique8x8.afterV117FourLineStall.map(row => row.slice()),
    maxThreeLineChecks: 0,
    maxFourLineChecks: 0,
    maxFiveLineChecks: 6000,
    fiveLineAxisFilter: 'columns',
    includeTrace: true
  });
  assert.equal(result.board[1][1], 0);
  assert.equal(result.board[3][1], 1);
  assert.ok(result.fiveLineChecks > 0 && result.fiveLineChecks <= 6000);
  assert.equal(result.fiveLineRowChecks, 0);
  assert.equal(result.fiveLineColumnChecks, result.fiveLineChecks);
  assert.ok(result.fiveLinePatternRemovals >= 3);
  const step = result.trace.find(item => item.technique === 'five-line-consistency');
  assert.ok(step);
  assert.equal(step.axis, 'columns-quintuples');
  assert.equal(step.forcedCells, 2);
  assert.ok(step.completeGroups > 0);

  for (const cell of fiveLineUnique8x8.fiveLine.expectedForcedCells) {
    const assumed = fiveLineUnique8x8.afterV117FourLineStall.map(row => row.slice());
    assumed[cell.row][cell.col] = 1 - cell.value;
    const proof = countSolutionsIndependentlyDetailed(clues, 8, 8, 1, 500000, assumed);
    assert.equal(proof.exhausted, false);
    assert.equal(proof.count, 0, `opposite value at ${cell.row},${cell.col} must have no exact completion`);
  }
});

test('row-only five-line diagnostics do not claim the column fixture proof', () => {
  const result = solveLogically(clues, 8, 8, {
    initialBoard: fiveLineUnique8x8.afterV117FourLineStall.map(row => row.slice()),
    maxThreeLineChecks: 0,
    maxFourLineChecks: 0,
    maxFiveLineChecks: 6000,
    fiveLineAxisFilter: 'rows',
    includeTrace: true
  });
  assert.equal(result.fiveLineChecks, 0);
  assert.equal(result.fiveLinePatternRemovals, 0);
  assert.equal(result.board[1][1], -1);
  assert.equal(result.board[3][1], -1);
});

test('five-line proof budgets never exceed their cap or prune incomplete groups', () => {
  for (const budget of [1, 1000, 5000, 6000, 12000, 50000]) {
    const result = solveLogically(clues, 8, 8, {
      initialBoard: fiveLineUnique8x8.afterV117FourLineStall.map(row => row.slice()),
      maxThreeLineChecks: 0,
      maxFourLineChecks: 0,
      maxFiveLineChecks: budget,
      fiveLineAxisFilter: 'columns'
    });
    assert.notEqual(result.status, 'contradiction', `valid puzzle contradicted at budget ${budget}`);
    assert.ok(result.fiveLineChecks <= budget, `five-line budget ${budget} was exceeded`);
    for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
      if (result.board[row][col] !== -1) assert.equal(Boolean(result.board[row][col]), solution[row][col]);
    }
    if (budget < 6000) {
      assert.equal(result.board[1][1], -1);
      assert.equal(result.board[3][1], -1);
    }
  }
});

test('bounded five-line reasoning agrees with 110 randomized known-solution partial boards', () => {
  const rng = createRng('nonodream-five-line-soundness-v1');
  let committedCells = 0;
  for (let caseIndex = 0; caseIndex < 110; caseIndex++) {
    const size = 5 + (caseIndex % 11);
    const boardSolution = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => rng() < 0.47)
    );
    const initialBoard = boardSolution.map(row => row.map(value => rng() < 0.18 ? Number(value) : -1));
    const budget = [1, 1000, 6000, 25000, 50000][caseIndex % 5];
    const result = solveLogically(calculateClues(boardSolution), size, size, {
      initialBoard,
      maxThreeLineChecks: 12000,
      maxFourLineChecks: 12000,
      maxFiveLineChecks: budget
    });
    assert.notEqual(result.status, 'contradiction', `known-valid board ${caseIndex} was rejected`);
    assert.ok(result.fiveLineChecks <= budget, `known-valid board ${caseIndex} exceeded its budget`);
    for (let row = 0; row < size; row++) for (let col = 0; col < size; col++) {
      if (result.board[row][col] === -1) continue;
      assert.equal(Boolean(result.board[row][col]), boardSolution[row][col], `wrong cell in case ${caseIndex} at ${row},${col}`);
      committedCells++;
    }
  }
  assert.ok(committedCells > 0);
});


const rowSolution = fiveLineUnique8x8Row.solutionRows.map(row => [...row].map(value => value === '1'));
const rowClues = fiveLineUnique8x8Row.clues;
const blankRowBoard = () => Array.from({ length: 8 }, () => Array(8).fill(-1));

test('shared hybrid propagation also combines both lower-order axes on the row-primary transpose without five-line work', () => {
  const result = solveLogically(rowClues, 8, 8, {
    initialBoard: blankRowBoard(),
    maxThreeLineChecks: 50000,
    maxFourLineChecks: 50000,
    maxFiveLineChecks: 0,
    includeTrace: true
  });
  assert.equal(result.solved, true);
  assert.deepEqual(result.board, rowSolution);
  assert.equal(result.fiveLineChecks, 0);
  assert.ok(result.hybridDomainPrunings > 0);
  assert.ok(result.hybridBoardFilterRemovals > 0);
  assert.ok(result.trace.some(item => item.technique === 'three-line-consistency'));
  assert.ok(result.trace.some(item => item.technique === 'four-line-consistency'));
});

test('transposed row-primary fixture remains independently unique and clue-consistent', () => {
  assert.deepEqual(calculateClues(rowSolution), rowClues);
  const exact = countSolutionsIndependentlyDetailed(rowClues, 8, 8, 2, 500000);
  assert.equal(exact.exhausted, false);
  assert.equal(exact.count, 1);
  assert.equal(exact.complete, true);
  assert.equal(exact.nodes, 2449);
  assert.equal(exact.orientation, 'rows');
  assert.deepEqual(
    fiveLineUnique8x8Row.solutionRows,
    fiveLineUnique8x8.solutionRows[0].split('').map((_, col) => fiveLineUnique8x8.solutionRows.map(row => row[col]).join(''))
  );
});

test('five-row consistency forces the transposed fixture cells after four-line reasoning stalls', () => {
  const baseline = solveLogically(rowClues, 8, 8, {
    initialBoard: fiveLineUnique8x8Row.afterV117FourLineStall.map(row => row.slice()),
    maxThreeLineChecks: 0,
    maxFourLineChecks: 0,
    maxFiveLineChecks: 0
  });
  assert.equal(baseline.status, 'stalled');
  assert.equal(baseline.fiveLineChecks, 0);
  assert.equal(baseline.board[1][1], -1);
  assert.equal(baseline.board[1][3], -1);

  const result = solveLogically(rowClues, 8, 8, {
    initialBoard: fiveLineUnique8x8Row.afterV117FourLineStall.map(row => row.slice()),
    maxThreeLineChecks: 0,
    maxFourLineChecks: 0,
    maxFiveLineChecks: 12000,
    fiveLineAxisFilter: 'rows',
    includeTrace: true
  });
  assert.equal(result.status, 'stalled');
  assert.equal(result.fiveLineChecks, fiveLineUnique8x8Row.fiveLine.checksAt12000Budget);
  assert.equal(result.fiveLineRowChecks, result.fiveLineChecks);
  assert.equal(result.fiveLineColumnChecks, 0);
  assert.equal(result.fiveLinePatternRemovals, fiveLineUnique8x8Row.fiveLine.patternRemovalsAt12000Budget);
  const step = result.trace.find(item => item.technique === 'five-line-consistency');
  assert.ok(step);
  assert.equal(step.axis, 'rows-quintuples');
  assert.equal(step.forcedCells, 2);
  assert.equal(step.propagationCycles, 2);
  assert.deepEqual(step.cells, fiveLineUnique8x8Row.fiveLine.expectedForcedCells);

  for (const cell of fiveLineUnique8x8Row.fiveLine.expectedForcedCells) {
    const assumed = baseline.board.map(row => row.slice());
    assumed[cell.row][cell.col] = 1 - cell.value;
    const proof = countSolutionsIndependentlyDetailed(rowClues, 8, 8, 1, 500000, assumed);
    assert.equal(proof.exhausted, false);
    assert.equal(proof.count, 0);
    assert.equal(proof.nodes, 161);
  }
});

test('row-primary five-line proof can solve the transposed fixture without column quintuples', () => {
  const result = solveLogically(rowClues, 8, 8, {
    initialBoard: fiveLineUnique8x8Row.afterV117FourLineStall.map(row => row.slice()),
    maxThreeLineChecks: 0,
    maxFourLineChecks: 0,
    maxFiveLineChecks: 25000,
    fiveLineAxisFilter: 'rows'
  });
  assert.equal(result.solved, true);
  assert.deepEqual(result.board, rowSolution);
  assert.equal(result.fiveLineChecks, fiveLineUnique8x8Row.fiveLine.checksWhenSolved);
  assert.equal(result.fiveLineColumnChecks, 0);
});

test('column-only five-line reasoning does not claim the row-primary transpose proof', () => {
  const result = solveLogically(rowClues, 8, 8, {
    initialBoard: fiveLineUnique8x8Row.afterV117FourLineStall.map(row => row.slice()),
    maxThreeLineChecks: 0,
    maxFourLineChecks: 0,
    maxFiveLineChecks: 12000,
    fiveLineAxisFilter: 'columns'
  });
  assert.equal(result.fiveLineChecks, 0);
  assert.equal(result.fiveLinePatternRemovals, 0);
});
