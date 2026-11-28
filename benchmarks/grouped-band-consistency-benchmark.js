import { performance } from 'node:perf_hooks';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';

const rng = createRng('nonodream-v119-grouped-band-benchmark-v1');
const sizes = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
const samplesPerSize = 20;
const baseBudget = {
  maxPairedLineChecks: 2000,
  maxThreeLineChecks: 5000,
  maxFourLineChecks: 5000,
  maxFiveLineChecks: 3000
};
const groupedBudget = 50000;
const rows = [];
let cases = 0;
let baselineDeductions = 0;
let groupedDeductions = 0;
let casesWithExtraDeductions = 0;
let casesWithPatternRemovals = 0;
let totalGroupedRemovals = 0;
let totalGroupedChecks = 0;
let completedPairs = 0;
let skippedPairs = 0;
let contradictions = 0;
let wrongCommitments = 0;
let totalMs = 0;
let maxMs = 0;
const started = performance.now();

function verifyKnownSolution(result, solution, initialBoard, label) {
  for (let row = 0; row < solution.length; row++) {
    for (let col = 0; col < solution.length; col++) {
      const actual = result.board[row][col];
      if (initialBoard[row][col] !== -1 && Boolean(actual) !== Boolean(initialBoard[row][col])) {
        throw new Error(`${label}: changed known input at ${row},${col}`);
      }
      if (actual !== -1 && Boolean(actual) !== solution[row][col]) {
        wrongCommitments++;
        throw new Error(`${label}: incorrect commitment at ${row},${col}`);
      }
    }
  }
}

for (const size of sizes) {
  const stats = {
    size, cases: 0, baselineSolved: 0, groupedSolved: 0,
    extraDeductionCases: 0, removals: 0, checks: 0, pairsCompleted: 0,
    pairsSkipped: 0, totalMs: 0, maxMs: 0
  };
  for (let sample = 0; sample < samplesPerSize; sample++) {
    const solution = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => rng() < 0.47));
    const revealRate = [0.05, 0.12, 0.22, 0.36][sample % 4];
    const initialBoard = solution.map(row => row.map(value => rng() < revealRate ? Number(value) : -1));
    const clues = calculateClues(solution);
    const baseOptions = {
      initialBoard,
      allowContradictionProof: sample % 5 === 0,
      maxContradictionProbes: 2,
      maxForcingPairProbes: 1,
      maxLinePatternProbes: 3,
      maxLinePatternDepth: 1,
      ...baseBudget
    };

    const baseline = solveLogically(clues, size, size, baseOptions);
    const before = performance.now();
    const grouped = solveLogically(clues, size, size, {
      ...baseOptions,
      maxGroupedLineChecks: groupedBudget
    });
    const elapsed = performance.now() - before;

    if (baseline.status === 'contradiction' || grouped.status === 'contradiction') {
      contradictions++;
      throw new Error(`Known-valid case contradicted at ${size}x${size}, sample ${sample}.`);
    }
    if (grouped.groupedLineChecks > groupedBudget) throw new Error('Grouped proof budget exceeded.');
    verifyKnownSolution(baseline, solution, initialBoard, `baseline ${size}/${sample}`);
    verifyKnownSolution(grouped, solution, initialBoard, `grouped ${size}/${sample}`);

    const extra = grouped.deductions - baseline.deductions;
    if (extra > 0) { casesWithExtraDeductions++; stats.extraDeductionCases++; }
    if (grouped.groupedLinePatternRemovals > 0) casesWithPatternRemovals++;
    baselineDeductions += baseline.deductions;
    groupedDeductions += grouped.deductions;
    totalGroupedRemovals += grouped.groupedLinePatternRemovals;
    totalGroupedChecks += grouped.groupedLineChecks;
    completedPairs += grouped.groupedBandPairsCompleted;
    skippedPairs += grouped.groupedBandPairsSkippedForBudget;
    totalMs += elapsed;
    maxMs = Math.max(maxMs, elapsed);
    cases++;
    stats.cases++;
    if (baseline.solved) stats.baselineSolved++;
    if (grouped.solved) stats.groupedSolved++;
    stats.removals += grouped.groupedLinePatternRemovals;
    stats.checks += grouped.groupedLineChecks;
    stats.pairsCompleted += grouped.groupedBandPairsCompleted;
    stats.pairsSkipped += grouped.groupedBandPairsSkippedForBudget;
    stats.totalMs += elapsed;
    stats.maxMs = Math.max(stats.maxMs, elapsed);
  }
  rows.push(stats);
}

console.log('# Grouped-band consistency benchmark · v1.19.0');
console.log(`Runtime: ${process.version}; ${process.platform}/${process.arch}`);
console.log('Method: paired baseline/grouped runs over the same 220 seeded known-solution partial boards at 5×5–15×15. The existing paired/3/4/5-line budgets are identical in both arms; only the grouped-band arm receives up to 50,000 whole-band checks. Every committed cell is compared with the hidden solution.');
console.log('This is sampled soundness and workload evidence, not a formal proof, exact uniqueness corpus, or human-difficulty calibration. Group pairs are a necessary-consistency filter, not a complete global CSP solution.');
console.log('');
console.log('| Grid | Cases | Baseline solved | Grouped solved | Extra deductions | Group removals | Group checks | Mean grouped ms | Max grouped ms |');
console.log('|---|---:|---:|---:|---:|---:|---:|---:|---:|');
for (const row of rows) {
  console.log(`| ${row.size}×${row.size} | ${row.cases} | ${row.baselineSolved} | ${row.groupedSolved} | ${row.extraDeductionCases} | ${row.removals} | ${row.checks} | ${(row.totalMs / row.cases).toFixed(3)} | ${row.maxMs.toFixed(3)} |`);
}
console.log('');
console.log(`Cases: ${cases}; cases with extra deductions: ${casesWithExtraDeductions}; cases with grouped removals: ${casesWithPatternRemovals}; false contradictions: ${contradictions}; wrong commitments: ${wrongCommitments}`);
console.log(`Baseline deductions: ${baselineDeductions}; grouped deductions: ${groupedDeductions}; total grouped removals: ${totalGroupedRemovals}; complete band-pair evaluations: ${completedPairs}; skipped pairs: ${skippedPairs}; grouped checks: ${totalGroupedChecks}/${cases * groupedBudget}`);
console.log(`Grouped-arm solver time: ${totalMs.toFixed(2)} ms; max case: ${maxMs.toFixed(2)} ms; wall: ${(performance.now() - started).toFixed(2)} ms`);
console.log('PASS: grouped-band pruning respected its cap and every board commitment matched the known solution.');
