import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);

test('the action dock retains four separate Undo, Redo, Fill and Cross controls', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  const css = await readFile(resolve(root, 'web-port/styles.css'), 'utf8');

  for (const id of ['undoButton', 'redoButton']) {
    assert.equal((html.match(new RegExp(`id="${id}"`, 'g')) || []).length, 1, `${id} must exist exactly once`);
  }
  assert.match(html, /data-tool="fill"/);
  assert.match(html, /data-tool="cross"/);
  assert.match(html, /aria-label="Redo move"/);
  assert.match(app, /\$\('redoButton'\)\.addEventListener\('click', redoMove\)/);
  assert.match(app, /\$\('redoButton'\)\.disabled = completed \|\| !board\.canRedo\(\)/);
  assert.match(css, /grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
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

test('compact landscape reserves four stacked action targets', async () => {
  const css = await readFile(resolve(root, 'web-port/styles.css'), 'utf8');
  assert.match(css, /@media\s*\(orientation:\s*landscape\)\s*and\s*\(max-height:\s*560px\)[\s\S]*?grid-template-rows:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
});
