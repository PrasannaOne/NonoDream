import { performance } from 'node:perf_hooks';
import { calculateClues, countSolutions, solveLogically } from '../web-port/puzzle-engine.js';

const solution = [
  [false, false, false, true, true],
  [false, true, false, false, true],
  [false, false, false, false, true],
  [false, true, true, false, true],
  [true, false, true, false, false]
];
const clues = calculateClues(solution);
const commonOptions = {
  maxContradictionProbes: 0,
  maxForcingPairProbes: 0,
  maxLinePatternProbes: 0,
  includeTrace: false
};
const baselineOptions = { ...commonOptions, maxPairedLineChecks: 0 };
const pairedOptions = { ...commonOptions, maxPairedLineChecks: 20000 };
const iterations = 250;
const warmup = 30;

function sample(options) {
  const values = [];
  let lastResult;
  for (let i = 0; i < warmup; i++) lastResult = solveLogically(clues, 5, 5, options);
  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    lastResult = solveLogically(clues, 5, 5, options);
    values.push(performance.now() - start);
  }
  return { values, lastResult };
}

function percentile(values, p) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * p) - 1)];
}

function summary(values) {
  return {
    mean: values.reduce((sum, value) => sum + value, 0) / values.length,
    median: percentile(values, 0.5),
    p90: percentile(values, 0.9),
    max: Math.max(...values)
  };
}

const baseline = sample(baselineOptions);
const paired = sample(pairedOptions);
const unique = countSolutions(clues, 5, 5, 2) === 1;
const correct = paired.lastResult.solved && JSON.stringify(paired.lastResult.board) === JSON.stringify(solution);
const baseStats = summary(baseline.values);
const pairedStats = summary(paired.values);

console.log('NonoDream paired-line consistency benchmark');
console.log(`Runtime samples: ${iterations} per mode after ${warmup} warm-up solves`);
console.log(`Unique solution: ${unique}`);
console.log(`Baseline: ${baseline.lastResult.status}; mean ${baseStats.mean.toFixed(3)}ms, median ${baseStats.median.toFixed(3)}ms, P90 ${baseStats.p90.toFixed(3)}ms, max ${baseStats.max.toFixed(3)}ms`);
console.log(`Paired-line: ${paired.lastResult.status}; mean ${pairedStats.mean.toFixed(3)}ms, median ${pairedStats.median.toFixed(3)}ms, P90 ${pairedStats.p90.toFixed(3)}ms, max ${pairedStats.max.toFixed(3)}ms`);
console.log(`Checks: ${paired.lastResult.pairedLineChecks}; patterns removed: ${paired.lastResult.pairedLinePatternRemovals}`);
console.log(`Correct reconstructed solution: ${correct}`);
if (!unique || baseline.lastResult.status !== 'stalled' || !correct) process.exitCode = 1;
