import test from 'node:test';
import assert from 'node:assert/strict';
import { createProgressRepository, PROGRESS_KEY } from '../web-port/progress.js';

function memoryStorage(seed = {}) {
  const data = new Map(Object.entries(seed));
  return {
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); },
    removeItem(key) { data.delete(key); },
    has(key) { return data.has(key); }
  };
}

test('old Nonogram workspace is migrated into the NonoDream save key', () => {
  const oldKey = 'prasannaone.nonogram.game.v1';
  const oldState = {
    schemaVersion: 1,
    currentMode: 'hard',
    profiles: {
      easy: { currentLevel: 3, highestUnlockedLevel: 3, generatorVersion: 2 },
      normal: { currentLevel: 8, highestUnlockedLevel: 8, generatorVersion: 2 },
      hard: { currentLevel: 14, highestUnlockedLevel: 14, points: 250, generatorVersion: 2 }
    }
  };
  const storage = memoryStorage({ [oldKey]: JSON.stringify(oldState) });
  const migrated = createProgressRepository(storage).load();
  assert.equal(migrated.currentLevel, 14);
  assert.equal(migrated.points, 250);
  assert.equal(JSON.parse(storage.getItem(PROGRESS_KEY)).currentLevel, 14);
  assert.equal(storage.has(oldKey), true, 'the original save remains as a rollback-safe source');
});

test('NonoDream multi-mode saves flatten into one journey without losing the active board', () => {
  const board = Array.from({ length: 5 }, (_, row) => Array.from({ length: 5 }, (_, col) =>
    (row + col) % 3 === 0 ? 'filled' : 'unknown'));
  const oldState = {
    schemaVersion: 1,
    currentMode: 'normal',
    profiles: {
      easy: { currentLevel: 4, highestUnlockedLevel: 4, points: 90 },
      normal: {
        schemaVersion: 5,
        generatorVersion: 1,
        journeySeed: '0123456789abcdef0123456789abcdef',
        currentLevel: 12,
        highestUnlockedLevel: 12,
        completedThrough: 11,
        completedLevels: [14],
        points: 540,
        recentFingerprints: ['0123456789abcdef'],
        recentVisualPatterns: ['5:' + '1'.repeat(25)],
        recentCluePatterns: [],
        currentPuzzle: {
          level: 12, seed: 987654, width: 5, height: 5, board, legacy: true,
          attempts: 7, activeElapsedMs: 18_500,
          actionStats: { actions: 31, mistakes: 2, fillActions: 12, crossActions: 19, completedRows: 3 }
        }
      },
      hard: { currentLevel: 29, highestUnlockedLevel: 29, points: 999 }
    }
  };
  const key = 'prasannaone.nonodream.game.v2';
  const storage = memoryStorage({ [key]: JSON.stringify(oldState) });
  const repo = createProgressRepository(storage);
  const migrated = repo.load();
  assert.equal(migrated.currentLevel, 12);
  assert.equal(migrated.highestUnlockedLevel, 15);
  assert.equal(migrated.completedThrough, 11);
  assert.deepEqual(migrated.completedLevels, [14]);
  assert.equal(migrated.points, 540);
  assert.equal(migrated.journeySeed, '0123456789abcdef0123456789abcdef');
  assert.equal(migrated.currentPuzzle.legacy, true);
  assert.equal(migrated.currentPuzzle.seed, 987654);
  assert.equal(migrated.currentPuzzle.attempts, 7);
  assert.equal(migrated.currentPuzzle.activeElapsedMs, 18_500);
  assert.deepEqual(migrated.currentPuzzle.board, board);
  assert.equal(migrated.currentPuzzle.actionStats.actions, 31);
  const stored = JSON.parse(storage.getItem(PROGRESS_KEY));
  assert.equal(stored.currentMode, undefined);
  assert.equal(stored.profiles, undefined);
  assert.equal(stored.currentPuzzle.legacy, true);
  assert.equal(storage.has(key), true);
});

test('an empty legacy mode wrapper does not block recovery from an older standalone save', () => {
  const wrapperKey = 'prasannaone.nonodream.game.v2';
  const olderKey = 'prasannaone.nonodream.progress.v6';
  const storage = memoryStorage({
    [wrapperKey]: JSON.stringify({ currentMode: 'hard', profiles: {} }),
    [olderKey]: JSON.stringify({ currentLevel: 31, highestUnlockedLevel: 31, completedThrough: 30, points: 930 })
  });
  const migrated = createProgressRepository(storage).load();
  assert.equal(migrated.currentLevel, 31);
  assert.equal(migrated.points, 930);
  assert.equal(JSON.parse(storage.getItem(PROGRESS_KEY)).completedThrough, 30);
});
