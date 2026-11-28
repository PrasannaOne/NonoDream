import { performance } from 'node:perf_hooks';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';
import { partitionLineGroups } from '../web-port/line-group-scheduler.js';

const rng = createRng('nonodream-v119-grouped-scheduler-comparison-v1');
const sizes = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
const samplesPerSize = 20;
const budgets = [1000, 6000, 12000, 25000, 50000];
const totals = {
  legacy: { solved: 0, stalled: 0, committed: 0, checks: 0, ms: 0 },
  grouped: { solved: 0, stalled: 0, committed: 0, checks: 0, ms: 0 }
};
const comparison = { groupedOnlySolved: 0, legacyOnlySolved: 0, groupedExtraCells: 0, legacyExtraCells: 0 };
const bySize = [];
let cases = 0;
let wrongCommitments = 0;
let falseContradictions = 0;
let groupedSkipped = 0;
let groupedChecked = 0;
let groupedWithin = 0;
let groupedAcrossTwo = 0;
let groupedAcrossThree = 0;
const started = performance.now();

function countCommitted(board) {
  return board.reduce((sum, row) => sum + row.filter(value => value !== -1).length, 0);
}

function assertSound(result, initialBoard, solution, label) {
  if (result.status === 'contradiction') falseContradictions++;
  for (let row = 0; row < solution.length; row++) {
    for (let col = 0; col < solution.length; col++) {
      const value = result.board[row][col];
      if (initialBoard[row][col] !== -1 && Boolean(value) !== solution[row][col]) {
        throw new Error(`${label}: changed a known input at ${row},${col}`);
      }
      if (value !== -1 && Boolean(value) !== solution[row][col]) {
        wrongCommitments++;
        throw new Error(`${label}: wrong commitment at ${row},${col}`);
      }
    }
  }
}

for (const size of sizes) {
  const row = { size, cases: 0, legacySolved: 0, groupedSolved: 0, legacyCells: 0, groupedCells: 0, legacyChecks: 0, groupedChecks: 0 };
  for (let sample = 0; sample < samplesPerSize; sample++) {
    const solution = Array.from({ length: size }, () => Array.from({ length: size }, () => rng() < 0.47));
    const revealRate = [0.08, 0.18, 0.32, 0.5][sample % 4];
    const initialBoard = solution.map(line => line.map(value => rng() < revealRate ? Number(value) : -1));
    const budget = budgets[sample % budgets.length];
    const baseOptions = {
      initialBoard,
      allowContradictionProof: sample % 4 === 0,
      maxContradictionProbes: 3,
      maxForcingPairProbes: 1,
      maxLinePatternProbes: 4,
      maxLinePatternDepth: 1,
      maxPairedLineChecks: budget,
      maxThreeLineChecks: budget,
      maxFourLineChecks: budget,
      maxFiveLineChecks: budget
    };

    let t = performance.now();
    const legacy = solveLogically(calculateClues(solution), size, size, { ...baseOptions, groupedLineScheduling: false });
    const legacyMs = performance.now() - t;
    t = performance.now();
    const grouped = solveLogically(calculateClues(solution), size, size, { ...baseOptions, groupedLineScheduling: true });
    const groupedMs = performance.now() - t;
    assertSound(legacy, initialBoard, solution, `legacy ${size}x${size}/${sample}`);
    assertSound(grouped, initialBoard, solution, `grouped ${size}x${size}/${sample}`);

    const legacyCells = countCommitted(legacy.board);
    const groupedCells = countCommitted(grouped.board);
    if (grouped.solved && !legacy.solved) comparison.groupedOnlySolved++;
    if (legacy.solved && !grouped.solved) comparison.legacyOnlySolved++;
    comparison.groupedExtraCells += Math.max(0, groupedCells - legacyCells);
    comparison.legacyExtraCells += Math.max(0, legacyCells - groupedCells);

    for (const [name, result, elapsed, cells] of [
      ['legacy', legacy, legacyMs, legacyCells],
      ['grouped', grouped, groupedMs, groupedCells]
    ]) {
      const total = totals[name];
      total[result.solved ? 'solved' : 'stalled']++;
      total.committed += cells;
      total.checks += result.pairedLineChecks + result.threeLineChecks + result.fourLineChecks + result.fiveLineChecks;
      total.ms += elapsed;
    }
    row.legacySolved += Number(legacy.solved);
    row.groupedSolved += Number(grouped.solved);
    row.legacyCells += legacyCells;
    row.groupedCells += groupedCells;
    row.legacyChecks += legacy.pairedLineChecks + legacy.threeLineChecks + legacy.fourLineChecks + legacy.fiveLineChecks;
    row.groupedChecks += grouped.pairedLineChecks + grouped.threeLineChecks + grouped.fourLineChecks + grouped.fiveLineChecks;

    groupedSkipped += grouped.groupedLineTuplesSkippedForBudget || 0;
    groupedChecked += grouped.groupedLineTuplesChecked || 0;
    groupedWithin += grouped.groupedLineTupleCoverage?.withinBand || 0;
    groupedAcrossTwo += grouped.groupedLineTupleCoverage?.acrossTwoBands || 0;
    groupedAcrossThree += grouped.groupedLineTupleCoverage?.acrossThreeBands || 0;
    row.cases++;
    cases++;
  }
  bySize.push(row);
}

const elapsed = performance.now() - started;
console.log('# NonoDream v1.19 grouped line scheduling comparison');
console.log(`Runtime: ${process.version}; ${process.platform}/${process.arch}`);
console.log('Method: 220 seeded known-solution partial boards (20 per size, 5×5–15×15); both modes receive identical boards and proof budgets. Every committed cell is checked against the hidden completion.');
console.log('Grouped mode preserves the legacy tuple order, adds 5-line-capped band layout diagnostics, and continues past an over-budget triple instead of abandoning the remaining tuples.');
console.log('');
console.log('| Grid | Cases | Legacy solved | Grouped solved | Legacy committed | Grouped committed | Legacy proof checks | Grouped proof checks |');
console.log('|---|---:|---:|---:|---:|---:|---:|---:|');
for (const item of bySize) {
  console.log(`| ${item.size}×${item.size} | ${item.cases} | ${item.legacySolved} | ${item.groupedSolved} | ${item.legacyCells} | ${item.groupedCells} | ${item.legacyChecks} | ${item.groupedChecks} |`);
}
console.log('');
console.log(`Cases: ${cases}; false contradictions: ${falseContradictions}; wrong commitments: ${wrongCommitments}`);
console.log(`Legacy solved/stalled: ${totals.legacy.solved}/${totals.legacy.stalled}; committed cells: ${totals.legacy.committed}; proof checks: ${totals.legacy.checks}; solver time: ${totals.legacy.ms.toFixed(2)} ms`);
console.log(`Grouped solved/stalled: ${totals.grouped.solved}/${totals.grouped.stalled}; committed cells: ${totals.grouped.committed}; proof checks: ${totals.grouped.checks}; solver time: ${totals.grouped.ms.toFixed(2)} ms`);
console.log(`Comparison: grouped-only solved ${comparison.groupedOnlySolved}; legacy-only solved ${comparison.legacyOnlySolved}; extra committed cells grouped/legacy ${comparison.groupedExtraCells}/${comparison.legacyExtraCells}`);
console.log(`Grouped tuple work: checked ${groupedChecked}; budget-skipped ${groupedSkipped}; within-band ${groupedWithin}; across two bands ${groupedAcrossTwo}; across three bands ${groupedAcrossThree}`);
console.log(`Total benchmark wall time: ${elapsed.toFixed(2)} ms`);
if (falseContradictions || wrongCommitments) throw new Error('Soundness invariant failed.');
console.log('PASS: both modes preserved every known-solution invariant under the paired budgets.');
