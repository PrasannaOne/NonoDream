import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);

test('the action dock contains only Fill and Cross, with no undo/redo machinery', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  const interaction = await readFile(resolve(root, 'web-port/interaction.js'), 'utf8');
  const css = await readFile(resolve(root, 'web-port/styles.css'), 'utf8');

  assert.doesNotMatch(html, /id="(?:undo|redo)Button"/);
  assert.match(html, /data-tool="fill"/);
  assert.match(html, /data-tool="cross"/);
  assert.equal((html.match(/class="tool-button/g) || []).length, 2);
  assert.doesNotMatch(app, /undoMove|redoMove|undoButton|redoButton|stepHistory/);
  assert.doesNotMatch(interaction, /undo\(|redo\(|redoStack|MAX_UNDO_ACTIONS|#pushHistory/);
  assert.match(css, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /grid-template-rows:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /\.tool-button\s*\{[^}]*border-radius:\s*50%/s);
  assert.match(css, /\.tool-button span\s*\{[^}]*clip:\s*rect\(0,0,0,0\)/s);
});

test('Share lives in the header beside the heart and Settings', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const header = html.slice(html.indexOf('<header'), html.indexOf('</header>'));
  assert.match(header, /class="icon-button brand-heart"/);
  assert.match(header, /id="shareButton"/);
  assert.match(header, /id="settingsButton"/);
  assert.equal((html.match(/id="shareButton"/g) || []).length, 1);
});

test('compact landscape reserves two stacked action targets', async () => {
  const css = await readFile(resolve(root, 'web-port/styles.css'), 'utf8');
  assert.match(css, /@media\s*\(orientation:\s*landscape\)\s*and\s*\(max-height:\s*560px\)[\s\S]*?grid-template-rows:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
});
