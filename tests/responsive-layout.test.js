import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { calculateBoardLayout } from '../web-port/layout.js';

const root = resolve(new URL('..', import.meta.url).pathname);

const viewports = [
  { name: 'compact Android portrait', width: 320, height: 480 },
  { name: 'modern phone portrait', width: 390, height: 844 },
  { name: 'small tablet portrait', width: 768, height: 1024 },
  { name: 'desktop window', width: 1365, height: 768 },
  { name: 'phone landscape', width: 844, height: 390 },
  { name: 'short landscape', width: 667, height: 375 }
];

test('15x15 board fits the available layout box across representative screen sizes', () => {
  for (const viewport of viewports) {
    const layout = calculateBoardLayout({
      ...viewport,
      size: 15,
      maxRowClueChars: 15,
      maxColumnClues: 8
    });
    assert.ok(layout.cellSize >= 8, `${viewport.name}: cells should remain visible and addressable`);
    assert.ok(layout.boardWidth <= viewport.width, `${viewport.name}: horizontal overflow`);
    assert.ok(layout.boardHeight <= viewport.height, `${viewport.name}: vertical overflow`);
    assert.ok(Math.abs(layout.boardWidth - (layout.rowClueWidth + 15 * layout.cellSize)) < 1);
    assert.ok(Math.abs(layout.boardHeight - (layout.columnClueHeight + 15 * layout.cellSize)) < 1);
  }
});

test('responsive shell defines safe-area, compact-landscape and reduced-motion support', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const css = await readFile(resolve(root, 'web-port/styles.css'), 'utf8');
  assert.match(html, /viewport-fit=cover/);
  assert.match(css, /env\(safe-area-inset-top\)/);
  assert.match(css, /orientation:\s*landscape/);
  assert.match(css, /max-height:\s*560px/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});


test('board gestures preserve the intended native-app feel without browser pinch zoom', async () => {
  const { readFile } = await import('node:fs/promises');
  const { resolve } = await import('node:path');
  const root = resolve(new URL('..', import.meta.url).pathname);
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const css = await readFile(resolve(root, 'web-port/styles.css'), 'utf8');
  const viewport = html.match(/<meta\s+name="viewport"[^>]*>/i)?.[0] || '';
  assert.match(viewport, /width=device-width/);
  assert.match(viewport, /viewport-fit=cover/);
  assert.doesNotMatch(viewport, /user-scalable\s*=\s*no|max(?:imum)?-scale\s*=\s*1(?:\.0+)?/i);
  assert.match(css, /\.board\s*\{[^}]*touch-action:\s*none/s);
  assert.match(css, /\.cell\s*\{[^}]*touch-action:\s*none/s);
});
