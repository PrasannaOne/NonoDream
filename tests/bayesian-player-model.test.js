import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOutcomeEvidence,
  createInitialPlayerModel,
  getPlayerMastery,
  normalizePlayerModel,
  recordPuzzleOutcome,
  recordDifficultyFeedback,
  consumeGridFeedbackNudge,
  getDifficultyFeedbackAdjustment
} from '../web-port/bayesian-player-model.js';
import { selectAdaptiveGridSize } from '../web-port/adaptive-controller.js';

test('new player starts with a conservative prior and neutral 7x7 grid', () => {
  const model = createInitialPlayerModel();
  assert.equal(getPlayerMastery(model), 0.3);
  assert.equal(selectAdaptiveGridSize(model).gridSize, 7);
});

test('incomplete puzzles do not count as failures', () => {
  const before = createInitialPlayerModel();
  const after = recordPuzzleOutcome(before, { completed: false, hints: 3, mistakes: 8 });
  assert.equal(after.alpha, before.alpha);
  assert.equal(after.beta, before.beta);
  assert.equal(after.observations, 0);
});

test('clean completions increase mastery evidence', () => {
  const before = createInitialPlayerModel();
  const after = recordPuzzleOutcome(before, {
    completed: true, gridSize: 5, hints: 0, mistakes: 0, restarts: 0
  });
  assert.ok(getPlayerMastery(after) > getPlayerMastery(before));
  assert.equal(after.observations, 1);
});

test('hints and mistakes reduce the strength of success evidence', () => {
  const initial = createInitialPlayerModel();
  const clean = recordPuzzleOutcome(initial, { completed: true, gridSize: 5 });
  const assisted = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 5, hints: 3, mistakes: 7, restarts: 2
  });
  assert.ok(getPlayerMastery(clean) > getPlayerMastery(assisted));
});

test('slow or untimed clean play progresses steadily and remains inside supported grid bounds', () => {
  let model = createInitialPlayerModel();
  let previousSize = 7;
  for (let i = 0; i < 80; i++) {
    model = recordPuzzleOutcome(model, {
      completed: true, gridSize: previousSize, hints: 0, mistakes: 0, restarts: 0
    });
    const next = selectAdaptiveGridSize(model, { previousSize });
    assert.ok(next.gridSize >= previousSize - 1);
    assert.ok(next.gridSize <= previousSize + 1);
    assert.ok(next.gridSize >= 5 && next.gridSize <= 15);
    previousSize = next.gridSize;
  }
  assert.equal(previousSize, 15);
});

test('malformed player models are normalised safely', () => {
  const model = normalizePlayerModel({ alpha: -3, beta: 'bad', lastGridSize: 999 });
  assert.equal(model.alpha, 3);
  assert.equal(model.beta, 7);
  assert.equal(model.lastGridSize, 15);
});


test('completion evidence is normalised for grid area and action volume', () => {
  const small = calculateOutcomeEvidence({
    gridSize: 5, hints: 1, mistakes: 2, actions: 20, restarts: 1
  });
  const large = calculateOutcomeEvidence({
    gridSize: 15, hints: 9, mistakes: 18, actions: 180, restarts: 1
  });
  assert.equal(small.evidence, large.evidence);
  assert.equal(small.mistakeRate, large.mistakeRate);
  assert.equal('undoRate' in small, false);
  assert.equal('undoPressure' in small, false);
  const legacy = calculateOutcomeEvidence({ gridSize: 7, hints: 0, mistakes: 0, actions: 49, undoActions: 40, restarts: 0 });
  const current = calculateOutcomeEvidence({ gridSize: 7, hints: 0, mistakes: 0, actions: 49, restarts: 0 });
  assert.equal(legacy.evidence, current.evidence);
  assert.equal('undoActions' in normalizePlayerModel({ recentOutcomes: [{ undoActions: 4 }] }).recentOutcomes[0], false);
});

test('elapsed time is retained for future calibration but does not penalise slower players', () => {
  const initial = createInitialPlayerModel();
  const fast = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 8, hints: 0, mistakes: 1, actions: 80, elapsedMs: 120_000
  });
  const slow = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 8, hints: 0, mistakes: 1, actions: 80, elapsedMs: 1_200_000
  });
  assert.equal(fast.alpha, slow.alpha);
  assert.equal(fast.beta, slow.beta);
  assert.equal(fast.recentOutcomes[0].elapsedMs, 120_000);
  assert.equal(slow.recentOutcomes[0].elapsedMs, 1_200_000);
});


test('optional difficulty feedback is stored locally, bounded, and replaceable for the same puzzle', () => {
  const initial = createInitialPlayerModel();
  const rated = recordDifficultyFeedback(initial, 'too-easy', {
    level: 3, fingerprint: '0123456789abcdef', gridSize: 7, difficultyScore: 12.5
  });
  assert.equal(rated.recentDifficultyFeedback.length, 1);
  assert.equal(rated.recentDifficultyFeedback[0].rating, 'too-easy');
  assert.equal(rated.recentDifficultyFeedback[0].gridSize, 7);
  const changed = recordDifficultyFeedback(rated, 'about-right', {
    level: 3, fingerprint: '0123456789abcdef', gridSize: 7, difficultyScore: 12.5
  });
  assert.equal(changed.recentDifficultyFeedback.length, 1);
  assert.equal(changed.recentDifficultyFeedback[0].rating, 'about-right');
  assert.equal(recordDifficultyFeedback(changed, 'too-hard', { level: 4 }).recentDifficultyFeedback.length, 1);
});

test('old player-model saves migrate without losing Bayesian evidence and start with empty ratings', () => {
  const old = normalizePlayerModel({ schemaVersion: 3, alpha: 8, beta: 4, observations: 12 });
  assert.equal(old.schemaVersion, 12);
  assert.equal(old.alpha, 8);
  assert.equal(old.beta, 4);
  assert.deepEqual(old.recentDifficultyFeedback, []);
});

test('difficulty feedback is bounded, recent-weighted, and independent of grid-size mastery', () => {
  const easy = Array(3).fill({ rating: 'too-easy' });
  const hard = Array(3).fill({ rating: 'too-hard' });
  const balanced = [{ rating: 'too-easy' }, { rating: 'too-hard' }];
  assert.ok(getDifficultyFeedbackAdjustment(easy) > 0);
  assert.ok(getDifficultyFeedbackAdjustment(hard) < 0);
  assert.ok(Math.abs(getDifficultyFeedbackAdjustment(balanced)) < 0.27);
  assert.equal(getDifficultyFeedbackAdjustment([]), 0);
  const initial = createInitialPlayerModel();
  const rated = recordDifficultyFeedback(initial, 'too-easy', { level: 1, fingerprint: 'fedcba9876543210' });
  assert.equal(rated.alpha, initial.alpha);
  assert.equal(rated.beta, initial.beta);
  assert.equal(rated.lastGridSize, initial.lastGridSize);
});


test('repeated human difficulty feedback gently nudges grid size by one step', () => {
  const base = { ...createInitialPlayerModel(), alpha: 3, beta: 1, lastGridSize: 10 };
  const tooHard = {
    ...base,
    pendingGridFeedbackNudge: -1,
    recentDifficultyFeedback: [
      { rating: 'too-hard', level: 1, fingerprint: '0000000000000001', gridSize: 10 },
      { rating: 'too-hard', level: 2, fingerprint: '0000000000000002', gridSize: 10 }
    ]
  };
  const tooEasy = {
    ...base,
    pendingGridFeedbackNudge: 1,
    recentDifficultyFeedback: [
      { rating: 'too-easy', level: 1, fingerprint: '0000000000000001', gridSize: 10 },
      { rating: 'too-easy', level: 2, fingerprint: '0000000000000002', gridSize: 10 }
    ]
  };
  const hardNext = selectAdaptiveGridSize(tooHard, { previousSize: 10 });
  const easyNext = selectAdaptiveGridSize(tooEasy, { previousSize: 10 });
  assert.equal(hardNext.feedbackNudge, -1);
  assert.equal(easyNext.feedbackNudge, 1);
  assert.equal(hardNext.gridSize, 9);
  assert.equal(easyNext.gridSize, 11);
});


test('difficulty feedback grid nudges respect the 5x5 and 15x15 boundaries', () => {
  const base = { ...createInitialPlayerModel(), alpha: 3, beta: 1 };
  const rated = (rating, startLevel) => ({
    ...base,
    lastGridSize: startLevel,
    pendingGridFeedbackNudge: rating === 'too-hard' ? -1 : 1,
    recentDifficultyFeedback: [1, 2].map(offset => ({
      rating, level: offset, fingerprint: offset.toString(16).padStart(16, '0'), gridSize: startLevel
    }))
  });
  assert.equal(selectAdaptiveGridSize(rated('too-hard', 5), { previousSize: 5 }).gridSize, 5);
  assert.equal(selectAdaptiveGridSize(rated('too-easy', 15), { previousSize: 15 }).gridSize, 15);
});

test('mixed difficulty ratings do not force a grid-size nudge', () => {
  const base = { ...createInitialPlayerModel(), alpha: 3, beta: 1, lastGridSize: 10 };
  const model = {
    ...base,
    recentDifficultyFeedback: [
      { rating: 'too-hard', level: 1, fingerprint: '0000000000000001', gridSize: 10 },
      { rating: 'too-easy', level: 2, fingerprint: '0000000000000002', gridSize: 10 },
      { rating: 'about-right', level: 3, fingerprint: '0000000000000003', gridSize: 10 }
    ]
  };
  const decision = selectAdaptiveGridSize(model, { previousSize: 10 });
  assert.equal(decision.feedbackNudge, 0);
  assert.ok(Math.abs(decision.gridSize - 10) <= 1);
});

test('malformed difficulty-feedback records are dropped during model normalisation', () => {
  const model = normalizePlayerModel({
    ...createInitialPlayerModel(),
    recentDifficultyFeedback: [
      { rating: 'too-hard', level: 1, fingerprint: 'not-a-fingerprint' },
      { rating: 'unknown', level: 2, fingerprint: '0000000000000002' },
      { rating: 'too-easy', level: 3, fingerprint: '0000000000000003' }
    ]
  });
  assert.equal(model.recentDifficultyFeedback.length, 1);
  assert.equal(model.recentDifficultyFeedback[0].rating, 'too-easy');
});


test('schema-4 feedback saves migrate to schema 12 without losing ratings or Bayesian evidence', () => {
  const old = normalizePlayerModel({
    schemaVersion: 4, alpha: 12, beta: 5, observations: 17,
    recentDifficultyFeedback: [
      { rating: 'too-hard', level: 1, fingerprint: '0000000000000001', gridSize: 10 },
      { rating: 'too-hard', level: 2, fingerprint: '0000000000000002', gridSize: 10 }
    ]
  });
  assert.equal(old.schemaVersion, 12);
  assert.equal(old.alpha, 12);
  assert.equal(old.beta, 5);
  assert.equal(old.recentDifficultyFeedback.length, 2);
  assert.equal(old.pendingGridFeedbackNudge, 0);
});

test('repeated ratings create a one-shot grid adjustment that can be consumed', () => {
  const initial = createInitialPlayerModel();
  const first = recordDifficultyFeedback(initial, 'too-hard', { level: 1, fingerprint: '0000000000000001', gridSize: 10 });
  const second = recordDifficultyFeedback(first, 'too-hard', { level: 2, fingerprint: '0000000000000002', gridSize: 10 });
  assert.equal(second.pendingGridFeedbackNudge, -1);
  const beforeConsume = selectAdaptiveGridSize(second, { previousSize: 10 });
  assert.equal(beforeConsume.gridSize, 9);
  const consumed = consumeGridFeedbackNudge(second);
  assert.equal(consumed.pendingGridFeedbackNudge, 0);
  assert.equal(consumed.recentDifficultyFeedback.length, 2);
  assert.equal(consumed.alpha, initial.alpha);
  assert.equal(consumed.beta, initial.beta);
  assert.equal(selectAdaptiveGridSize(consumed, { previousSize: 9 }).feedbackNudge, 0);
});


test('schema-9 player models preserve prior technique evidence and add a neutral three-line prior', () => {
  const migrated = normalizePlayerModel({
    schemaVersion: 9,
    alpha: 12,
    beta: 5,
    observations: 9,
    techniqueSkills: {
      'paired-line-consistency': { alpha: 8, beta: 2, observations: 6 }
    }
  });
  assert.equal(migrated.schemaVersion, 12);
  assert.equal(migrated.alpha, 12);
  assert.equal(migrated.beta, 5);
  assert.equal(migrated.techniqueSkills['paired-line-consistency'].observations, 6);
  assert.equal(migrated.techniqueSkills['three-line-consistency'].observations, 0);
  assert.equal(migrated.techniqueSkills['three-line-consistency'].alpha, 2);
  assert.equal(migrated.techniqueSkills['three-line-consistency'].beta, 2);
});
