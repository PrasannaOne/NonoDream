import { performance } from 'node:perf_hooks';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';

const SIZES = [5, 7, 10, 12, 15];
const CASES_PER_SIZE = Number.isSafeInteger(Number(process.env.CASES_PER_SIZE))
  ? Math.max(10, Math.min(120, Number(process.env.CASES_PER_SIZE))) : 60;
const DENSITIES = [0, 0.08, 0.2, 0.48, 0.68, 0.88, 1];
const options = {
  includeTrace: true,
  allowContradictionProof: true,
  maxContradictionProbes: 16,
  maxForcingPairProbes: 3,
  maxLinePatternProbes: 16,
  maxLinePatternDepth: 2,
  maxPairedLineChecks: 5000
};

let cases = 0;
let stalled = 0;
let solved = 0;
let contradiction = 0;
let wrongCommitments = 0;
let elapsedTotal = 0;
let maxCaseMs = 0;
const techniqueSteps = new Map();
const sizeRows = [];
const started = performance.now();

for (const size of SIZES) {
  let sizeElapsed = 0;
  for (let sample = 0; sample < CASES_PER_SIZE; sample++) {
    const rng = createRng(`nonodream-v1-11-proof-soundness-${size}-${String(sample).padStart(4, '0')}`);
    const density = DENSITIES[sample % DENSITIES.length];
    const solution = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => rng() < density));
    const clues = calculateClues(solution);
    const revealRate = [0.02, 0.08, 0.2, 0.35, 0.55, 0.8, 1][Math.floor(sample / DENSITIES.length) % 7];
    const initialBoard = solution.map(row => row.map(value =>
      rng() < revealRate ? (value ? 1 : 0) : -1));

    const caseStarted = performance.now();
    const result = solveLogically(clues, size, size, { ...options, initialBoard });
    const elapsed = performance.now() - caseStarted;
    sizeElapsed += elapsed;
    elapsedTotal += elapsed;
    maxCaseMs = Math.max(maxCaseMs, elapsed);
    cases++;

    if (result.status === 'contradiction') contradiction++;
    else if (result.status === 'solved') solved++;
    else if (result.status === 'stalled') stalled++;
    if (result.status === 'contradiction') {
      throw new Error(`Known-valid partial board falsely contradicted: ${size}x${size}, sample ${sample}, conflict=${JSON.stringify(result.conflict)}`);
    }
    if (!Array.isArray(result.board) || result.board.length !== size) {
      throw new Error(`Solver returned malformed board: ${size}x${size}, sample ${sample}`);
    }
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const actual = result.board[row][col];
        const known = initialBoard[row][col];
        if (known !== -1 && Boolean(actual) !== Boolean(known)) {
          throw new Error(`Solver changed known input cell ${row},${col} at ${size}x${size}, sample ${sample}`);
        }
        if (actual !== -1 && Boolean(actual) !== solution[row][col]) {
          wrongCommitments++;
          throw new Error(`Unsound commitment ${row},${col} at ${size}x${size}, sample ${sample}`);
        }
      }
    }
    for (const step of result.trace || []) {
      techniqueSteps.set(step.technique, (techniqueSteps.get(step.technique) || 0) + 1);
    }
    if (result.solved) {
      for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
          if (Boolean(result.board[row][col]) !== solution[row][col]) {
            throw new Error(`Solved board differs from known completion at ${size}x${size}, sample ${sample}`);
          }
        }
      }
    }
  }
  sizeRows.push({ size, cases: CASES_PER_SIZE, averageMs: sizeElapsed / CASES_PER_SIZE });
}

const wallMs = performance.now() - started;
console.log('# NonoDream randomized proof-soundness property benchmark');
console.log(`Runtime: ${process.version}; ${process.platform}/${process.arch}`);
console.log('Method: deterministic random valid solution grids -> exact row/column clues -> randomly revealed correct partial boards -> production solver with bounded proof techniques.');
console.log('Invariant: solver must not contradict a known-valid partial board, alter a revealed cell, or commit any value that differs from the known completion.');
console.log('This checks soundness against known completions; it does not prove completeness, uniqueness or human difficulty.');
console.log('');
console.log('| Grid | Cases | Average solver time |');
console.log('|---|---:|---:|');
for (const row of sizeRows) console.log(`| ${row.size}×${row.size} | ${row.cases} | ${row.averageMs.toFixed(3)} ms |`);
console.log('');
console.log(`Total cases: ${cases}; contradictions: ${contradiction}; wrong commitments: ${wrongCommitments}; solved: ${solved}; safely stalled: ${stalled}`);
console.log(`Solver CPU time total: ${elapsedTotal.toFixed(2)} ms; maximum case: ${maxCaseMs.toFixed(2)} ms; benchmark wall time: ${wallMs.toFixed(2)} ms`);
console.log('Technique trace steps:');
for (const [technique, count] of [...techniqueSteps].sort((a, b) => a[0].localeCompare(b[0]))) {
  console.log(`- ${technique}: ${count}`);
}
console.log(`PASS: ${cases}/${SIZES.length * CASES_PER_SIZE} known-valid partial-board cases preserved all soundness invariants.`);
