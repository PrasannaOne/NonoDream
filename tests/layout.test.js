import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateBoardLayout, getMajorGridDividerIndices } from '../web-port/layout.js';

test('major 5-cell dividers appear only at real internal band boundaries', () => {
  assert.deepEqual(getMajorGridDividerIndices(5), []);
  assert.deepEqual(getMajorGridDividerIndices(7), []);
  assert.deepEqual(getMajorGridDividerIndices(10), [4]);
  assert.deepEqual(getMajorGridDividerIndices(15), [4, 9]);
  assert.throws(() => getMajorGridDividerIndices(0), RangeError);
  assert.throws(() => getMajorGridDividerIndices(16), RangeError);
});

test('responsive board geometry stays inside the available phone viewport', () => {
  for (const [width, height, size, rowChars, columnClues] of [
    [320, 520, 7, 7, 4],
    [360, 640, 10, 9, 6],
    [390, 720, 15, 13, 8],
    [720, 900, 15, 13, 9]
  ]) {
    const layout = calculateBoardLayout({
      width, height, size,
      maxRowClueChars: rowChars,
      maxColumnClues: columnClues
    });
    assert.ok(layout.cellSize >= 1);
    assert.ok(layout.boardWidth <= width);
    assert.ok(layout.boardHeight <= height);
    assert.equal(layout.boardWidth, layout.rowClueWidth + size * layout.cellSize);
    assert.equal(layout.boardHeight, layout.columnClueHeight + size * layout.cellSize);
  }
});
