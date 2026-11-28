import { performance } from 'node:perf_hooks';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';

const rng = createRng('nonodream-trace-attribution-v121');
const techniqueCounters = [
  ['three-line-consistency', 'tripleChecks', 'threeLineChecks', 'threeLinePatternRemovals'],
  ['four-line-consistency', 'quadrupleChecks', 'fourLineChecks', 'fourLinePatternRemovals'],
  ['five-line-consistency', 'quintupleChecks', 'fiveLineChecks', 'fiveLinePatternRemovals'],
  ['paired-line-consistency', 'pairChecks', 'pairedLineChecks', 'pairedLinePatternRemovals'],
  ['grouped-band-consistency', 'groupedLineChecks', 'groupedLineChecks', 'groupedLinePatternRemovals']
];
const eventCounts = Object.fromEntries(techniqueCounters.map(([technique]) => [technique, 0]));
const multiEventCounts = Object.fromEntries(techniqueCounters.map(([technique]) => [technique, 0]));
let falseContradictions = 0;
let incorrectCommitments = 0;
let forcedCellTraceMismatches = 0;
let duplicateCommitments = 0;
let removalAttributionMismatches = 0;
let workOvercounts = 0;
let totalTraceSteps = 0;
let totalDeductions = 0;
let maxLatencyMs = 0;

function absoluteCell(step, cell) {
  if (Number.isInteger(cell.row) && Number.isInteger(cell.col)) return [cell.row, cell.col];
  if (Number.isInteger(cell.offset) && step.axis === 'row') return [step.line, cell.offset];
  if (Number.isInteger(cell.offset) && step.axis === 'column') return [cell.offset, step.line];
  return null;
}

for (let caseIndex = 0; caseIndex < 160; caseIndex++) {
  const size = 8 + (caseIndex % 8);
  const solution = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => rng() < 0.48));
  const clues = calculateClues(solution);
  const initialBoard = solution.map(row => row.map(value => rng() < 0.06 ? Number(value) : -1));
  const start = performance.now();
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
  maxLatencyMs = Math.max(maxLatencyMs, performance.now() - start);
  totalTraceSteps += result.trace.length;
  totalDeductions += result.deductions;
  if (result.status === 'contradiction') falseContradictions++;

  const forcedFromTrace = result.trace.reduce((sum, step) => sum + (step.forcedCells || 0), 0);
  if (forcedFromTrace !== result.deductions) forcedCellTraceMismatches++;
  const committed = new Set();
  for (const step of result.trace) {
    for (const cell of step.cells || []) {
      const coordinate = absoluteCell(step, cell);
      if (!coordinate) continue;
      const [row, col] = coordinate;
      const key = `${row},${col}`;
      if (committed.has(key)) duplicateCommitments++;
      committed.add(key);
      if (Boolean(result.board[row][col]) !== Boolean(solution[row][col])) incorrectCommitments++;
    }
  }

  for (const [technique, workField, resultWorkField, removalField] of techniqueCounters) {
    const steps = result.trace.filter(step => step.technique === technique);
    eventCounts[technique] += steps.length;
    if (steps.length > 1) multiEventCounts[technique]++;
    const removedFromTrace = steps.reduce((sum, step) => sum + (step.removedPatterns || 0), 0);
    if (removedFromTrace !== (result[removalField] || 0)) removalAttributionMismatches++;
    const checksFromTrace = steps.reduce((sum, step) => sum + (step[workField] || 0), 0);
    if (checksFromTrace > (result[resultWorkField] || 0)) workOvercounts++;
  }

  const techniquePrunings = result.threeLinePatternRemovals + result.fourLinePatternRemovals +
    result.fiveLinePatternRemovals + result.pairedLinePatternRemovals + result.groupedLinePatternRemovals;
  if (techniquePrunings !== result.hybridDomainPrunings) removalAttributionMismatches++;
}

const failures = falseContradictions + incorrectCommitments + forcedCellTraceMismatches +
  duplicateCommitments + removalAttributionMismatches + workOvercounts;
console.log('# NonoDream v1.21.0 reasoning-trace attribution audit');
console.log('Deterministic known-solution partial boards; synthetic engine audit, not human difficulty calibration.');
console.log(`Cases: ${160}`);
console.log(`Trace steps: ${totalTraceSteps}`);
console.log(`Committed deductions: ${totalDeductions}`);
console.log(`Maximum case latency: ${maxLatencyMs.toFixed(3)} ms (Node runtime; not device performance)`);
console.log('\nTechnique trace events:');
for (const [technique, count] of Object.entries(eventCounts)) {
  console.log(`- ${technique}: ${count} events; ${multiEventCounts[technique]} cases with repeated events`);
}
console.log('\nIntegrity:');
console.log(`- False contradictions: ${falseContradictions}`);
console.log(`- Incorrect commitments: ${incorrectCommitments}`);
console.log(`- Forced-cell trace mismatches: ${forcedCellTraceMismatches}`);
console.log(`- Duplicate cell attributions: ${duplicateCommitments}`);
console.log(`- Pattern-removal attribution mismatches: ${removalAttributionMismatches}`);
console.log(`- Per-event work overcounts: ${workOvercounts}`);
console.log(`\n${failures === 0 ? 'PASS' : 'FAIL'}: ${failures} audit failures.`);
if (failures) process.exitCode = 1;
