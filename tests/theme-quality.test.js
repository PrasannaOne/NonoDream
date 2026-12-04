import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const hexToRgb = hex => {
  const value = hex.replace('#', '');
  const expanded = value.length === 3 ? [...value].map(char => char + char).join('') : value;
  return [0, 2, 4].map(index => parseInt(expanded.slice(index, index + 2), 16) / 255);
};
const luminance = hex => {
  const [r, g, b] = hexToRgb(hex).map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};
function themeBlocks(css) {
  const blocks = new Map();
  for (const match of css.matchAll(/:root(?:\[data-theme="([a-z]+)"\])?\s*\{([^}]*)\}/g)) {
    const name = match[1] || 'lavender';
    const tokens = Object.fromEntries([...match[2].matchAll(/(--[\w-]+)\s*:\s*(#[\da-f]{3,8})\s*;/gi)].map(item => [item[1], item[2]]));
    blocks.set(name, tokens);
  }
  return blocks;
}

test('all six palettes meet puzzle-grid boundary contrast and keep readable text', async () => {
  const css = await readFile(resolve(root, 'web-port/styles.css'), 'utf8');
  const blocks = themeBlocks(css);
  assert.deepEqual([...blocks.keys()].sort(), ['amoled', 'forest', 'lavender', 'midnight', 'ocean', 'rose']);
  for (const [name, tokens] of blocks) {
    assert.ok(contrast(tokens['--grid-line'], tokens['--cell']) >= 3, `${name}: grid boundary contrast is below 3:1`);
    assert.ok(contrast(tokens['--grid-strong'], tokens['--cell']) >= 3, `${name}: strong grid boundary contrast is below 3:1`);
    assert.ok(contrast(tokens['--grid-strong'], tokens['--cell']) > contrast(tokens['--grid-line'], tokens['--cell']), `${name}: major dividers should be stronger than normal grid lines`);
    assert.ok(contrast(tokens['--ink'], tokens['--bg']) >= 4.5, `${name}: primary text contrast is below 4.5:1`);
    assert.ok(contrast(tokens['--muted'], tokens['--bg']) >= 4.5, `${name}: secondary text contrast is below 4.5:1`);
    assert.ok(contrast(tokens['--hero-title'], tokens['--bg']) >= 3, `${name}: large brand title contrast is below 3:1`);
    assert.ok(contrast(tokens['--cross'], tokens['--cell']) >= 3, `${name}: crossed-cell mark contrast is below 3:1`);
  }
});

test('theme swatches, browser theme colors and CSS theme backgrounds agree', async () => {
  const css = await readFile(resolve(root, 'web-port/styles.css'), 'utf8');
  const ui = await readFile(resolve(root, 'web-port/ui.js'), 'utf8');
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const blocks = themeBlocks(css);
  const themeNames = ['lavender', 'ocean', 'rose', 'forest', 'midnight', 'amoled'];
  for (const name of themeNames) {
    assert.match(html, new RegExp(`data-theme-choice="${name}"`));
    const swatch = css.match(new RegExp(`\\.swatch-${name}\\s*\\{([^}]*)\\}`))?.[1] || '';
    const swatchHexes = [...swatch.matchAll(/#[0-9a-f]{3,8}/gi)].map(match => match[0].length === 4 ? '#' + [...match[0].slice(1)].map(char => char + char).join('') : match[0].toLowerCase());
    assert.ok(swatchHexes.includes(blocks.get(name)['--bg'].toLowerCase()), `${name}: swatch background should match --bg`);
    assert.ok(ui.includes(`${name}: '${blocks.get(name)['--bg']}'`), `${name}: theme-color metadata should match --bg`);
  }
});

test('typography uses platform fonts without hidden external font dependencies', async () => {
  const css = await readFile(resolve(root, 'web-port/styles.css'), 'utf8');
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  assert.match(css, /-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif/);
  assert.doesNotMatch(css, /font-family:\s*(?:Inter|Raleway)\b/i);
  assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/i);
});
