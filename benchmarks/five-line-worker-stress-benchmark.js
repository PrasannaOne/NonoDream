import { performance } from 'node:perf_hooks';
import { generatePreloadedPuzzle } from '../web-port/puzzle-preload-core.js';
import { getGenerationFiveLineBudget } from '../web-port/adaptive-generator.js';

const SAMPLE_COUNT = Number.isSafeInteger(Number(process.env.SAMPLES))
  ? Math.max(3, Math.min(12, Number(process.env.SAMPLES))) : 8;
const GRID_SIZE = Number.isInteger(Number(process.env.GRID_SIZE)) ? Math.max(5, Math.min(15, Number(process.env.GRID_SIZE))) : 12;
const CANDIDATE_COUNT = 5;
const mastery = 1;
const skillProfile = {
  'single-cell-contradiction-proof': { readiness: 1, observations: 20 },
  'forcing-pair-proof': { readiness: 1, observations: 18 },
  'line-pattern-contradiction-proof': { readiness: 1, observations: 9 },
  'three-line-consistency': { readiness: 1, observations: 8 },
  'four-line-consistency': { readiness: 1, observations: 8 },
  'five-line-consistency': { readiness: 1, observations: 8 },
  'paired-line-consistency': { readiness: 1, observations: 8 }
};
const fiveLineBudget = getGenerationFiveLineBudget(mastery, skillProfile);
if (fiveLineBudget !== 50000) throw new Error(`Expected fully-ready five-line budget 50000, received ${fiveLineBudget}.`);
const canForceGc = typeof global.gc === 'function';
const memory = () => process.memoryUsage();
const rounded = value => Number(value.toFixed(2));
const summarize = values => {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    mean: rounded(values.reduce((sum, value) => sum + value, 0) / values.length),
    median: rounded(sorted[Math.floor((sorted.length - 1) / 2)]),
    p90: rounded(sorted[Math.max(0, Math.ceil(sorted.length * 0.9) - 1)]),
    max: rounded(sorted.at(-1))
  };
};

// Warm the shared Worker-preload core, but do not include warm-up in timings.
generatePreloadedPuzzle({
  key: 'nonodream-v117-five-line-worker-warmup', level: 99, difficulty: 'hard', size: GRID_SIZE,
  seed: 'nonodream-v117-five-line-worker-warmup-seed', journeySeed: 'nonodream-v117-five-line-worker-warmup-journey',
  mastery, paceSignal: 0, skillProfile, candidateCount: 1,
  avoidFingerprints: [], avoidVisualPatterns: [], avoidCluePatterns: [], difficultyFeedback: []
});
if (canForceGc) global.gc();

const timings = [];
const heapDeltas = [];
const retainedDeltas = [];
const rssDeltas = [];
const runs = [];
let candidatesEvaluated = 0;
let candidateFailures = 0;
let candidatesWithFiveLineWork = 0;
let batchFiveLineChecks = 0;
let maximumCandidateChecks = 0;
let maximumPatternRemovals = 0;

for (let sample = 0; sample < SAMPLE_COUNT; sample++) {
  if (canForceGc) global.gc();
  const before = memory();
  const started = performance.now();
  const seed = `nonodream-v1-17-five-line-active-worker-${GRID_SIZE}x${GRID_SIZE}-${String(sample).padStart(3, '0')}`;
  const result = generatePreloadedPuzzle({
    key: `${seed}:plan`,
    level: 117 + sample,
    difficulty: 'hard',
    size: GRID_SIZE,
    seed,
    journeySeed: 'nonodream-v117-five-line-worker-stress-journey-0001',
    mastery,
    paceSignal: 0,
    skillProfile,
    candidateCount: CANDIDATE_COUNT,
    avoidFingerprints: [],
    avoidVisualPatterns: [],
    avoidCluePatterns: [],
    difficultyFeedback: []
  });
  const elapsedMs = performance.now() - started;
  const after = memory();
  const work = result.selection.fiveLineCandidateWork;
  if (!Array.isArray(work) || work.length !== result.selection.candidatesEvaluated) {
    throw new Error(`Candidate-level five-line diagnostics missing in run ${sample}.`);
  }
  if (result.selection.maxFiveLineChecks !== fiveLineBudget) throw new Error('Worker preload did not receive the expected five-line budget.');
  if (result.puzzle.width !== GRID_SIZE || result.puzzle.height !== GRID_SIZE || result.analysis.solved !== true) {
    throw new Error(`Invalid generated puzzle in run ${sample}.`);
  }
  if (work.some(item => item.checks > fiveLineBudget)) throw new Error(`Five-line proof cap exceeded in run ${sample}.`);
  timings.push(elapsedMs);
  heapDeltas.push(Math.max(0, after.heapUsed - before.heapUsed));
  rssDeltas.push(after.rss - before.rss);
  candidatesEvaluated += result.selection.candidatesEvaluated;
  candidateFailures += result.selection.candidateFailures;
  candidatesWithFiveLineWork += result.selection.fiveLineCandidatesWithWork;
  batchFiveLineChecks += result.selection.fiveLineBatchChecks;
  maximumCandidateChecks = Math.max(maximumCandidateChecks, result.selection.maxFiveLineCandidateChecks);
  maximumPatternRemovals = Math.max(maximumPatternRemovals, ...work.map(item => item.patternRemovals));
  let retainedHeapDelta = null;
  if (canForceGc) {
    global.gc();
    retainedHeapDelta = memory().heapUsed - before.heapUsed;
    retainedDeltas.push(retainedHeapDelta);
  }
  runs.push({
    seed,
    elapsedMs: rounded(elapsedMs),
    candidatesEvaluated: result.selection.candidatesEvaluated,
    candidateFailures: result.selection.candidateFailures,
    selectedSeed: result.seed,
    selectedFiveLineChecks: result.selection.fiveLineChecks,
    fiveLineCandidateWork: work,
    batchFiveLineChecks: result.selection.fiveLineBatchChecks,
    heapIncreaseKiB: rounded(Math.max(0, after.heapUsed - before.heapUsed) / 1024),
    retainedHeapDeltaKiB: retainedHeapDelta === null ? null : rounded(retainedHeapDelta / 1024),
    rssDeltaKiB: rounded((after.rss - before.rss) / 1024)
  });
}

console.log(JSON.stringify({
  benchmark: 'five-line-active-worker-preload-stress-v1',
  path: 'generatePreloadedPuzzle shared core invoked exactly as the Worker message handler invokes it; not a browser Worker thread measurement',
  runtime: { node: process.version, platform: process.platform, architecture: process.arch, explicitGc: canForceGc },
  profile: { mastery, techniqueObservations: 8, techniqueReadiness: 1, fiveLineBudgetPerCandidate: fiveLineBudget },
  grid: `${GRID_SIZE}x${GRID_SIZE}`,
  candidateCountRequested: CANDIDATE_COUNT,
  sampleCount: SAMPLE_COUNT,
  result: {
    successfulRuns: timings.length,
    candidatesEvaluated,
    candidateFailures,
    candidatesWithFiveLineWork,
    batchFiveLineChecks,
    maximumCandidateChecks,
    maximumPatternRemovals,
    latencyMs: summarize(timings),
    maximumTransientHeapIncreaseKiB: rounded(Math.max(...heapDeltas) / 1024),
    maximumRetainedHeapDeltaAfterGcKiB: retainedDeltas.length ? rounded(Math.max(...retainedDeltas) / 1024) : null,
    maximumRssDeltaKiB: rounded(Math.max(...rssDeltas) / 1024)
  },
  runs,
  scope: 'Synthetic fully-ready Bayesian profile. Measures the Worker-preload shared core with five-line budget enabled on every candidate. Candidate-level counters disclose whether generated puzzles actually consumed that budget. It does not model browser Worker isolation or Android devices.'
}, null, 2));
