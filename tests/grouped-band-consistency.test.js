import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateClues, solveLogically } from '../web-port/puzzle-engine.js';
import { partitionLineGroups } from '../web-port/line-group-scheduler.js';
import { groupedBand11x11, groupedBand15x15 } from '../benchmarks/fixtures/grouped-band-consistency-cases.js';

const toSolution = fixture => fixture.solutionRows.map(row => [...row].map(value => value === '1'));
const toBoard = fixture => fixture.initialRows.map(row => [...row].map(value => value === '.' ? -1 : Number(value)));

function assertMatchesKnownSolution(result, fixture) {
  const solution = toSolution(fixture);
  const initialBoard = toBoard(fixture);
  for (let row = 0; row < fixture.size; row++) {
    for (let col = 0; col < fixture.size; col++) {
      const actual = result.board[row][col];
      if (initialBoard[row][col] !== -1) assert.equal(actual, initialBoard[row][col]);
      if (actual !== -1) assert.equal(Boolean(actual), solution[row][col], `wrong commitment at ${row},${col}`);
    }
  }
}

test('line bands form the requested 5+3+3 and 5+5+5 layouts', () => {
  assert.deepEqual(partitionLineGroups(11), [[0, 1, 2, 3, 4], [5, 6, 7], [8, 9, 10]]);
  assert.deepEqual(partitionLineGroups(15), [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9], [10, 11, 12, 13, 14]]);
  assert.deepEqual(partitionLineGroups(10), [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9]]);
  assert.deepEqual(partitionLineGroups(12).map(group => group.length), [5, 4, 3]);
  assert.deepEqual(partitionLineGroups(13).map(group => group.length), [5, 5, 3]);
  assert.deepEqual(partitionLineGroups(14).map(group => group.length), [5, 5, 4]);
});

test('11x11 grouped consistency couples 5+3+3 bands and proves extra eliminations', () => {
  const fixture = groupedBand11x11;
  const solution = toSolution(fixture);
  const clues = calculateClues(solution);
  const options = {
    initialBoard: toBoard(fixture),
    maxPairedLineChecks: 2000,
    maxThreeLineChecks: 5000,
    maxFourLineChecks: 5000,
    maxFiveLineChecks: 3000
  };
  const baseline = solveLogically(clues, fixture.size, fixture.size, options);
  const grouped = solveLogically(clues, fixture.size, fixture.size, { ...options, maxGroupedLineChecks: 50000, includeTrace: true });

  assert.equal(baseline.status, 'stalled');
  assert.equal(grouped.status, 'stalled');
  assert.deepEqual(grouped.groupedLineBandLayout.rows.map(group => group.length), [5, 3, 3]);
  assert.deepEqual(grouped.groupedLineBandLayout.columns.map(group => group.length), [5, 3, 3]);
  assert.equal(grouped.groupedLinePatternRemovals, 19);
  assert.equal(grouped.deductions - baseline.deductions, 3);
  assert.equal(grouped.groupedLineChecks, 40499);
  assert.ok(grouped.groupedBandPairsCompleted > 0);
  assert.ok(grouped.trace.some(step => step.technique === 'grouped-band-consistency' && step.forcedCells === 3));
  assertMatchesKnownSolution(grouped, fixture);
});

test('15x15 grouped consistency couples 5+5+5 bands within its strict proof budget', () => {
  const fixture = groupedBand15x15;
  const solution = toSolution(fixture);
  const clues = calculateClues(solution);
  const options = {
    initialBoard: toBoard(fixture),
    maxPairedLineChecks: 2000,
    maxThreeLineChecks: 5000,
    maxFourLineChecks: 5000,
    maxFiveLineChecks: 3000
  };
  const baseline = solveLogically(clues, fixture.size, fixture.size, options);
  const grouped = solveLogically(clues, fixture.size, fixture.size, { ...options, maxGroupedLineChecks: 50000, includeTrace: true });

  assert.equal(baseline.status, 'stalled');
  assert.equal(grouped.status, 'stalled');
  assert.deepEqual(grouped.groupedLineBandLayout.rows.map(group => group.length), [5, 5, 5]);
  assert.deepEqual(grouped.groupedLineBandLayout.columns.map(group => group.length), [5, 5, 5]);
  assert.equal(grouped.groupedLinePatternRemovals, 5);
  assert.equal(grouped.deductions - baseline.deductions, 12);
  assert.ok(grouped.groupedLineChecks <= 50000);
  assertMatchesKnownSolution(grouped, fixture);
});

test('grouped band proof budget never partially prunes an incomplete band pair', () => {
  const fixture = groupedBand11x11;
  const result = solveLogically(calculateClues(toSolution(fixture)), fixture.size, fixture.size, {
    initialBoard: toBoard(fixture),
    maxPairedLineChecks: 2000,
    maxThreeLineChecks: 5000,
    maxFourLineChecks: 5000,
    maxFiveLineChecks: 3000,
    maxGroupedLineChecks: 1
  });
  assert.equal(result.groupedLineChecks, 0);
  assert.equal(result.groupedLinePatternRemovals, 0);
  assert.ok(result.groupedBandPairsSkippedForBudget > 0);
  assertMatchesKnownSolution(result, fixture);
});
