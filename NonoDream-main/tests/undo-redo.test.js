import test from 'node:test';
import assert from 'node:assert/strict';
import { PuzzleBoard, CELL, TOOL } from '../web-port/interaction.js';

test('redo replays an undone move and new moves clear the redo stack', () => {
  const b = new PuzzleBoard(3, 3);
  b.applyCell(0, 0, TOOL.FILL);
  assert.equal(b.undo(), true);
  assert.equal(b.getState(0, 0), CELL.UNKNOWN);
  assert.equal(b.canRedo(), true);
  assert.equal(b.redo(), true);
  assert.equal(b.getState(0, 0), CELL.FILLED);
  b.undo();
  b.applyCell(1, 1, TOOL.CROSS);
  assert.equal(b.canRedo(), false);
});

test('undo keeps the last 50 moves and restart clears redo', () => {
  const b = new PuzzleBoard(15, 15);
  for (let i = 0; i < 60; i++) b.applyCell(Math.floor(i / 15), i % 15, TOOL.FILL);
  assert.equal(b.getUndoCount(), 50);
  b.undo();
  b.reset();
  assert.equal(b.canRedo(), false);
});
