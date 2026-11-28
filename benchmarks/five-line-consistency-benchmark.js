import { performance } from 'node:perf_hooks';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';
import { fiveLineUnique8x8, fiveLineUnique8x8Row } from './fixtures/five-line-consistency-cases.js';
import { countSolutionsIndependentlyDetailed } from './independent-row-mask-oracle.js';

const started = performance.now();
const fixtures = [fiveLineUnique8x8, fiveLineUnique8x8Row];
const fixtureResults = [];
const hybridResults = [];
const blank = size => Array.from({ length: size }, () => Array(size).fill(-1));

for (const fixture of fixtures) {
  const size = fixture.size;
  const solution = fixture.solutionRows.map(row => [...row].map(value => value === '1'));
  if (JSON.stringify(calculateClues(solution)) !== JSON.stringify(fixture.clues)) throw new Error(`${fixture.id}: clues differ from solution.`);
  const exact = countSolutionsIndependentlyDetailed(fixture.clues, size, size, 2, 500000);
  if (exact.exhausted || exact.count !== 1) throw new Error(`${fixture.id}: independent oracle did not prove exact uniqueness.`);

  // v1.18 hybrid propagation should allow three-/four-line eliminations to
  // cooperate and solve these formerly five-line showcase puzzles without
  // spending a five-line budget.
  const hybrid = solveLogically(fixture.clues, size, size, {
    initialBoard: blank(size),
    maxThreeLineChecks: 50000,
    maxFourLineChecks: 50000,
    maxFiveLineChecks: 0,
    includeTrace: true
  });
  if (!hybrid.solved || JSON.stringify(hybrid.board) !== JSON.stringify(solution) || hybrid.fiveLineChecks !== 0) {
    throw new Error(`${fixture.id}: shared three-/four-line hybrid did not solve without five-line work.`);
  }
  hybridResults.push({
    id: fixture.id,
    grid: `${size}x${size}`,
    exactSolutions: exact.count,
    oracleNodes: exact.nodes,
    status: hybrid.status,
    threeLineChecks: hybrid.threeLineChecks,
    threeLineRemovals: hybrid.threeLinePatternRemovals,
    fourLineChecks: hybrid.fourLineChecks,
    fourLineRemovals: hybrid.fourLinePatternRemovals,
    fiveLineChecks: hybrid.fiveLineChecks,
    sharedDomainPrunings: hybrid.hybridDomainPrunings,
    boardFilterRemovals: hybrid.hybridBoardFilterRemovals,
    iterations: hybrid.iterations
  });

  // Isolate the historical five-line proof by starting from the v1.17 state
  // after its three-/four-line solver stalled. This still exercises five-line
  // correctness without conflating it with the stronger v1.18 hybrid result.
  const isolated = solveLogically(fixture.clues, size, size, {
    initialBoard: fixture.afterV117FourLineStall.map(row => row.slice()),
    maxThreeLineChecks: 0,
    maxFourLineChecks: 0,
    maxFiveLineChecks: fixture.fiveLine.axis === 'columns' ? 6000 : 12000,
    fiveLineAxisFilter: fixture.fiveLine.axis,
    includeTrace: true
  });
  if (isolated.status === 'contradiction' || isolated.fiveLineChecks > (fixture.fiveLine.axis === 'columns' ? 6000 : 12000)) {
    throw new Error(`${fixture.id}: isolated five-line run contradicted or exceeded its budget.`);
  }
  const forced = fixture.fiveLine.expectedForcedCells;
  for (const cell of forced) {
    if (isolated.board[cell.row][cell.col] !== cell.value) throw new Error(`${fixture.id}: five-line proof missed a target cell.`);
    const opposite = fixture.afterV117FourLineStall.map(row => row.slice());
    opposite[cell.row][cell.col] = 1 - cell.value;
    const proof = countSolutionsIndependentlyDetailed(fixture.clues, size, size, 1, 500000, opposite);
    if (proof.exhausted || proof.count !== 0) throw new Error(`${fixture.id}: exact oracle did not reject opposite value.`);
  }
  const fiveLineStep = isolated.trace?.find(step => step.technique === 'five-line-consistency' && step.forcedCells >= 2);
  if (!fiveLineStep) throw new Error(`${fixture.id}: no isolated five-line forcing trace was produced.`);
  fixtureResults.push({
    id: fixture.id,
    axis: fixture.fiveLine.axis,
    checks: isolated.fiveLineChecks,
    patternRemovals: isolated.fiveLinePatternRemovals,
    forcedCells: fiveLineStep.cells,
    propagationCycles: fiveLineStep.propagationCycles,
    oppositeValuesRejected: forced.length
  });
}

const rng = createRng('nonodream-v118-five-line-hybrid-soundness-v1');
const randomizedCases = 220;
let falseContradictions = 0;
let wrongDeductions = 0;
let committedCells = 0;
let fiveLineActivations = 0;
let totalFiveLineChecks = 0;
let maxFiveLineChecks = 0;
const byGridSize = Object.fromEntries(Array.from({ length: 11 }, (_, index) => [String(index + 5), { cases: 0, activations: 0, totalChecks: 0, maxChecks: 0 }]));
for (let caseIndex = 0; caseIndex < randomizedCases; caseIndex++) {
  const size = 5 + (caseIndex % 11);
  const solution = Array.from({ length: size }, () => Array.from({ length: size }, () => rng() < 0.47));
  const initialBoard = solution.map(row => row.map(value => rng() < 0.18 ? Number(value) : -1));
  const budget = [1, 1000, 6000, 25000, 50000][caseIndex % 5];
  const result = solveLogically(calculateClues(solution), size, size, {
    initialBoard,
    maxThreeLineChecks: 12000,
    maxFourLineChecks: 12000,
    maxFiveLineChecks: budget
  });
  if (result.status === 'contradiction') falseContradictions++;
  if (result.fiveLineChecks > budget) throw new Error(`Randomized case ${caseIndex} exceeded its five-line budget.`);
  if (result.fiveLinePatternRemovals > 0) fiveLineActivations++;
  const stats = byGridSize[String(size)];
  stats.cases++;
  if (result.fiveLinePatternRemovals > 0) stats.activations++;
  stats.totalChecks += result.fiveLineChecks;
  stats.maxChecks = Math.max(stats.maxChecks, result.fiveLineChecks);
  totalFiveLineChecks += result.fiveLineChecks;
  maxFiveLineChecks = Math.max(maxFiveLineChecks, result.fiveLineChecks);
  for (let row = 0; row < size; row++) for (let col = 0; col < size; col++) {
    const value = result.board[row][col];
    if (value === -1) continue;
    committedCells++;
    if (Boolean(value) !== solution[row][col]) wrongDeductions++;
  }
}
if (falseContradictions || wrongDeductions) throw new Error('Randomized hybrid/five-line soundness check failed.');

console.log('# NonoDream five-line and hybrid-domain benchmark');
console.log(`Runtime: ${process.version}; ${process.platform}/${process.arch}`);
console.log('');
console.log('## Shared hybrid solver: blank-board results without five-line work');
console.log('| Fixture | Grid | Three checks / removals | Four checks / removals | Five checks | Shared-domain prunings | Exact oracle nodes |');
console.log('|---|---:|---:|---:|---:|---:|---:|');
for (const r of hybridResults) console.log(`| ${r.id} | ${r.grid} | ${r.threeLineChecks} / ${r.threeLineRemovals} | ${r.fourLineChecks} / ${r.fourLineRemovals} | ${r.fiveLineChecks} | ${r.sharedDomainPrunings} | ${r.oracleNodes} |`);
console.log('');
console.log('## Isolated five-line proofs from the historical v1.17 four-line-stall states');
console.log('| Fixture | Axis | Five-line checks | Pattern removals | Forced cells | Opposite values rejected |');
console.log('|---|---|---:|---:|---:|---:|');
for (const r of fixtureResults) console.log(`| ${r.id} | ${r.axis} | ${r.checks} | ${r.patternRemovals} | ${r.forcedCells.length} | ${r.oppositeValuesRejected} |`);
console.log('');
console.log(`Random known-solution cases: ${randomizedCases}; false contradictions: ${falseContradictions}; wrong deductions: ${wrongDeductions}; committed cells: ${committedCells}`);
console.log(`Five-line activations: ${fiveLineActivations}; total checks: ${totalFiveLineChecks}; max checks: ${maxFiveLineChecks}`);
console.log('Activation by grid size:');
for (const [size, stats] of Object.entries(byGridSize)) console.log(`- ${size}×${size}: ${stats.activations}/${stats.cases}; checks ${stats.totalChecks}; max ${stats.maxChecks}`);
console.log(`Elapsed: ${(performance.now() - started).toFixed(2)} ms`);
console.log('PASS: fixtures are independently unique, isolated five-line proofs remain valid, and hybrid known-solution deductions are sound in this bounded sample.');
