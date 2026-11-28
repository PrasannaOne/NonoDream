import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateClues } from '../web-port/puzzle-engine.js';
import {
  createCluePatternSignature,
  getCluePatternNovelty,
  normaliseCluePatternHistory,
  parseCluePatternSignature
} from '../web-port/clue-diversity.js';

function rotate(matrix) {
  const n = matrix.length;
  return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => matrix[n - 1 - c][r]));
}
function seededGrid(size, seed) {
  let state = seed >>> 0;
  const random = () => { state ^= state << 13; state ^= state >>> 17; state ^= state << 5; return (state >>> 0) / 4294967296; };
  return Array.from({ length: size }, () => Array.from({ length: size }, () => random() < 0.46));
}

test('clue signatures are valid, compact and expose a fixed normalised feature vector', () => {
  const solution = seededGrid(10, 123456);
  const clues = calculateClues(solution);
  const signature = createCluePatternSignature(clues, 10, 10);
  const parsed = parseCluePatternSignature(signature);
  assert.ok(signature.startsWith('c2:'));
  assert.equal(parsed.features.length, 34);
  assert.ok(parsed.tokens instanceof Map);
  assert.ok(parsed.tokens.size > 0);
  assert.ok(parsed.features.every(value => Number.isInteger(value) && value >= 0 && value <= 1000));
});

test('clue rhythm is invariant under rotation and row/column transpose', () => {
  const solution = seededGrid(9, 998877);
  const signature = createCluePatternSignature(calculateClues(solution), 9, 9);
  const rotated = rotate(solution);
  const rotatedSignature = createCluePatternSignature(calculateClues(rotated), 9, 9);
  assert.equal(rotatedSignature, signature);
});

test('clue novelty compares different supported grid sizes using normalised clue structure', () => {
  const first = seededGrid(7, 10101);
  const second = seededGrid(15, 20202);
  const firstClues = calculateClues(first);
  const secondClues = calculateClues(second);
  const signature = createCluePatternSignature(firstClues, 7, 7);
  const result = getCluePatternNovelty(secondClues, 15, 15, [signature]);
  assert.equal(result.comparisons, 1);
  assert.ok(result.novelty >= 0 && result.novelty <= 1);
});

test('clue history rejects malformed signatures, de-duplicates and remains bounded', () => {
  const signatures = Array.from({ length: 40 }, (_, index) =>
    createCluePatternSignature(calculateClues(seededGrid(5 + index % 11, 5000 + index)), 5 + index % 11, 5 + index % 11)
  );
  const history = normaliseCluePatternHistory([...signatures, 'bad', signatures[0]], 32);
  assert.equal(history.length, 32);
  assert.deepEqual(history, signatures.slice(-32));
  assert.equal(parseCluePatternSignature('c1:1.2'), null);
  assert.equal(parseCluePatternSignature('c2:1.2:bad'), null);
});
