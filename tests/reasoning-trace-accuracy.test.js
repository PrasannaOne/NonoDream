import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzePuzzleDifficulty } from '../web-port/difficulty-analyzer.js';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';
import { HUMAN_REASONING_CASES } from '../benchmarks/fixtures/human-reasoning-cases.js';

const linePatternFixture = HUMAN_REASONING_CASES.find(item => item.id === 'line-pattern-contradiction-5x5');
const nestedFixture = HUMAN_REASONING_CASES.find(item => item.id === 'nested-line-pattern-proof-7x7');

function sumTrace(trace, technique, field) {
  return trace.filter(step => step.technique === technique)
    .reduce((sum, step) => sum + (Number.isFinite(step[field]) ? step[field] : 0), 0);
}

function absoluteCell(step, cell) {
  if (Number.isInteger(cell.row) && Number.isInteger(cell.col)) return [cell.row, cell.col];
  if (Number.isInteger(cell.offset) && step.axis === 'row') return [step.line, cell.offset];
  if (Number.isInteger(cell.offset) && step.axis === 'column') return [cell.offset, step.line];
  return null;
}

test('line-pattern trace reports the proof depth actually used, not the configured ceiling', () => {
  const shallowProof = solveLogically(linePatternFixture.clues, 5, 5, {
    ...linePatternFixture.options,
    includeTrace: true,
    maxLinePatternDepth: 2
  });
  assert.equal(shallowProof.solved, true);
  assert.equal(shallowProof.nestedLinePatternProbes, 0);
  const shallowStep = shallowProof.trace.find(step => step.technique === 'line-pattern-contradiction-proof');
  assert.ok(shallowStep);
  assert.equal(shallowStep.proofDepth, 1);
  assert.equal(shallowStep.nestedProofCount, 0);
  assert.doesNotMatch(shallowStep.explanation, /nested line-pattern reasoning/);
  assert.equal(analyzePuzzleDifficulty(linePatternFixture.clues, 5, 5, { solverResult: shallowProof }).nestedLinePatternProofCount, 0);
});

test('nested line-pattern trace identifies the rejected branches that genuinely needed a second layer', () => {
  const deep = solveLogically(nestedFixture.clues, 7, 7, {
    ...nestedFixture.options,
    includeTrace: true,
    includeProofTrails: true
  });
  assert.equal(deep.solved, true);
  assert.ok(deep.nestedLinePatternProbes > 0);
  const nestedSteps = deep.trace.filter(step => step.technique === 'line-pattern-contradiction-proof' && step.proofDepth === 2);
  assert.ok(nestedSteps.length > 0);
  for (const step of nestedSteps) {
    assert.ok(step.nestedProofCount > 0);
    assert.ok(step.rejected.some(item => item.proofDepth === 2 && item.nestedProofPatternsRejected > 0));
    assert.ok(step.rejected.some(item => item.proof?.linePatternPatternRejections > 0),
      'nested proof summary must retain the child solver’s actual rejected-pattern count');
    assert.match(step.explanation, /nested line-pattern reasoning/);
  }
  assert.ok(deep.trace.filter(step => step.technique === 'line-pattern-contradiction-proof' && step.proofDepth === 1)
    .every(step => step.nestedProofCount === 0));
  assert.ok(deep.trace.filter(step => step.technique === 'line-pattern-contradiction-proof')
    .reduce((sum, step) => sum + (step.nestedLinePatternProbes || 0), 0) <= deep.nestedLinePatternProbes);
  const analysis = analyzePuzzleDifficulty(nestedFixture.clues, 7, 7, { solverResult: deep });
  assert.equal(analysis.nestedLinePatternProofCount,
    deep.trace.reduce((sum, step) => sum + (step.nestedProofCount || 0), 0));
});

test('advanced-technique trace work is per-event and never re-counts prior checks or removals', () => {
  const rng = createRng('nonodream-trace-attribution-v121');
  const techniqueCounters = [
    ['three-line-consistency', 'tripleChecks', 'threeLineChecks', 'threeLinePatternRemovals'],
    ['four-line-consistency', 'quadrupleChecks', 'fourLineChecks', 'fourLinePatternRemovals'],
    ['five-line-consistency', 'quintupleChecks', 'fiveLineChecks', 'fiveLinePatternRemovals'],
    ['paired-line-consistency', 'pairChecks', 'pairedLineChecks', 'pairedLinePatternRemovals'],
    ['grouped-band-consistency', 'groupedLineChecks', 'groupedLineChecks', 'groupedLinePatternRemovals']
  ];
  const eventCounts = Object.fromEntries(techniqueCounters.map(([technique]) => [technique, 0]));
  let multiEventTechniqueCount = 0;

  for (let caseIndex = 0; caseIndex < 160; caseIndex++) {
    const size = 8 + (caseIndex % 8);
    const solution = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => rng() < 0.48));
    const clues = calculateClues(solution);
    const initialBoard = solution.map(row => row.map(value => rng() < 0.06 ? Number(value) : -1));
    const result = solveLogically(clues, size, size, {
      initialBoard,
      includeTrace: true,
      maxContradictionProbes: 0,
      maxForcingPairProbes: 0,
      maxLinePatternProbes: 0,
      maxThreeLineChecks: 50000,
      maxFourLineChecks: 50000,
      maxFiveLineChecks: 50000,
      maxPairedLineChecks: 50000,
      maxGroupedLineChecks: 50000
    });

    assert.notEqual(result.status, 'contradiction', `valid partial board ${caseIndex}`);
    const forcedFromTrace = result.trace.reduce((sum, step) => sum + (step.forcedCells || 0), 0);
    assert.equal(forcedFromTrace, result.deductions, `trace forced-cell total ${caseIndex}`);

    const committed = new Set();
    for (const step of result.trace) {
      assert.equal(step.cells.length, step.forcedCells, `cell list/count mismatch ${caseIndex}:${step.technique}`);
      for (const cell of step.cells) {
        const coordinate = absoluteCell(step, cell);
        assert.ok(coordinate, `trace cell must have a resolvable coordinate ${caseIndex}:${step.technique}`);
        const key = coordinate.join(',');
        assert.ok(!committed.has(key), `cell ${key} was attributed to more than one deduction ${caseIndex}`);
        committed.add(key);
        assert.equal(Boolean(result.board[coordinate[0]][coordinate[1]]), Boolean(solution[coordinate[0]][coordinate[1]]));
      }
    }

    const allTechniquePrunings = result.threeLinePatternRemovals + result.fourLinePatternRemovals +
      result.fiveLinePatternRemovals + result.pairedLinePatternRemovals + result.groupedLinePatternRemovals;
    assert.equal(allTechniquePrunings, result.hybridDomainPrunings,
      `shared-domain pruning attribution must reconcile exactly in case ${caseIndex}`);

    for (const [technique, workField, resultWorkField, removalField] of techniqueCounters) {
      const steps = result.trace.filter(step => step.technique === technique);
      eventCounts[technique] += steps.length;
      const removedFromTrace = steps.reduce((sum, step) => sum + (step.removedPatterns || 0), 0);
      assert.equal(removedFromTrace, result[removalField] || 0,
        `${technique} pattern removals must be attributed exactly once in case ${caseIndex}`);
      const checksFromTrace = steps.reduce((sum, step) => sum + (step[workField] || 0), 0);
      assert.ok(checksFromTrace <= (result[resultWorkField] || 0),
        `${technique} per-event checks must not exceed solver total in case ${caseIndex}`);
      assert.ok(steps.every(step => (step[workField] || 0) >= 0), `${technique} work delta cannot be negative`);
      if (technique === 'four-line-consistency') {
        assert.ok(steps.reduce((sum, step) => sum + (step.rowChecks || 0), 0) <= result.fourLineRowChecks);
        assert.ok(steps.reduce((sum, step) => sum + (step.columnChecks || 0), 0) <= result.fourLineColumnChecks);
        assert.ok(steps.reduce((sum, step) => sum + (step.rowPatternRemovals || 0), 0) <= result.fourLineRowPatternRemovals);
        assert.ok(steps.reduce((sum, step) => sum + (step.columnPatternRemovals || 0), 0) <= result.fourLineColumnPatternRemovals);
      }
      if (technique === 'five-line-consistency') {
        assert.ok(steps.reduce((sum, step) => sum + (step.rowChecks || 0), 0) <= result.fiveLineRowChecks);
        assert.ok(steps.reduce((sum, step) => sum + (step.columnChecks || 0), 0) <= result.fiveLineColumnChecks);
        assert.ok(steps.reduce((sum, step) => sum + (step.rowPatternRemovals || 0), 0) <= result.fiveLineRowPatternRemovals);
        assert.ok(steps.reduce((sum, step) => sum + (step.columnPatternRemovals || 0), 0) <= result.fiveLineColumnPatternRemovals);
      }
      if (steps.length > 1) multiEventTechniqueCount++;
    }
  }

  assert.ok(multiEventTechniqueCount > 0, 'corpus must exercise repeated technique events');
  assert.ok(eventCounts['three-line-consistency'] > 0);
  assert.ok(eventCounts['four-line-consistency'] > 0);
  assert.ok(eventCounts['five-line-consistency'] > 0);
  assert.ok(eventCounts['paired-line-consistency'] > 0);
  assert.ok(eventCounts['grouped-band-consistency'] > 0);
});
