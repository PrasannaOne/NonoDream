import { performance } from 'node:perf_hooks';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';

const rng = createRng('nonodream-v118-hybrid-domain-benchmark-v1');
const sizes = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
const samplesPerSize = 20;
const budgets = [1000, 6000, 12000, 25000, 50000];
const rows = [];
let cases = 0;
let solved = 0;
let stalled = 0;
let domainPrunings = 0;
let boardFilterRemovals = 0;
let propagationRounds = 0;
let totalSolverMs = 0;
let maxCaseMs = 0;
const started = performance.now();

for (const size of sizes) {
  const sizeStats = { size, cases: 0, solved: 0, stalled: 0, domainPrunings: 0, boardFilterRemovals: 0, propagationRounds: 0, totalMs: 0, maxMs: 0 };
  for (let sample = 0; sample < samplesPerSize; sample++) {
    const solution = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => rng() < 0.47));
    const revealRate = [0.08, 0.18, 0.32, 0.5][sample % 4];
    const initialBoard = solution.map(row => row.map(value => rng() < revealRate ? Number(value) : -1));
    const budget = budgets[sample % budgets.length];
    const t = performance.now();
    const result = solveLogically(calculateClues(solution), size, size, {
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
    });
    const elapsed = performance.now() - t;
    if (result.status === 'contradiction') throw new Error(`Known-valid ${size}x${size} case ${sample} was contradicted.`);
    if (result.pairedLineChecks > budget || result.threeLineChecks > budget || result.fourLineChecks > budget || result.fiveLineChecks > budget) {
      throw new Error(`Proof budget exceeded at ${size}x${size}, sample ${sample}.`);
    }
    for (let row = 0; row < size; row++) for (let col = 0; col < size; col++) {
      const actual = result.board[row][col];
      if (initialBoard[row][col] !== -1 && Boolean(actual) !== solution[row][col]) throw new Error('Known input cell changed.');
      if (actual !== -1 && Boolean(actual) !== solution[row][col]) throw new Error(`Wrong commitment at ${size}x${size}, ${row},${col}.`);
    }
    cases++;
    sizeStats.cases++;
    if (result.solved) { solved++; sizeStats.solved++; }
    else { stalled++; sizeStats.stalled++; }
    domainPrunings += result.hybridDomainPrunings;
    boardFilterRemovals += result.hybridBoardFilterRemovals;
    propagationRounds += result.hybridPropagationRounds;
    sizeStats.domainPrunings += result.hybridDomainPrunings;
    sizeStats.boardFilterRemovals += result.hybridBoardFilterRemovals;
    sizeStats.propagationRounds += result.hybridPropagationRounds;
    totalSolverMs += elapsed;
    sizeStats.totalMs += elapsed;
    maxCaseMs = Math.max(maxCaseMs, elapsed);
    sizeStats.maxMs = Math.max(sizeStats.maxMs, elapsed);
  }
  rows.push(sizeStats);
}

console.log('# Shared hybrid-domain propagation benchmark');
console.log(`Runtime: ${process.version}; ${process.platform}/${process.arch}`);
console.log('Method: seeded known-solution boards at 5×5–15×15 with mixed reveal rates and matched paired/three/four/five-line budgets. Every commitment is compared with the known completion.');
console.log('The corpus measures soundness, domain carry-forward and solver cost; it is not uniqueness proof or human-difficulty calibration.');
console.log('');
console.log('| Grid | Cases | Solved | Stalled | Domain prunings | Board-filter removals | Propagation rounds | Mean ms | Max ms |');
console.log('|---|---:|---:|---:|---:|---:|---:|---:|---:|');
for (const r of rows) {
  console.log(`| ${r.size}×${r.size} | ${r.cases} | ${r.solved} | ${r.stalled} | ${r.domainPrunings} | ${r.boardFilterRemovals} | ${r.propagationRounds} | ${(r.totalMs / r.cases).toFixed(3)} | ${r.maxMs.toFixed(3)} |`);
}
console.log('');
console.log(`Cases: ${cases}; solved: ${solved}; stalled: ${stalled}; contradictions: 0; wrong commitments: 0`);
console.log(`Total solver time: ${totalSolverMs.toFixed(2)} ms; max case: ${maxCaseMs.toFixed(2)} ms; wall: ${(performance.now() - started).toFixed(2)} ms`);
console.log(`Shared-domain prunings: ${domainPrunings}; board-filter removals: ${boardFilterRemovals}; re-propagation rounds: ${propagationRounds}`);
console.log('PASS: all known-solution invariants preserved under mixed hybrid reasoning budgets.');
