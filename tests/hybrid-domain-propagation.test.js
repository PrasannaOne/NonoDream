import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';
import { fiveLineUnique8x8, fiveLineUnique8x8Row } from '../benchmarks/fixtures/five-line-consistency-cases.js';
import { countSolutionsIndependentlyDetailed } from '../benchmarks/independent-row-mask-oracle.js';

const toSolution = fixture => fixture.solutionRows.map(row => [...row].map(value => value === '1'));
const blank = size => Array.from({ length: size }, () => Array(size).fill(-1));

test('shared hybrid domains let three- and four-line eliminations cooperate on both fixture axes without five-line work', () => {
  for (const fixture of [fiveLineUnique8x8, fiveLineUnique8x8Row]) {
    const solution = toSolution(fixture);
    const { size, clues } = fixture;
    assert.deepEqual(calculateClues(solution), clues);
    const exact = countSolutionsIndependentlyDetailed(clues, size, size, 2, 500000);
    assert.equal(exact.exhausted, false);
    assert.equal(exact.count, 1);

    const result = solveLogically(clues, size, size, {
      initialBoard: blank(size),
      maxThreeLineChecks: 50000,
      maxFourLineChecks: 50000,
      maxFiveLineChecks: 0,
      includeTrace: true
    });
    assert.equal(result.solved, true, `${fixture.id} should solve through shared lower-order domains`);
    assert.deepEqual(result.board, solution);
    assert.equal(result.fiveLineChecks, 0);
    assert.ok(result.threeLinePatternRemovals > 0);
    assert.ok(result.fourLinePatternRemovals > 0);
    assert.ok(result.hybridDomainPrunings > 0);
    assert.ok(result.hybridBoardFilterRemovals > 0);
    assert.equal(
      result.hybridDomainPrunings,
      result.threeLinePatternRemovals + result.fourLinePatternRemovals + result.fiveLinePatternRemovals + result.pairedLinePatternRemovals
    );
    assert.ok(result.trace.some(step => step.technique === 'three-line-consistency'));
    assert.ok(result.trace.some(step => step.technique === 'four-line-consistency'));
  }
});

test('shared-domain propagation remains sound across mixed reasoning budgets and grid sizes', () => {
  const rng = createRng('nonodream-v118-hybrid-domain-soundness-v1');
  const budgets = [1, 1000, 6000, 12000, 25000];
  let committed = 0;
  let domainPrunings = 0;
  let boardFilterRemovals = 0;
  let propagationRounds = 0;

  for (let caseIndex = 0; caseIndex < 220; caseIndex++) {
    const size = 5 + (caseIndex % 11);
    const solution = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => rng() < 0.47));
    const revealRate = [0.08, 0.18, 0.32, 0.5][caseIndex % 4];
    const initialBoard = solution.map(row => row.map(value => rng() < revealRate ? Number(value) : -1));
    const budget = budgets[caseIndex % budgets.length];
    const result = solveLogically(calculateClues(solution), size, size, {
      initialBoard,
      allowContradictionProof: caseIndex % 3 === 0,
      maxContradictionProbes: 3,
      maxForcingPairProbes: 1,
      maxLinePatternProbes: 4,
      maxLinePatternDepth: 1,
      maxPairedLineChecks: budget,
      maxThreeLineChecks: budget,
      maxFourLineChecks: budget,
      maxFiveLineChecks: budget
    });

    assert.notEqual(result.status, 'contradiction', `known-valid case ${caseIndex} was rejected`);
    assert.ok(result.pairedLineChecks <= budget);
    assert.ok(result.threeLineChecks <= budget);
    assert.ok(result.fourLineChecks <= budget);
    assert.ok(result.fiveLineChecks <= budget);
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const actual = result.board[row][col];
        if (initialBoard[row][col] !== -1) assert.equal(Boolean(actual), solution[row][col]);
        if (actual === -1) continue;
        assert.equal(Boolean(actual), solution[row][col], `wrong commitment in case ${caseIndex} at ${row},${col}`);
        committed++;
      }
    }
    domainPrunings += result.hybridDomainPrunings;
    boardFilterRemovals += result.hybridBoardFilterRemovals;
    propagationRounds += result.hybridPropagationRounds;
  }

  assert.ok(committed > 0);
  assert.ok(domainPrunings > 0);
  assert.ok(boardFilterRemovals > 0);
  assert.ok(propagationRounds > 0);
});
