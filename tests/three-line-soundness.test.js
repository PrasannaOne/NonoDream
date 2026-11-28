import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';

test('bounded three-line deductions agree with 220 known valid partial boards', () => {
  const rng = createRng('nonodream-three-line-soundness-v1');
  let deductions = 0;
  for (let caseIndex = 0; caseIndex < 220; caseIndex++) {
    const size = 5 + (caseIndex % 11);
    const solution = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => rng() < 0.47)
    );
    const initialBoard = solution.map(row => row.map(value =>
      rng() < 0.22 ? Number(value) : -1
    ));
    const budget = [1, 250, 2000, 12000, 50000][caseIndex % 5];
    const result = solveLogically(calculateClues(solution), size, size, {
      initialBoard,
      maxThreeLineChecks: budget
    });
    assert.notEqual(result.status, 'contradiction', `valid case ${caseIndex} at ${size}x${size} was rejected`);
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        if (result.board[row][col] === -1) continue;
        assert.equal(Boolean(result.board[row][col]), Boolean(solution[row][col]),
          `incorrect deduction in case ${caseIndex}, cell ${row},${col}`);
        if (initialBoard[row][col] === -1) deductions++;
      }
    }
  }
  assert.ok(deductions > 0, 'the corpus should exercise actual deductions');
});
