import test from 'node:test';
import assert from 'node:assert/strict';
import { accrueActiveTime, restoreActiveElapsedMs } from '../web-port/completion.js';
import { normalizeProgress } from '../web-port/progress.js';
import { calculateOutcomeEvidence, createInitialPlayerModel, recordPuzzleOutcome, normalizePlayerModel } from '../web-port/bayesian-player-model.js';

test('foreground timer accumulates only active intervals across background pauses', () => {
  let total = 0;
  total = accrueActiveTime(total, 100, 1_100); // first foreground segment
  total = accrueActiveTime(total, 5_000, 7_000); // resumed segment, background gap excluded
  assert.equal(total, 3_000);
});

test('foreground timer never subtracts time if a monotonic reading regresses', () => {
  assert.equal(accrueActiveTime(4_000, 900, 800), 4_000);
});

test('old wall-clock startedAtMs is never interpreted as active play duration', () => {
  assert.equal(restoreActiveElapsedMs({ startedAtMs: 1, activeElapsedMs: undefined }), 0);
  assert.equal(restoreActiveElapsedMs({ startedAtMs: 1, activeElapsedMs: 12_345 }), 12_345);
});

test('active elapsed time is bounded and safely migrated in progress snapshots', () => {
  const base = normalizeProgress({
    currentLevel: 1, highestUnlockedLevel: 1,
    currentPuzzle: { level: 1, seed: 'journey:puzzle:easy:1:5', width: 5, height: 5,
      board: Array.from({ length: 5 }, () => Array(5).fill('unknown')),
      startedAtMs: Date.now() - 86_400_000, activeElapsedMs: 6_500 }
  });
  assert.equal(base.currentPuzzle.activeElapsedMs, 6_500);
  assert.equal(normalizeProgress({ ...base, currentPuzzle: { ...base.currentPuzzle, activeElapsedMs: -1 } }).currentPuzzle.activeElapsedMs, 0);
});

test('cross and fill behaviour is retained as separate player evidence', () => {
  const evidence = calculateOutcomeEvidence({
    gridSize: 10, actions: 30, mistakes: 2,
    fillActions: 12, crossActions: 18,
    correctFills: 10, incorrectFills: 2,
    correctCrosses: 18, incorrectCrosses: 0,
    completedRows: 6, completedColumns: 7
  });
  assert.ok(Math.abs(evidence.fillAccuracy - 10 / 12) < 0.0001);
  assert.equal(evidence.crossAccuracy, 1);
  assert.equal(evidence.completedRows, 6);
  assert.equal(evidence.completedColumns, 7);
});

test('recent player outcomes preserve fill, cross and completed-line telemetry', () => {
  const model = recordPuzzleOutcome(createInitialPlayerModel(), {
    completed: true, gridSize: 10, actions: 30, mistakes: 2,
    fillActions: 12, crossActions: 18,
    correctFills: 10, incorrectFills: 2,
    correctCrosses: 18, incorrectCrosses: 0,
    completedRows: 6, completedColumns: 7,
    elapsedMs: 120_000
  });
  const restored = normalizePlayerModel(JSON.parse(JSON.stringify(model)));
  const last = restored.recentOutcomes.at(-1);
  assert.equal(last.fillActions, 12);
  assert.equal(last.crossActions, 18);
  assert.equal(last.correctCrosses, 18);
  assert.equal(last.completedRows, 6);
  assert.equal(last.completedColumns, 7);
  assert.equal(last.elapsedMs, 120_000);
  assert.ok(Math.abs(last.fillAccuracy - 10 / 12) < 0.0001);
  assert.equal(last.crossAccuracy, 1);
});
