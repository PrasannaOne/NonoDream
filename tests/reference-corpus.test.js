import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { calculateClues, countSolutions, solveLogically } from '../web-port/puzzle-engine.js';

const corpusUrl = new URL('../benchmarks/corpus/reference-corpus-v1.3.0.json', import.meta.url);
const corpus = JSON.parse(await readFile(fileURLToPath(corpusUrl), 'utf8'));
const decodeSolution = rows => rows.map(row => [...row].map(cell => cell === '1'));

test('v1.3 deterministic reference corpus covers all eleven square sizes', () => {
  assert.equal(corpus.version, '1.3.0');
  assert.equal(corpus.records.length, 55);
  for (let size = 5; size <= 15; size++) {
    assert.equal(corpus.records.filter(item => item.size === size).length, 5, `${size}x${size} coverage`);
  }
});

test('all 55 reference puzzles remain clue-consistent, unique and solvable under recorded human-logic budgets', { timeout: 30000 }, () => {
  for (const record of corpus.records) {
    const solution = decodeSolution(record.solution);
    const prefix = record.id;
    assert.equal(solution.length, record.size, `${prefix} height`);
    assert.ok(solution.every(row => row.length === record.size), `${prefix} width`);
    assert.deepEqual(calculateClues(solution), record.clues, `${prefix} clue consistency`);
    assert.equal(countSolutions(record.clues, record.size, record.size, 2), 1, `${prefix} uniqueness`);
    const solved = solveLogically(record.clues, record.size, record.size, {
      ...record.validationOptions,
      allowContradictionProof: true,
      includeTrace: true
    });
    assert.equal(solved.solved, true, `${prefix} logical solvability`);
    assert.deepEqual(solved.board, solution, `${prefix} deterministic result`);
    assert.ok(solved.pairedLineChecks <= record.validationOptions.maxPairedLineChecks, `${prefix} pair budget`);
  }
});
