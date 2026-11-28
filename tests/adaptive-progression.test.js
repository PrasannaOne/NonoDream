import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialPlayerModel, recordPuzzleOutcome, recordDifficultyFeedback } from '../web-port/bayesian-player-model.js';
import { getProgressionProfile, selectAdaptiveGridSize } from '../web-port/adaptive-controller.js';

function cleanOutcome(model, gridSize, elapsedMs) {
  return recordPuzzleOutcome(model, {
    completed: true,
    gridSize,
    elapsedMs,
    hints: 0,
    mistakes: 0,
    actions: gridSize * gridSize,
    undoActions: 0,
    fillActions: Math.ceil(gridSize * gridSize / 2),
    crossActions: Math.floor(gridSize * gridSize / 2),
    correctFills: Math.ceil(gridSize * gridSize / 2),
    incorrectFills: 0,
    correctCrosses: Math.floor(gridSize * gridSize / 2),
    incorrectCrosses: 0,
    completedRows: gridSize,
    completedColumns: gridSize,
    restarts: 0,
    difficultyScore: 20
  });
}

test('fast accurate expert fast-tracks across several grid sizes', () => {
  let model = createInitialPlayerModel();
  let size = 5;
  model = cleanOutcome(model, size, 25_000); // 1 sec per cell
  let profile = getProgressionProfile(model);
  assert.equal(profile.rawPaceSignal, 1);
  assert.equal(profile.paceSignal, 1);
  assert.equal(profile.suggestedGridStep, 3);
  let decision = selectAdaptiveGridSize(model, { previousSize: size });
  assert.equal(decision.gridSize, 8);

  size = decision.gridSize;
  model = cleanOutcome(model, size, size * size * 1000);
  decision = selectAdaptiveGridSize(model, { previousSize: size });
  assert.equal(decision.suggestedGridStep, 4);
  assert.equal(decision.gridSize, 12);

  size = decision.gridSize;
  model = cleanOutcome(model, size, size * size * 1000);
  decision = selectAdaptiveGridSize(model, { previousSize: size });
  assert.equal(decision.gridSize, 15);
});

test('slow but accurate players progress steadily and are never penalised for time', () => {
  let model = createInitialPlayerModel();
  model = cleanOutcome(model, 5, 600_000);
  const profile = getProgressionProfile(model);
  assert.equal(profile.paceSignal, 0);
  assert.equal(profile.suggestedGridStep, 1);
  const decision = selectAdaptiveGridSize(model, { previousSize: 5 });
  assert.equal(decision.gridSize, 6);
});

test('fast but inaccurate play does not unlock the fast lane', () => {
  let model = createInitialPlayerModel();
  model = recordPuzzleOutcome(model, {
    completed: true, gridSize: 5, elapsedMs: 10_000, hints: 2,
    mistakes: 8, actions: 25, undoActions: 3, restarts: 1
  });
  const decision = selectAdaptiveGridSize(model, { previousSize: 5 });
  assert.ok(decision.gridSize <= 6);
});

test('multi-size fast lane requires measured fill and cross accuracy, not speed and global evidence alone', () => {
  let model = createInitialPlayerModel();
  model = recordPuzzleOutcome(model, {
    completed: true, gridSize: 5, elapsedMs: 25_000,
    hints: 0, mistakes: 1, actions: 25, undoActions: 0, restarts: 0,
    fillActions: 20, crossActions: 5,
    correctFills: 8, incorrectFills: 12,
    correctCrosses: 3, incorrectCrosses: 2,
    completedRows: 5, completedColumns: 5, difficultyScore: 20
  });
  const profile = getProgressionProfile(model);
  const decision = selectAdaptiveGridSize(model, { previousSize: 5 });
  assert.equal(profile.rawPaceSignal, 1);
  assert.equal(profile.paceSignal, 0);
  assert.equal(profile.accuracyReady, false);
  assert.equal(profile.latestObservedAccuracy, 0.44);
  assert.equal(profile.suggestedGridStep, 1);
  assert.equal(decision.gridSize, 6);
});

test('legacy fast outcomes without fill/cross accuracy remain on steady progression', () => {
  let model = createInitialPlayerModel();
  model = recordPuzzleOutcome(model, {
    completed: true, gridSize: 5, elapsedMs: 25_000,
    hints: 0, mistakes: 0, actions: 25, undoActions: 0, restarts: 0
  });
  const profile = getProgressionProfile(model);
  const decision = selectAdaptiveGridSize(model, { previousSize: 5 });
  assert.equal(profile.rawPaceSignal, 1);
  assert.equal(profile.paceSignal, 0);
  assert.equal(profile.accuracyReady, false);
  assert.equal(profile.suggestedGridStep, 1);
  assert.equal(decision.gridSize, 6);
});

test('missing time data never creates a speed bonus or a time penalty', () => {
  let model = createInitialPlayerModel();
  model = cleanOutcome(model, 7, null);
  const profile = getProgressionProfile(model);
  assert.equal(profile.paceSignal, 0);
  assert.equal(profile.paceConfidence, 0);
  assert.equal(profile.suggestedGridStep, 1);
});

test('one about-right rating establishes a remembered soft comfortable-size preference', () => {
  let model = createInitialPlayerModel();
  model = cleanOutcome(model, 10, 600_000);
  model = recordDifficultyFeedback(model, 'about-right', {
    level: 1, fingerprint: '0000000000000001', gridSize: 10, difficultyScore: 55
  });
  const decision = selectAdaptiveGridSize(model, { previousSize: 10 });
  assert.equal(decision.comfortableGridSize, 10);
  assert.equal(decision.gridSize, 10);
  assert.equal(decision.reason, 'comfortable-grid-size-preference');
});


test('comfortable-size preference is released by a too-easy rating', () => {
  let model = createInitialPlayerModel();
  for (let level = 1; level <= 3; level++) {
    model = cleanOutcome(model, 10, 600_000);
    model = recordDifficultyFeedback(model, 'about-right', {
      level, fingerprint: String(level).padStart(16, '0'), gridSize: 10
    });
  }
  model = recordDifficultyFeedback(model, 'too-easy', {
    level: 4, fingerprint: '0000000000000004', gridSize: 10
  });
  const decision = selectAdaptiveGridSize(model, { previousSize: 10 });
  assert.equal(decision.comfortableGridSize, null);
  assert.ok(decision.gridSize >= 10);
});


test('repeated difficult outcomes hold grid size instead of bouncing players backwards', () => {
  let model = createInitialPlayerModel();
  for (const gridSize of [5, 6]) {
    model = recordPuzzleOutcome(model, {
      completed: true, gridSize, elapsedMs: 240_000, hints: 3,
      mistakes: 8, actions: gridSize * gridSize + 8,
      undoActions: 3, restarts: 1,
      fillActions: 12, crossActions: 10,
      correctFills: 8, incorrectFills: 4,
      correctCrosses: 7, incorrectCrosses: 3,
      completedRows: 2, completedColumns: 2,
      difficultyScore: 20
    });
  }
  const decision = selectAdaptiveGridSize(model, { previousSize: 6 });
  assert.equal(decision.recovery, true);
  assert.equal(decision.gridSize, 6);
  assert.equal(decision.reason, 'hold-grid-and-ease-logical-challenge-after-difficult-completions');
});

test('a struggling player graduates one grid size after three completed boards at the same size', () => {
  let model = createInitialPlayerModel();
  for (let index = 0; index < 3; index++) {
    model = recordPuzzleOutcome(model, {
      completed: true, gridSize: 6, elapsedMs: 240_000, hints: 5,
      mistakes: 16, actions: 44, undoActions: 0, restarts: 0,
      fillActions: 22, crossActions: 22,
      correctFills: 14, incorrectFills: 8,
      correctCrosses: 14, incorrectCrosses: 8,
      completedRows: 2, completedColumns: 2, difficultyScore: 20
    });
  }
  const decision = selectAdaptiveGridSize(model, { previousSize: 6 });
  assert.equal(decision.recovery, true);
  assert.equal(decision.consecutiveGridCompletions, 3);
  assert.equal(decision.gridSize, 7);
  assert.equal(decision.reason, 'slow-graduation-after-three-completions-at-current-size');
});

test('progression never exceeds supported grid bounds', () => {
  let model = createInitialPlayerModel();
  model = cleanOutcome(model, 15, 10_000);
  const atTop = selectAdaptiveGridSize(model, { previousSize: 15 });
  assert.equal(atTop.gridSize, 15);
  const atBottomModel = { ...model, pendingGridFeedbackNudge: -1 };
  const atBottom = selectAdaptiveGridSize(atBottomModel, { previousSize: 5 });
  assert.equal(atBottom.gridSize, 5);
});

