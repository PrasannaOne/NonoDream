import test from 'node:test';
import assert from 'node:assert/strict';
import { createPreloadPlan } from '../web-port/puzzle-preloader.js';
import { generatePreloadedPuzzle } from '../web-port/puzzle-preload-core.js';
import { createPuzzlePreloader } from '../web-port/puzzle-preloader.js';
import { getTargetDifficultyPercentile } from '../web-port/adaptive-generator.js';

test('preload identity is pinned to the Bayesian-selected grid size', () => {
  const plan = createPreloadPlan({
    level: 9,
    difficulty: 'normal',
    size: 15,
    mastery: 0.72,
    skillProfile: { 'forcing-pair-proof': { observations: 2, readiness: 0.8 } },
    journeySeed: '0123456789abcdef0123456789abcdef',
    recentFingerprints: ['0123456789abcdef'],
    recentVisualPatterns: ['5:' + '0'.repeat(25)],
    recentCluePatterns: ['c1:' + Array(16).fill(500).join('.')]
  });
  assert.equal(plan.size, 15);
  assert.ok(plan.seed.endsWith(':normal:9:15'));
  assert.ok(plan.key.includes('15'));
  assert.equal(plan.mastery, 0.72);
  assert.equal(plan.candidateCount, 3);
  assert.equal(plan.avoidVisualPatterns.length, 1);
  assert.equal(plan.avoidCluePatterns.length, 1);
  assert.equal(plan.skillProfile['forcing-pair-proof'].observations, 2);
});

test('candidate pool size is part of deterministic preload identity', () => {
  const base = {
    level: 14,
    difficulty: 'easy',
    size: 15,
    journeySeed: '0123456789abcdef0123456789abcdef',
    mastery: 0.9
  };
  const standard = createPreloadPlan({ ...base, candidateCount: 3 });
  const expert = createPreloadPlan({ ...base, candidateCount: 5 });
  assert.equal(standard.candidateCount, 3);
  assert.equal(expert.candidateCount, 5);
  assert.notEqual(standard.key, expert.key);
});

test('worker-side generator honours the requested adaptive size', () => {
  const plan = createPreloadPlan({
    level: 2,
    difficulty: 'easy',
    size: 13,
    journeySeed: 'abcdef0123456789abcdef0123456789'
  });
  const result = generatePreloadedPuzzle(plan);
  assert.equal(result.puzzle.width, 13);
  assert.ok(typeof result.puzzle.visualSignature === 'string');
  assert.equal(result.puzzle.height, 13);
  assert.ok(result.seed === plan.seed || result.seed.startsWith(`${plan.seed}:candidate:`));
  assert.equal(result.analysis.solved, true);
  assert.equal(result.selection.candidatesEvaluated, 3);
});


test('invalidating a pending preload terminates stale work and recreates the worker on demand', () => {
  const workers = [];
  const factory = () => {
    const listeners = new Map();
    const worker = {
      terminated: false,
      addEventListener(type, callback) { listeners.set(type, callback); },
      postMessage(message) { this.lastMessage = message; },
      terminate() { this.terminated = true; },
      emit(type, data) { listeners.get(type)?.({ data }); }
    };
    workers.push(worker);
    return worker;
  };
  const coordinator = createPuzzlePreloader(factory);
  const base = {
    level: 31, difficulty: 'normal', size: 10,
    journeySeed: 'fedcba9876543210fedcba9876543210', mastery: 0.4
  };
  const first = createPreloadPlan(base);
  const second = createPreloadPlan({ ...base, level: 32 });

  assert.equal(coordinator.request(first), true);
  assert.equal(workers.length, 1);
  coordinator.invalidate();
  assert.equal(workers[0].terminated, true);
  assert.equal(coordinator.getState().pending, false);

  assert.equal(coordinator.request(second), true);
  assert.equal(workers.length, 2);
  assert.notEqual(workers[1], workers[0]);
  workers[0].emit('message', { id: 1, planKey: first.key, puzzle: { level: first.level }, level: first.level, seed: first.seed });
  assert.equal(coordinator.take(first.key), null);
  coordinator.dispose();
  assert.equal(workers[1].terminated, true);
});

test('preloader retains the selected puzzle analysis and candidate metadata', () => {
  const listeners = new Map();
  const worker = {
    addEventListener(type, callback) { listeners.set(type, callback); },
    postMessage() {},
    terminate() {}
  };
  const coordinator = createPuzzlePreloader(() => worker);
  const plan = createPreloadPlan({
    level: 3,
    difficulty: 'easy',
    size: 7,
    journeySeed: 'fedcba9876543210fedcba9876543210',
    mastery: 0.45,
    candidateCount: 3
  });
  assert.equal(coordinator.request(plan), true);
  const generated = generatePreloadedPuzzle(plan);
  listeners.get('message')({ data: { id: 1, ...generated } });
  const ready = coordinator.take(plan.key);
  assert.ok(ready);
  assert.equal(ready.generated.fingerprint, generated.puzzle.fingerprint);
  assert.equal(ready.analysis.score, generated.analysis.score);
  assert.equal(ready.selection.selectedRank, generated.selection.selectedRank);
  coordinator.dispose();
});

test('solution-pattern history is part of preload identity and is passed to the worker generator', () => {
  const priorPattern = '8:' + '0'.repeat(64);
  const base = {
    level: 5,
    difficulty: 'easy',
    size: 8,
    journeySeed: 'fedcba9876543210fedcba9876543210',
    mastery: 0.3,
    candidateCount: 1
  };
  const withoutHistory = createPreloadPlan(base);
  const withHistory = createPreloadPlan({ ...base, recentVisualPatterns: [priorPattern], recentCluePatterns: ['c1:' + Array(16).fill(250).join('.')] });
  assert.notEqual(withoutHistory.key, withHistory.key);
  assert.deepEqual(withHistory.avoidVisualPatterns, [priorPattern]);
  assert.equal(withHistory.avoidCluePatterns.length, 1);
  const result = generatePreloadedPuzzle(withHistory);
  assert.notEqual(result.puzzle.visualSignature, priorPattern);
});

test('clue-pattern history changes preload identity independently of solution-pattern history', () => {
  const base = { level: 12, difficulty: 'easy', size: 9, journeySeed: '1234567890abcdef1234567890abcdef', mastery: 0.4, candidateCount: 1 };
  const first = createPreloadPlan(base);
  const second = createPreloadPlan({ ...base, recentCluePatterns: ['c2:' + Array(34).fill(400).join('.') + ':0=18'] });
  assert.notEqual(first.key, second.key);
  assert.equal(second.avoidCluePatterns.length, 1);
});


test('difficulty feedback is part of preload identity and reaches worker generation', () => {
  const base = {
    level: 21,
    difficulty: 'easy',
    size: 8,
    journeySeed: 'abcdefabcdefabcdefabcdefabcdefab',
    mastery: 0.6,
    candidateCount: 1
  };
  const plain = createPreloadPlan(base);
  const rated = createPreloadPlan({ ...base, recentDifficultyFeedback: [{ rating: 'too-easy' }] });
  assert.notEqual(plain.key, rated.key);
  assert.deepEqual(rated.difficultyFeedback, [{ rating: 'too-easy' }]);
  const result = generatePreloadedPuzzle(rated);
  assert.ok(result.selection.feedbackAdjustment > 0);
});


test('pace signal is included in preload identity and reaches worker difficulty selection', () => {
  const base = { level: 17, difficulty: 'easy', size: 9, journeySeed: 'abcdefabcdefabcdefabcdefabcdefab', mastery: 0.35, candidateCount: 3 };
  const steady = createPreloadPlan({ ...base, paceSignal: 0 });
  const fast = createPreloadPlan({ ...base, paceSignal: 0.9 });
  assert.notEqual(steady.key, fast.key);
  assert.equal(fast.paceSignal, 0.9);
  const generated = generatePreloadedPuzzle(fast);
  assert.ok(generated.selection.targetPercentile > getTargetDifficultyPercentile(steady.mastery, steady.difficultyFeedback, steady.paceSignal));
  assert.equal(generated.selection.paceSignal, 0.9);
});

test('experienced Worker preload receives four-line budget while the app fallback remains separate', () => {
  const plan = createPreloadPlan({
    level: 134,
    difficulty: 'hard',
    size: 15,
    journeySeed: '0123456789abcdef0123456789abcdef',
    mastery: 0.96,
    candidateCount: 1,
    skillProfile: { 'four-line-consistency': { observations: 0, readiness: 0.5 } }
  });
  const result = generatePreloadedPuzzle(plan);
  assert.equal(result.selection.maxFourLineChecks, 50000);
  assert.ok(result.analysis.solved);
});


test('five-line reasoning reaches the Worker only after four-line readiness; foreground fallback stays disabled', () => {
  const plan = createPreloadPlan({
    level: 151,
    difficulty: 'hard',
    size: 8,
    journeySeed: '0123456789abcdef0123456789abcdef',
    mastery: 0.97,
    candidateCount: 1,
    skillProfile: {
      'four-line-consistency': { observations: 2, readiness: 0.90 },
      'five-line-consistency': { observations: 0, readiness: 0.5 }
    }
  });
  const result = generatePreloadedPuzzle(plan);
  assert.equal(result.selection.maxFiveLineChecks, 6000);
  assert.ok(result.selection.fiveLineChecks <= result.selection.maxFiveLineChecks);
  assert.ok(result.analysis.solved);
});


test('Worker preload reports five-line proof work across every candidate, not only the selected candidate', { timeout: 30000 }, () => {
  const skillProfile = {
    'four-line-consistency': { observations: 8, readiness: 1 },
    'five-line-consistency': { observations: 8, readiness: 1 }
  };
  const plan = createPreloadPlan({
    level: 41,
    difficulty: 'hard',
    size: 8,
    journeySeed: '0123456789abcdef0123456789abcdef',
    mastery: 1,
    paceSignal: 0,
    skillProfile,
    candidateCount: 3
  });
  const result = generatePreloadedPuzzle(plan);
  assert.equal(result.selection.maxFiveLineChecks, 50000);
  assert.equal(result.selection.fiveLineBatchBudget, 150000);
  assert.equal(result.selection.fiveLineCandidateWork.length, result.selection.candidatesEvaluated);
  assert.equal(result.selection.fiveLineCandidatesWithWork,
    result.selection.fiveLineCandidateWork.filter(item => item.checks > 0 || item.patternRemovals > 0).length);
  assert.equal(result.selection.fiveLineBatchChecks,
    result.selection.fiveLineCandidateWork.reduce((sum, item) => sum + item.checks, 0));
  assert.equal(result.selection.maxFiveLineCandidateChecks,
    Math.max(0, ...result.selection.fiveLineCandidateWork.map(item => item.checks)));
  const selected = result.selection.fiveLineCandidateWork.filter(item => item.selected);
  assert.equal(selected.length, 1);
  assert.equal(selected[0].seed, result.seed);
  for (const item of result.selection.fiveLineCandidateWork) {
    assert.ok(Object.isFrozen(item));
    assert.ok(item.checks >= 0 && item.checks <= 50000);
    assert.ok(item.patternRemovals >= 0);
    assert.equal(typeof item.seed, 'string');
    assert.equal(typeof item.score, 'number');
    assert.ok(item.engineRelativeDifficultyPercentile === null || Number.isFinite(item.engineRelativeDifficultyPercentile));
  }
});
