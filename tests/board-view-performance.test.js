import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);

test('board input is delegated once instead of attaching listeners to every cell', async () => {
  const source = await readFile(resolve(root, 'web-port/board-view.js'), 'utf8');
  assert.equal((source.match(/root\.addEventListener\(/g) || []).length, 4);
  assert.doesNotMatch(source, /cell\.addEventListener\(/);
  assert.match(source, /root\.addEventListener\('pointerdown',\s*onCellDown\)/);
  assert.match(source, /root\.addEventListener\('click'/);
  assert.match(source, /root\.addEventListener\('keydown'/);
  assert.match(source, /root\.addEventListener\('animationend'/);
  assert.match(source, /const cellAt = \(row, col\) => cellNodes\[row \* boardWidth \+ col\]/);
  assert.match(source, /cellAt\(row, col\)/);
  assert.match(source, /function focusCell\(row, col\)/);
  assert.match(source, /const previous = cellAt\(focusedCell\.row, focusedCell\.col\)/);
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  assert.doesNotMatch(app, /querySelectorAll\('\.cell\[tabindex=/);
  assert.match(app, /const cell = event\.target\.closest\?\.\('\.cell'\);\s*if \(!cell \|\| completed/);
});

test('cell animation work is scoped to newly completed rows and columns', async () => {
  const source = await readFile(resolve(root, 'web-port/board-view.js'), 'utf8');
  assert.match(source, /for \(const row of rows\)/);
  assert.match(source, /for \(const col of columns\)/);
  assert.match(source, /restartAnimations\(\[\.\.\.new Set\(cells\)\], 'line-completing'\)/);
  assert.match(source, /prefers-reduced-motion/);
});
