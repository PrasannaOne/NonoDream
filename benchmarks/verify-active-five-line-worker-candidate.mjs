import assert from 'node:assert/strict';
import { generatePreloadedPuzzle } from '../web-port/puzzle-preload-core.js';
import { countSolutionsIndependentlyDetailed } from './independent-row-mask-oracle.js';

const seed = 'nonodream-v1-17-five-line-active-worker-12x12-006';
const skillProfile = {
  'single-cell-contradiction-proof': { readiness: 1, observations: 20 },
  'forcing-pair-proof': { readiness: 1, observations: 18 },
  'line-pattern-contradiction-proof': { readiness: 1, observations: 9 },
  'three-line-consistency': { readiness: 1, observations: 8 },
  'four-line-consistency': { readiness: 1, observations: 8 },
  'five-line-consistency': { readiness: 1, observations: 8 },
  'paired-line-consistency': { readiness: 1, observations: 8 }
};

const result = generatePreloadedPuzzle({
  key: `${seed}:plan`,
  level: 123,
  difficulty: 'hard',
  size: 12,
  seed,
  journeySeed: 'nonodream-v117-five-line-worker-stress-journey-0001',
  mastery: 1,
  paceSignal: 0,
  skillProfile,
  candidateCount: 5,
  avoidFingerprints: [],
  avoidVisualPatterns: [],
  avoidCluePatterns: [],
  difficultyFeedback: []
});

const active = result.selection.fiveLineCandidateWork.find(item => item.checks > 0 || item.patternRemovals > 0);
assert.ok(active, 'the fixed 12×12 preload batch must reproduce a five-line-active candidate');
assert.equal(active.seed, `${seed}:candidate:1`);
assert.equal(active.selected, true);
assert.equal(active.checks, 49912);
assert.equal(active.patternRemovals, 2);
assert.equal(active.score, 137.869);
assert.equal(active.engineRelativeDifficultyPercentile, 0.975);
assert.equal(result.puzzle.fingerprint, '35068333be30c319');
assert.equal(result.analysis.solved, true);

const exact = countSolutionsIndependentlyDetailed(result.puzzle.clues, 12, 12, 2, 5_000_000);
assert.equal(exact.complete, true);
assert.equal(exact.exhausted, false);
assert.equal(exact.count, 1);
assert.equal(exact.nodes, 946352);
assert.equal(exact.orientation, 'columns');

console.log(JSON.stringify({
  benchmark: 'reproducible-active-five-line-worker-candidate-v1',
  seed,
  selectedCandidateSeed: active.seed,
  selected: active.selected,
  grid: '12x12',
  fingerprint: result.puzzle.fingerprint,
  fiveLineChecks: active.checks,
  patternRemovals: active.patternRemovals,
  engineScore: active.score,
  engineRelativeDifficultyPercentile: active.engineRelativeDifficultyPercentile,
  independentlyVerifiedExactSolutions: exact.count,
  oracleNodes: exact.nodes,
  oracleOrientation: exact.orientation,
  oracleCompleted: exact.complete,
  caveat: 'The current solver also solves this candidate without five-line reasoning; this script proves reproducible active budget use and uniqueness, not necessity of the technique or human difficulty.'
}, null, 2));
