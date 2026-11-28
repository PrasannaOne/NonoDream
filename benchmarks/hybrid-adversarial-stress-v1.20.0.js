import { performance } from 'node:perf_hooks';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';

const sizes = [11, 12, 13, 14, 15];
const revealRates = [0, 0.08, 0.2, 0.4];
const patterns = ['checkerboard', 'vertical-stripes', 'diagonal', 'quadrants', 'seeded-random'];
const rng = createRng('nonodream-v120-hybrid-adversarial-v1');
const BUDGET = 50000;
const rows = [];
let cases = 0, solved = 0, stalled = 0, totalMs = 0, maxMs = 0;
let maxRounds = 0, maxCandidates = 0, totalGroupedChecks = 0, totalHybridPrunings = 0;

function makeSolution(size, pattern) {
  return Array.from({ length: size }, (_, r) => Array.from({ length: size }, (_, c) => {
    if (pattern === 'checkerboard') return (r + c) % 2 === 0;
    if (pattern === 'vertical-stripes') return c % 2 === 0;
    if (pattern === 'diagonal') return (r === c || r + c === size - 1 || (r + 2 * c) % 5 === 0);
    if (pattern === 'quadrants') return ((r < size / 2) === (c < size / 2));
    return rng() < 0.5;
  }));
}

for (const size of sizes) {
  for (const pattern of patterns) {
    for (const revealRate of revealRates) {
      const solution = makeSolution(size, pattern);
      const initialBoard = solution.map(row => row.map(value => rng() < revealRate ? Number(value) : -1));
      const started = performance.now();
      const result = solveLogically(calculateClues(solution), size, size, {
        initialBoard,
        allowContradictionProof: false,
        maxContradictionProbes: 0,
        maxForcingPairProbes: 0,
        maxLinePatternProbes: 0,
        maxLinePatternDepth: 0,
        maxPairedLineChecks: BUDGET,
        maxThreeLineChecks: BUDGET,
        maxFourLineChecks: BUDGET,
        maxFiveLineChecks: BUDGET,
        maxGroupedLineChecks: BUDGET
      });
      const elapsed = performance.now() - started;
      if (result.status === 'contradiction') throw new Error(`False contradiction: ${size}x${size} ${pattern} reveal=${revealRate}`);
      for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
        const actual = result.board[r][c];
        if (initialBoard[r][c] !== -1 && Number(Boolean(actual)) !== Number(solution[r][c])) throw new Error('Known input cell changed.');
        if (actual !== -1 && Number(Boolean(actual)) !== Number(solution[r][c])) throw new Error(`Wrong commitment: ${size}x${size} ${pattern} at ${r},${c}`);
      }
      for (const [name, value] of Object.entries({ pairedLineChecks: result.pairedLineChecks, threeLineChecks: result.threeLineChecks, fourLineChecks: result.fourLineChecks, fiveLineChecks: result.fiveLineChecks, groupedLineChecks: result.groupedLineChecks })) {
        if (value > BUDGET) throw new Error(`${name} budget exceeded: ${value}`);
      }
      cases++;
      if (result.solved) solved++; else stalled++;
      totalMs += elapsed; maxMs = Math.max(maxMs, elapsed);
      maxRounds = Math.max(maxRounds, result.hybridPropagationRounds);
      maxCandidates = Math.max(maxCandidates, result.maxCandidateCount);
      totalGroupedChecks += result.groupedLineChecks;
      totalHybridPrunings += result.hybridDomainPrunings;
      rows.push({ size, pattern, revealRate, status: result.status, ms: elapsed, rounds: result.hybridPropagationRounds, groupedChecks: result.groupedLineChecks, maxCandidateCount: result.maxCandidateCount });
    }
  }
}

const sorted = rows.map(row => row.ms).sort((a, b) => a - b);
const percentile = p => sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * p) - 1)];
console.log('# NonoDream v1.20.0 hybrid adversarial stress');
console.log(`Runtime: ${process.version}; ${process.platform}/${process.arch}`);
console.log(`Cases: ${cases} (5 sizes × 5 structures × 4 reveal rates); per-stage proof budget: ${BUDGET}`);
console.log(`Solved: ${solved}; safely stalled: ${stalled}; false contradictions: 0; wrong commitments: 0; budget overruns: 0`);
console.log(`Latency ms: mean ${(totalMs / cases).toFixed(3)}; median ${percentile(0.5).toFixed(3)}; P90 ${percentile(0.9).toFixed(3)}; max ${maxMs.toFixed(3)}`);
console.log(`Maximum hybrid re-propagation rounds: ${maxRounds}; maximum line candidate count: ${maxCandidates}`);
console.log(`Grouped-band checks: ${totalGroupedChecks}; shared-domain pattern prunings: ${totalHybridPrunings}`);
console.log('\n| Grid | Structure | Revealed | Status | ms | Hybrid rounds | Grouped checks | Max candidates |');
console.log('|---:|---|---:|---|---:|---:|---:|---:|');
for (const row of rows) console.log(`| ${row.size}×${row.size} | ${row.pattern} | ${(row.revealRate * 100).toFixed(0)}% | ${row.status} | ${row.ms.toFixed(2)} | ${row.rounds} | ${row.groupedChecks} | ${row.maxCandidateCount} |`);
console.log('\nPASS: all commitments matched their known completions and every proof-work counter stayed within its configured budget.');
