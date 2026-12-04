import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);

test('completion stays quiet while optional challenge feedback is available in Settings', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  const completion = html.slice(html.indexOf('id="completionDialog"'));
  const settings = html.slice(html.indexOf('id="settingsDialog"'), html.indexOf('id="challengeFeedbackDialog"'));
  const feedback = html.slice(html.indexOf('id="challengeFeedbackDialog"'), html.indexOf('id="learningDialog"'));
  assert.doesNotMatch(completion, /difficulty-feedback|data-difficulty-rating|How did that feel/);
  assert.match(settings, /id="challengeFeedbackButton"/);
  assert.match(feedback, /Challenge feedback|How did that puzzle feel/);
  assert.match(feedback, /data-difficulty-rating="too-easy"/);
  assert.match(feedback, /data-difficulty-rating="about-right"/);
  assert.match(feedback, /data-difficulty-rating="too-hard"/);
  assert.match(app, /lastCompletedForFeedback/);
  assert.match(app, /renderDifficultyFeedback\(playerModel\.recentDifficultyFeedback/);
  assert.doesNotMatch(app, /shouldShowKofiPrompt|completionKofi/);
});

test('support is available in About but never interrupts puzzle completion', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const completion = html.slice(html.indexOf('id="completionDialog"'));
  const about = html.slice(html.indexOf('id="aboutDialog"'), html.indexOf('id="completionDialog"'));
  assert.doesNotMatch(completion, /ko-fi|coffee|completion-kofi/i);
  assert.match(about, /https:\/\/ko-fi\.com\/prasannaone/);
  assert.match(about, /Support NonoDream/);
});

test('share metadata points to the minimal 1200x630 preview image', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const image = await readFile(resolve(root, 'og-image.png'));
  assert.match(html, /property="og:image" content="https:\/\/prasannaone\.github\.io\/NonoDream\/og-image\.png"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
});
