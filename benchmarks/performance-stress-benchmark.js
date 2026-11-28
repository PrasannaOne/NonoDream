import { performance } from 'node:perf_hooks';
import { generateAdaptivePuzzle } from '../web-port/adaptive-generator.js';

const SAMPLE_COUNT = Number.isSafeInteger(Number(process.env.SAMPLES))
  ? Math.max(3, Math.min(30, Number(process.env.SAMPLES))) : 8;
const GRID_SIZE = 15;
const CANDIDATE_COUNT = 3;
const canForceGc = typeof global.gc === 'function';
const expertSkillProfile = Object.fromEntries([
  ['single-cell-contradiction-proof', { readiness: 0.88, observations: 20 }],
  ['forcing-pair-proof', { readiness: 0.87, observations: 18 }],
  ['line-pattern-contradiction-proof', { readiness: 0.92, observations: 9 }]
]);

function rounded(value) { return Number(value.toFixed(2)); }
function summarize(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    mean: values.reduce((sum, value) => sum + value, 0) / values.length,
    median: sorted[Math.floor((sorted.length - 1) / 2)],
    p90: sorted[Math.max(0, Math.ceil(sorted.length * 0.9) - 1)],
    max: sorted.at(-1)
  };
}
function memory() {
  const value = process.memoryUsage();
  return { heapUsed: value.heapUsed, rss: value.rss, external: value.external, arrayBuffers: value.arrayBuffers };
}
function delta(after, before, field) { return after[field] - before[field]; }

// Warm the exact path before collecting timing and memory observations.
generateAdaptivePuzzle({
  level: 1, seed: 'nonodream-v110-memory-warmup', size: GRID_SIZE,
  mastery: 0.95, skillProfile: expertSkillProfile, candidateCount: CANDIDATE_COUNT,
  maxAttempts: 500
});
if (canForceGc) global.gc();

const timings = [];
const transientHeapDeltas = [];
const retainedHeapDeltas = [];
const retainedExternalDeltas = [];
const rssDeltas = [];
let totalValidated = 0;
let totalCandidateFailures = 0;
let totalNestedProbes = 0;
let totalFourLineChecks = 0;
let totalFourLinePatternRemovals = 0;
let observedFourLineBudget = 0;

for (let sample = 0; sample < SAMPLE_COUNT; sample++) {
  if (canForceGc) global.gc();
  const before = memory();
  const started = performance.now();
  const result = generateAdaptivePuzzle({
    level: sample + 1,
    seed: `nonodream-v1-10-performance-15x15-${String(sample).padStart(3, '0')}`,
    size: GRID_SIZE,
    mastery: 0.95,
    skillProfile: expertSkillProfile,
    candidateCount: CANDIDATE_COUNT,
    maxAttempts: 500
  });
  const elapsed = performance.now() - started;
  const afterGeneration = memory();
  if (!result.puzzle || result.puzzle.solution.length !== GRID_SIZE || result.selection.candidatesEvaluated < 1) {
    throw new Error(`Invalid adaptive generation output in sample ${sample}`);
  }
  timings.push(elapsed);
  transientHeapDeltas.push(Math.max(0, delta(afterGeneration, before, 'heapUsed')));
  rssDeltas.push(delta(afterGeneration, before, 'rss'));
  totalValidated += result.selection.candidatesEvaluated;
  totalCandidateFailures += result.selection.candidateFailures;
  totalNestedProbes += result.selection.nestedLinePatternProbes || 0;
  totalFourLineChecks += result.selection.fourLineChecks || 0;
  totalFourLinePatternRemovals += result.selection.fourLinePatternRemovals || 0;
  observedFourLineBudget = Math.max(observedFourLineBudget, result.selection.maxFourLineChecks || 0);
  if (canForceGc) {
    global.gc();
    const afterGc = memory();
    retainedHeapDeltas.push(delta(afterGc, before, 'heapUsed'));
    retainedExternalDeltas.push(delta(afterGc, before, 'external'));
  }
}

const timing = summarize(timings);
const maxTransientHeap = Math.max(...transientHeapDeltas);
const maxRetainedHeap = retainedHeapDeltas.length ? Math.max(...retainedHeapDeltas) : null;
const maxRssDelta = Math.max(...rssDeltas);
console.log('# NonoDream 15×15 adaptive generation stress and memory benchmark');
console.log(`Runtime: ${process.version}; ${process.platform}/${process.arch}; ${SAMPLE_COUNT} measured runs; ${CANDIDATE_COUNT} candidates requested per run.`);
console.log('Path includes puzzle generation, clue/shape gates, production solver, uniqueness, trace analysis, difficulty ranking and novelty tie-breakers.');
console.log(`Profile: experienced mastery 0.95 with technique-specific evidence; grid size fixed at ${GRID_SIZE}×${GRID_SIZE}.`);
console.log('');
console.log('| Measure | Result |');
console.log('|---|---:|');
console.log(`| Successful generation runs | ${timings.length}/${SAMPLE_COUNT} |`);
console.log(`| Candidate validations | ${totalValidated} |`);
console.log(`| Candidate failures | ${totalCandidateFailures} |`);
console.log(`| Nested line-pattern probes (selected candidates) | ${totalNestedProbes} |`);
console.log(`| Four-line check budget per candidate | ${observedFourLineBudget} |`);
console.log(`| Four-line checks in selected candidates | ${totalFourLineChecks} |`);
console.log(`| Four-line patterns removed in selected candidates | ${totalFourLinePatternRemovals} |`);
console.log(`| Mean latency | ${rounded(timing.mean)} ms |`);
console.log(`| Median latency | ${rounded(timing.median)} ms |`);
console.log(`| P90 latency | ${rounded(timing.p90)} ms |`);
console.log(`| Maximum latency | ${rounded(timing.max)} ms |`);
console.log(`| Maximum observed heap-used increase before GC | ${(maxTransientHeap / 1024).toFixed(1)} KiB |`);
console.log(`| Maximum retained heap delta after forced GC | ${maxRetainedHeap === null ? 'GC unavailable' : `${(maxRetainedHeap / 1024).toFixed(1)} KiB`} |`);
console.log(`| Maximum retained external-memory delta after forced GC | ${retainedExternalDeltas.length ? `${(Math.max(...retainedExternalDeltas) / 1024).toFixed(1)} KiB` : 'GC unavailable'} |`);
console.log(`| Maximum RSS delta during measured generation | ${(maxRssDelta / 1024).toFixed(1)} KiB |`);
console.log('');
console.log(`GC available: ${canForceGc ? 'yes (explicit GC used between samples)' : 'no (heap deltas are less comparable)'}.`);
console.log('Memory values are Node process observations, not browser heap peaks, Android device measurements or device-independent guarantees.');
console.log('A negative retained delta can occur when garbage collection releases previously retained runtime objects; it is not a negative allocation.');
