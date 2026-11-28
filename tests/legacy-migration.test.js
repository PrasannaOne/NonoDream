import test from 'node:test';
import assert from 'node:assert/strict';
import { createGameRepository, GAME_STATE_KEY } from '../web-port/progress.js';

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
  const migrated = createGameRepository(storage).load();
  assert.equal(migrated.currentMode, 'hard');
  assert.equal(migrated.profiles.hard.currentLevel, 14);
  assert.equal(migrated.profiles.hard.points, 250);
  assert.equal(storage.has(GAME_STATE_KEY), true);
});
