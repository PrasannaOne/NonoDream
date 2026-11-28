import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';

const BUDGET = 50000;
const patterns = ['checkerboard', 'vertical-stripes', 'diagonal', 'quadrants', 'seeded-random'];
const rng = createRng('nonodream-v120-hybrid-adversarial-test-v1');

function solutionFor(size, pattern) {
  return Array.from({ length: size }, (_, row) => Array.from({ length: size }, (_, col) => {
    if (pattern === 'checkerboard') return (row + col) % 2 === 0;
    if (pattern === 'vertical-stripes') return col % 2 === 0;
    if (pattern === 'diagonal') return row === col || row + col === size - 1 || (row + 2 * col) % 5 === 0;
    if (pattern === 'quadrants') return (row < size / 2) === (col < size / 2);
    return rng() < 0.5;
  }));
}

test('hybrid and grouped-band reasoning stay sound on adversarial 11x11–15x15 structures', () => {
  let cases = 0;
  for (const size of [11, 12, 13, 14, 15]) {
    for (const pattern of patterns) {
      const solution = solutionFor(size, pattern);
      const revealRate = ((cases % 4) * 0.1);
      const initialBoard = solution.map(row => row.map(value => rng() < revealRate ? Number(value) : -1));
      const result = solveLogically(calculateClues(solution), size, size, {
        initialBoard,
        allowContradictionProof: false,
        maxContradictionProbes: 0,
        maxForcingPairProbes: 0,
        maxLinePatternProbes: 0,
        maxLinePatternDepth: 0,
        maxPairedLineChecks: BUDGET,
        maxThreeLineChecks: BUDGET,
        maxFourLineChecks: BUDGET,
        maxFiveLineChecks: BUDGET,
        maxGroupedLineChecks: BUDGET
      });
      assert.notEqual(result.status, 'contradiction', `${size}x${size} ${pattern} was falsely contradicted`);
      for (let row = 0; row < size; row++) for (let col = 0; col < size; col++) {
        const actual = result.board[row][col];
        if (initialBoard[row][col] !== -1) assert.equal(Number(Boolean(actual)), Number(solution[row][col]));
        if (actual !== -1) assert.equal(Number(Boolean(actual)), Number(solution[row][col]), `${size}x${size} ${pattern} wrong commitment at ${row},${col}`);
      }
      for (const key of ['pairedLineChecks', 'threeLineChecks', 'fourLineChecks', 'fiveLineChecks', 'groupedLineChecks']) {
        assert.ok(result[key] <= BUDGET, `${key} exceeded its cap on ${size}x${size} ${pattern}`);
      }
      assert.ok(result.hybridPropagationRounds <= size * size, 'monotonic propagation must remain finite');
      cases++;
    }
  }
  assert.equal(cases, 25);
});
