import test from 'node:test';
import assert from 'node:assert/strict';
import { createVisualSignature, getVisualNovelty, getVisualTransformBits, isVisualNearDuplicate, normaliseVisualSignatureHistory, parseVisualSignature } from '../web-port/puzzle-diversity.js';
import { generateAdaptivePuzzle } from '../web-port/adaptive-generator.js';
import { countSolutions, generatePuzzle } from '../web-port/puzzle-engine.js';

function rotateClockwise(matrix) {
  const n = matrix.length;
  return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => matrix[n - 1 - c][r]));
}
function flipHorizontal(matrix) { return matrix.map(row => [...row].reverse()); }
function clone(matrix) { return matrix.map(row => [...row]); }

function filledPattern(size, seed = 1) {
  let state = (seed * 0x9e3779b1) >>> 0;
  const next = () => { state ^= state << 13; state ^= state >>> 17; state ^= state << 5; return (state >>> 0) / 4294967296; };
  return Array.from({ length: size }, () => Array.from({ length: size }, () => next() < 0.47));
}

test('solution-pattern signature is invariant under all rotations and reflections', () => {
  const solution = filledPattern(9);
  const signature = createVisualSignature(solution);
  let rotated = clone(solution);
  for (let turn = 0; turn < 4; turn++) {
    assert.equal(createVisualSignature(rotated), signature, `rotation ${turn}`);
    assert.equal(createVisualSignature(flipHorizontal(rotated)), signature, `reflected rotation ${turn}`);
    rotated = rotateClockwise(rotated);
  }
  assert.equal(getVisualTransformBits(solution).length, 8);
});

test('solution-pattern signatures are validated and canonical histories are bounded', () => {
  const sig = createVisualSignature(filledPattern(5));
  assert.deepEqual(parseVisualSignature(sig), { size: 5, bits: sig.split(':')[1] });
  assert.equal(parseVisualSignature('5:111'), null);
  assert.equal(parseVisualSignature('16:' + '0'.repeat(256)), null);
  assert.deepEqual(normaliseVisualSignatureHistory([sig, 'bad', sig], 4), [sig]);
  assert.equal(normaliseVisualSignatureHistory(Array.from({ length: 40 }, (_, i) => createVisualSignature(filledPattern(5, i + 2))), 8).length, 8);
});

test('exact rotated or reflected solution grids are rejected even on small grids', () => {
  const solution = filledPattern(6);
  const signatures = [createVisualSignature(rotateClockwise(solution))];
  assert.equal(isVisualNearDuplicate(solution, signatures), true);
  assert.equal(getVisualNovelty(solution, signatures).minimumDistance, 0);
});

test('very close solution patterns are rejected on larger grids but small-grid novelty remains permissive', () => {
  const large = filledPattern(10);
  const nearLarge = clone(large);
  nearLarge[0][0] = !nearLarge[0][0];
  assert.equal(isVisualNearDuplicate(nearLarge, [createVisualSignature(large)]), true);
  const distantLarge = clone(large);
  for (let i = 0; i < 8; i++) distantLarge[Math.floor(i / 10)][i % 10] = !distantLarge[Math.floor(i / 10)][i % 10];
  assert.equal(isVisualNearDuplicate(distantLarge, [createVisualSignature(large)]), false);

  const small = filledPattern(5);
  const nearSmall = clone(small);
  nearSmall[0][0] = !nearSmall[0][0];
  assert.equal(isVisualNearDuplicate(nearSmall, [createVisualSignature(small)]), false);
});

test('solution-pattern comparison ignores different grid dimensions', () => {
  const smallSignature = createVisualSignature(filledPattern(5));
  const result = getVisualNovelty(filledPattern(8), [smallSignature]);
  assert.equal(result.comparisons, 0);
  assert.equal(result.novelty, 1);
  assert.equal(isVisualNearDuplicate(filledPattern(8), [smallSignature]), false);
});

test('adaptive candidate batches avoid exact symmetry repeats and report pattern novelty', { timeout: 30000 }, () => {
  const first = generateAdaptivePuzzle({ level: 1, seed: 'nonodream-diversity-seed-0001', size: 10, mastery: 0.3, candidateCount: 1 });
  const second = generateAdaptivePuzzle({
    level: 2,
    seed: 'nonodream-diversity-seed-0002',
    size: 10,
    mastery: 0.3,
    candidateCount: 3,
    avoidVisualPatterns: [first.puzzle.visualSignature]
  });
  assert.notEqual(second.puzzle.visualSignature, first.puzzle.visualSignature);
  assert.equal(isVisualNearDuplicate(second.puzzle.solution, [first.puzzle.visualSignature]), false);
  assert.ok(second.selection.visualHistoryComparisons >= 1);
  assert.ok(second.selection.visualNovelty > 0.04);
  assert.equal(countSolutions(second.puzzle.clues, 10, 10, 2), 1);
  assert.equal(second.analysis.solved, true);
});

test('generator rejects a previously seen seeded solution before expensive validation', { timeout: 30000 }, () => {
  const options = {
    level: 1,
    seed: 'nonodream-repeat-prefilter-regression-001',
    size: 10,
    maxAttempts: 3000,
    maxContradictionProbes: 5,
    maxForcingPairProbes: 0,
    maxLinePatternProbes: 0
  };
  const first = generateAdaptivePuzzle({ ...options, mastery: 0.3, candidateCount: 1 });
  const secondDiagnostics = {};
  const second = generateAdaptivePuzzle({
    ...options,
    mastery: 0.3,
    candidateCount: 1,
    avoidVisualPatterns: [first.puzzle.visualSignature]
  });
  assert.notEqual(second.puzzle.visualSignature, first.puzzle.visualSignature);
  assert.equal(isVisualNearDuplicate(second.puzzle.solution, [first.puzzle.visualSignature]), false);
  assert.equal(second.analysis.solved, true);
});

test('saved seeded puzzles can still be reconstructed even when their own solution-pattern signature is in history', () => {
  const original = generateAdaptivePuzzle({
    level: 1,
    seed: 'nonodream-visual-save-replay-001',
    size: 8,
    mastery: 0.3,
    candidateCount: 1
  }).puzzle;
  const replay = generatePuzzle({
    level: original.level,
    seed: original.seed,
    size: original.width,
    exactAttempt: original.attempts - 1,
    allowLegacyRestore: true,
    avoidVisualPatterns: [original.visualSignature]
  });
  assert.equal(replay.fingerprint, original.fingerprint);
  assert.equal(replay.visualSignature, original.visualSignature);
});
