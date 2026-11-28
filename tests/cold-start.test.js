import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialPlayerModel, normalizePlayerModel, getAdaptiveMastery, getGenerationMastery, recordPuzzleOutcome } from '../web-port/bayesian-player-model.js';
import { selectAdaptiveGridSize } from '../web-port/adaptive-controller.js';

test('a new player starts directly on a neutral 7x7 board without self-classification', () => {
  const model = createInitialPlayerModel();
  assert.equal(model.lastGridSize, 7);
  assert.equal(selectAdaptiveGridSize(model).gridSize, 7);
  assert.equal(selectAdaptiveGridSize(model).reason, 'natural-cold-start-probe');
  assert.equal(getGenerationMastery(model), getAdaptiveMastery(model));
  assert.equal(Object.hasOwn(model, 'coldStartPlacement'), false);
});

test('legacy v1.6 self-placement metadata is discarded on migration', () => {
  const migrated = normalizePlayerModel({ schemaVersion: 8, lastGridSize: 10, coldStartPlacement: { choice: 'experienced', gridSize: 10 }, recentOutcomes: [] });
  assert.equal(migrated.lastGridSize, 7);
  assert.equal(Object.hasOwn(migrated, 'coldStartPlacement'), false);
});

test('observed gameplay takes over naturally after the first completion', () => {
  const model = recordPuzzleOutcome(createInitialPlayerModel(), {
    completed: true, gridSize: 7, elapsedMs: 210_000, hints: 0, mistakes: 0, actions: 49,
    fillActions: 20, crossActions: 29, correctFills: 20, incorrectFills: 0,
    correctCrosses: 29, incorrectCrosses: 0, undoActions: 0, restarts: 0,
    completedRows: 7, completedColumns: 7
  });
  assert.equal(model.recentOutcomes.length, 1);
  assert.equal(getGenerationMastery(model), getAdaptiveMastery(model));
  assert.notEqual(selectAdaptiveGridSize(model, { previousSize: 7 }).reason, 'natural-cold-start-probe');
});
