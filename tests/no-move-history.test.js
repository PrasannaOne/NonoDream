import test from 'node:test';
import assert from 'node:assert/strict';
import { PuzzleBoard, CELL, TOOL } from '../web-port/interaction.js';

test('board mutations work without retaining undo or redo history', () => {
  const board = new PuzzleBoard(3, 3);
  assert.equal('undo' in board, false);
  assert.equal('redo' in board, false);
  assert.equal('history' in board, false);
  assert.equal('redoStack' in board, false);

  assert.equal(board.applyCell(0, 0, TOOL.FILL), true);
  assert.equal(board.getState(0, 0), CELL.FILLED);
  assert.equal(board.applyCell(1, 1, TOOL.CROSS), true);
  assert.equal(board.getState(1, 1), CELL.CROSSED);

  assert.equal(board.reset(), true);
  assert.equal(board.getState(0, 0), CELL.UNKNOWN);
  assert.equal(board.getState(1, 1), CELL.UNKNOWN);
});

test('drag strokes still apply one consistent tool without recording move history', () => {
  const board = new PuzzleBoard(2, 3);
  board.beginStroke(TOOL.FILL);
  assert.equal(board.paintCell(0, 0), true);
  assert.equal(board.paintCell(0, 1), true);
  assert.equal(board.paintCell(0, 1), false);
  assert.equal(board.endStroke(), true);
  assert.deepEqual(board.snapshot()[0], [CELL.FILLED, CELL.FILLED, CELL.UNKNOWN]);
  assert.equal('history' in board, false);
});
