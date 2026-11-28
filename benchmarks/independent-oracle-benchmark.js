import { performance } from 'node:perf_hooks';
import { generatePuzzle, solveLogically } from '../web-port/puzzle-engine.js';
import { countSolutionsIndependentlyDetailed } from './independent-row-mask-oracle.js';

const started = performance.now();
let cases = 0;
let solverMilliseconds = 0;
let oracleMilliseconds = 0;
let oracleNodes = 0;
let maxOracleMilliseconds = 0;
let maxOracleNodes = 0;
const bySize = new Map();
const orientationCounts = { rows: 0, columns: 0 };

for (const size of [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]) {
  const samples = size <= 7 ? 20 : size <= 10 ? 12 : 6;
  const nodeBudget = size <= 10 ? 2_000_000 : 5_000_000;
  const sizeStats = { cases: 0, nodes: 0, oracleMs: 0, maxMs: 0, maxNodes: 0, orientationCounts: { rows: 0, columns: 0 } };
  for (let sample = 0; sample < samples; sample++) {
    const puzzle = generatePuzzle({
      level: size >= 11 ? (sample % 5) + 1 : sample + 1,
      seed: size >= 11
        ? `nonodream-v1-10-oracle-${size}-${String(sample).padStart(4, '0')}`
        : `nonodream-v1-9-oracle-${size}-${String(sample).padStart(4, '0')}`,
      size,
      maxAttempts: size >= 11 ? 1800 : 1200,
      includeSolverTrace: true
    });
    let t = performance.now();
    const exact = countSolutionsIndependentlyDetailed(puzzle.clues, size, size, 2, nodeBudget);
    const oracleMs = performance.now() - t;
    oracleMilliseconds += oracleMs;
    maxOracleMilliseconds = Math.max(maxOracleMilliseconds, oracleMs);
    oracleNodes += exact.nodes;
    orientationCounts[exact.orientation]++;
    sizeStats.orientationCounts[exact.orientation]++;
    maxOracleNodes = Math.max(maxOracleNodes, exact.nodes);
    sizeStats.cases++;
    sizeStats.nodes += exact.nodes;
    sizeStats.oracleMs += oracleMs;
    sizeStats.maxMs = Math.max(sizeStats.maxMs, oracleMs);
    sizeStats.maxNodes = Math.max(sizeStats.maxNodes, exact.nodes);
    if (exact.exhausted) throw new Error(`Independent oracle budget exhausted at ${size}x${size}, sample ${sample}; nodes=${exact.nodes}; cap=${nodeBudget}`);
    if (exact.count !== 1) throw new Error(`Independent oracle found ${exact.count} solutions at ${size}x${size}, sample ${sample}`);
    t = performance.now();
    const solved = solveLogically(puzzle.clues, size, size, {
      includeTrace: true,
      allowContradictionProof: true,
      maxContradictionProbes: 16,
      maxForcingPairProbes: 3,
      maxLinePatternProbes: 16,
      maxLinePatternDepth: 2,
      maxPairedLineChecks: 5000
    });
    solverMilliseconds += performance.now() - t;
    if (!solved.solved) throw new Error(`Production solver stalled at ${size}x${size}, sample ${sample}: ${solved.stopReason}`);
    if (JSON.stringify(solved.board) !== JSON.stringify(puzzle.solution)) {
      throw new Error(`Production solver disagreed with generated solution at ${size}x${size}, sample ${sample}`);
    }
    cases++;
  }
  bySize.set(size, sizeStats);
}

console.log('# Independent Nonogram differential benchmark');
console.log('Oracle: independent row-mask enumeration with incremental crossing-line prefix pruning; selects rows or columns by estimated line-pattern branching, and does not call production solver or uniqueness helpers.');
console.log('Compared: exact uniqueness and production logical-solver board against generated solution.');
console.log('');
console.log('| Grid | Cases | Oracle cap / case | DFS nodes | Oracle total | Oracle max | Max nodes |');
console.log('|---|---:|---:|---:|---:|---:|---:|');
for (const [size, stats] of bySize) {
  const cap = size <= 10 ? '2,000,000' : '5,000,000';
  console.log(`| ${size}×${size} | ${stats.cases} | ${cap} | ${stats.nodes.toLocaleString('en-US')} | ${stats.oracleMs.toFixed(2)} ms | ${stats.maxMs.toFixed(2)} ms | ${stats.maxNodes.toLocaleString('en-US')} |`);
}
console.log('');
console.log(`Cases: ${cases}; sizes: 5×5–15×15; failures: 0`);
console.log(`Independent oracle time: ${oracleMilliseconds.toFixed(2)} ms; maximum case: ${maxOracleMilliseconds.toFixed(2)} ms`);
console.log(`Independent oracle DFS nodes: ${oracleNodes.toLocaleString('en-US')}; maximum nodes in a case: ${maxOracleNodes.toLocaleString('en-US')}`);
console.log(`Chosen primary orientation: rows ${orientationCounts.rows}; columns ${orientationCounts.columns}`);
console.log(`Production solver time: ${solverMilliseconds.toFixed(2)} ms`);
console.log(`Total wall time: ${(performance.now() - started).toFixed(2)} ms`);
console.log('Scope: exact independent differential check for a deterministic bounded sample, not a proof for every puzzle or human-difficulty calibration.');
