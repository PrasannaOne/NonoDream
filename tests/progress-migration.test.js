import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeProgress, MAX_GRID_SIZE, getHintCost, createGameRepository, GAME_STATE_KEY, completeLevel, RECENT_VISUAL_PATTERN_LIMIT, RECENT_CLUE_PATTERN_LIMIT } from '../web-port/progress.js';

test('progress accepts 15x15 snapshots and retains action counters', () => {
  const state = normalizeProgress({
    currentLevel: 1,
    highestUnlockedLevel: 1,
    currentPuzzle: {
      level: 1,
      seed: 'nonodream-save-migration-test',
      width: 15,
      height: 15,
      board: Array.from({ length: 15 }, () => Array(15).fill('unknown')),
      activeElapsedMs: 12_500,
      actionStats: { actions: 24, mistakes: 2,  restarts: 1, fillActions: 10, crossActions: 12, correctFills: 9, incorrectFills: 1, correctCrosses: 12, completedRows: 4, completedColumns: 5 }
    }
  });
  assert.equal(MAX_GRID_SIZE, 15);
  assert.equal(state.currentPuzzle.width, 15);
  assert.equal(state.currentPuzzle.activeElapsedMs, 12_500);
  assert.equal('undoActions' in state.currentPuzzle.actionStats, false);
  assert.deepEqual(state.currentPuzzle.actionStats, {
    actions: 24, mistakes: 2, restarts: 1,
    fillActions: 10, crossActions: 12, eraseActions: 0,
    correctFills: 9, incorrectFills: 1, correctCrosses: 12, incorrectCrosses: 0,
    completedRows: 4, completedColumns: 5
  });
  assert.equal(getHintCost(15), 225);
});


test('full game reset clears canonical and legacy progress but preserves the separate theme preference', () => {
  const values = new Map([
    [GAME_STATE_KEY, JSON.stringify({ schemaVersion: 1, currentMode: 'easy', profiles: {} })],
    ['prasannaone.nonogram.game.v1', JSON.stringify({ currentLevel: 22, points: 300 })],
    ['prasannaone.nonodream.progress.v5', JSON.stringify({ currentLevel: 22, points: 300 })],
    ['prasannaone.nonodream.theme.v1', 'midnight']
  ]);
  const storage = {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, value); },
    removeItem(key) { values.delete(key); }
  };
  const repository = createGameRepository(storage);
  const fresh = repository.reset();
  assert.equal(fresh.profiles.easy.currentLevel, 1);
  assert.equal(fresh.profiles.easy.completedThrough, 0);
  assert.equal(fresh.profiles.easy.points, 0);
  assert.equal(values.has('prasannaone.nonogram.game.v1'), false);
  assert.equal(values.has('prasannaone.nonodream.progress.v5'), false);
  assert.equal(values.has('prasannaone.nonodream.progress.v6'), false);
  assert.equal(values.get('prasannaone.nonodream.theme.v1'), 'midnight');
  assert.equal(JSON.parse(values.get(GAME_STATE_KEY)).profiles.easy.currentLevel, 1);
});

import { createVisualSignature } from '../web-port/puzzle-diversity.js';
import { createCluePatternSignature } from '../web-port/clue-diversity.js';
import { calculateClues } from '../web-port/puzzle-engine.js';

test('completed journeys persist a bounded solution-pattern history and old saves migrate empty', () => {
  const solution = Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => (r + c) % 3 === 0));
  const signature = createVisualSignature(solution);
  const initial = normalizeProgress({ currentLevel: 1, highestUnlockedLevel: 1, points: 0 });
  assert.deepEqual(initial.recentVisualPatterns, []);
  const clueSignature = createCluePatternSignature(calculateClues(solution), 5, 5);
  const completed = completeLevel(initial, 1, '0123456789abcdef', 150, signature, clueSignature);
  assert.deepEqual(completed.recentVisualPatterns, [signature]);
  assert.deepEqual(completed.recentCluePatterns, [clueSignature]);

  const many = Array.from({ length: RECENT_VISUAL_PATTERN_LIMIT + 5 }, (_, index) => {
    let state = ((index + 1) * 0x9e3779b1) >>> 0;
    const next = () => { state ^= state << 13; state ^= state >>> 17; state ^= state << 5; return (state >>> 0) / 4294967296; };
    const grid = Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => next() < 0.47));
    return createVisualSignature(grid);
  });
  assert.equal(new Set(many).size, many.length);
  const normalised = normalizeProgress({ recentVisualPatterns: many });
  assert.equal(normalised.recentVisualPatterns.length, RECENT_VISUAL_PATTERN_LIMIT);
  assert.deepEqual(normalised.recentVisualPatterns, many.slice(-RECENT_VISUAL_PATTERN_LIMIT));
});


test('clue-pattern history migrates empty and remains bounded in progress saves', () => {
  const solution = Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => (r * 3 + c) % 4 === 0));
  const clueSignature = createCluePatternSignature(calculateClues(solution), 5, 5);
  assert.deepEqual(normalizeProgress({ currentLevel: 2 }).recentCluePatterns, []);
  const saved = normalizeProgress({ recentCluePatterns: [clueSignature, 'invalid'] });
  assert.deepEqual(saved.recentCluePatterns, [clueSignature]);
  assert.equal(RECENT_CLUE_PATTERN_LIMIT, 32);
});

test('v0.8 canonical save migrates into v0.9 while preserving journey progress and adding an empty clue history', () => {
  const old = normalizeProgress({ schemaVersion: 4, currentLevel: 42, highestUnlockedLevel: 42, points: 777, recentVisualPatterns: ['5:' + '0'.repeat(25)] });
  assert.equal(old.currentLevel, 42);
  assert.equal(old.points, 777);
  assert.equal(old.schemaVersion, 5);
  assert.deepEqual(old.recentCluePatterns, []);
});

test('legacy v0.8 standalone progress is migrated into the current game profile without losing progress', () => {
  const old = { schemaVersion: 4, currentLevel: 23, highestUnlockedLevel: 23, points: 690, recentVisualPatterns: ['5:' + '0'.repeat(25)] };
  const values = new Map([['prasannaone.nonodream.progress.v5', JSON.stringify(old)]]);
  const storage = {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, value); },
    removeItem(key) { values.delete(key); }
  };
  const repository = createGameRepository(storage);
  const migrated = repository.load();
  assert.equal(migrated.profiles.easy.currentLevel, 23);
  assert.equal(migrated.profiles.easy.points, 690);
  assert.equal(migrated.profiles.easy.schemaVersion, 5);
  assert.equal(migrated.profiles.easy.recentVisualPatterns.length, 1);
  assert.deepEqual(migrated.profiles.easy.recentCluePatterns, []);
  assert.ok(values.has(GAME_STATE_KEY));
});
