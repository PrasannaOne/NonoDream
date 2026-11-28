import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateClues, countSolutions, solveLogically } from '../web-port/puzzle-engine.js';
import { HUMAN_REASONING_CASES } from '../benchmarks/fixtures/human-reasoning-cases.js';

test('hand-reviewed human-reasoning benchmark fixtures stay unique, clue-consistent and deduction-solvable', () => {
  assert.equal(HUMAN_REASONING_CASES.length, 7);
  for (const fixture of HUMAN_REASONING_CASES) {
    assert.deepEqual(calculateClues(fixture.solution), fixture.clues, `${fixture.id} clues`);
    assert.equal(countSolutions(fixture.clues, fixture.height, fixture.width, 2), 1, `${fixture.id} uniqueness`);
    const solved = solveLogically(fixture.clues, fixture.height, fixture.width, {
      ...fixture.options,
      ...(fixture.initialBoard ? { initialBoard: fixture.initialBoard.map(row => [...row]) } : {})
    });
    assert.equal(solved.solved, true, `${fixture.id} solved`);
    assert.deepEqual(solved.board, fixture.solution, `${fixture.id} reconstructed solution`);
    assert.ok(solved.trace.some(step => step.technique === fixture.expectedTechnique), `${fixture.id} technique`);
  }
});

test('single-cell contradiction proof retains the line-deduction trail and final conflict', () => {
  const fixture = HUMAN_REASONING_CASES.find(item => item.expectedTechnique === 'single-cell-contradiction-proof');
  const result = solveLogically(fixture.clues, fixture.height, fixture.width, fixture.options);
  const proof = result.trace.find(step => step.technique === fixture.expectedTechnique);
  assert.ok(proof.proof);
  assert.ok(proof.proof.steps.length > 0);
  assert.equal(proof.proof.totalSteps, proof.proof.steps.length);
  assert.equal(proof.proof.truncated, false);
  assert.ok(proof.proof.conflict);
  assert.ok(proof.proof.steps.every(step => step.cells.every(cell => Number.isInteger(cell.row) && Number.isInteger(cell.col))));
});

test('two-cell proof preserves why each rejected combination failed', () => {
  const fixture = HUMAN_REASONING_CASES.find(item => item.expectedTechnique === 'forcing-pair-proof');
  const result = solveLogically(fixture.clues, fixture.height, fixture.width, {
    ...fixture.options,
    initialBoard: fixture.initialBoard.map(row => [...row])
  });
  const proof = result.trace.find(step => step.technique === fixture.expectedTechnique);
  assert.equal(proof.caseSummary.tested, 4);
  assert.equal(proof.caseSummary.rejected.length, 3);
  assert.equal(proof.caseSummary.viable.length, 1);
  for (const rejected of proof.caseSummary.rejected) {
    assert.ok(rejected.conflict);
    assert.ok(rejected.proof.steps.length > 0);
    assert.ok(rejected.proof.totalSteps >= rejected.proof.steps.length);
  }
});


test('line-pattern proof rejects only contradicted complete arrangements', () => {
  const fixture = HUMAN_REASONING_CASES.find(item => item.expectedTechnique === 'line-pattern-contradiction-proof');
  const basic = solveLogically(fixture.clues, fixture.height, fixture.width, {
    initialBoard: fixture.initialBoard.map(row => [...row])
  });
  assert.equal(basic.status, 'stalled');
  const advanced = solveLogically(fixture.clues, fixture.height, fixture.width, {
    ...fixture.options,
    initialBoard: fixture.initialBoard.map(row => [...row])
  });
  assert.equal(advanced.solved, true);
  assert.deepEqual(advanced.board, fixture.solution);
  const proof = advanced.trace.find(step => step.technique === fixture.expectedTechnique);
  assert.ok(proof);
  assert.equal(proof.testedPatterns, 2);
  assert.equal(proof.rejectedPatterns, 1);
  assert.equal(proof.forcedCells, 2);
});


test('nested line-pattern proof solves a unique puzzle that stalls with one proof layer', () => {
  const fixture = HUMAN_REASONING_CASES.find(item => item.id === 'nested-line-pattern-proof-7x7');
  assert.ok(fixture);
  assert.equal(countSolutions(fixture.clues, fixture.height, fixture.width, 2), 1);
  const shallow = solveLogically(fixture.clues, fixture.height, fixture.width, {
    includeTrace: true,
    maxContradictionProbes: 0,
    maxForcingPairProbes: 0,
    maxLinePatternProbes: 16,
    maxLinePatternDepth: 1
  });
  assert.equal(shallow.status, 'stalled');
  const deep = solveLogically(fixture.clues, fixture.height, fixture.width, fixture.options);
  assert.equal(deep.solved, true);
  assert.deepEqual(deep.board, fixture.solution);
  assert.ok(deep.nestedLinePatternProbes > 0);
  const proof = deep.trace.find(step => step.technique === 'line-pattern-contradiction-proof' && step.proofDepth === 2);
  assert.ok(proof);
  assert.ok(proof.rejectedPatterns > 0);
  assert.ok(proof.rejected.some(item => item.proof?.steps?.length > 0));
  assert.ok(proof.rejected.some(item => item.proof?.steps?.length >= 4), 'the outer proof must retain the child deduction chain');
});


test('paired-line consistency solves a unique puzzle that ordinary line deductions cannot finish', () => {
  const fixture = HUMAN_REASONING_CASES.find(item => item.expectedTechnique === 'paired-line-consistency');
  const baseline = solveLogically(fixture.clues, fixture.height, fixture.width, {
    maxContradictionProbes: 0,
    maxForcingPairProbes: 0,
    maxLinePatternProbes: 0,
    maxPairedLineChecks: 0
  });
  assert.equal(baseline.status, 'stalled');
  const advanced = solveLogically(fixture.clues, fixture.height, fixture.width, fixture.options);
  assert.equal(countSolutions(fixture.clues, fixture.height, fixture.width, 2), 1);
  assert.equal(advanced.solved, true);
  assert.deepEqual(advanced.board, fixture.solution);
  const proof = advanced.trace.find(step => step.technique === 'paired-line-consistency');
  assert.ok(proof);
  assert.ok(proof.removedPatterns > 0);
  assert.ok(proof.pairChecks <= fixture.options.maxPairedLineChecks);
});
