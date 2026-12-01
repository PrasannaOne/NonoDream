import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';
import { calculateClues, countSolutions, solveLogically } from '../web-port/puzzle-engine.js';

const path = fileURLToPath(new URL('./corpus/reference-corpus-v1.3.0.json', import.meta.url));
const corpus = JSON.parse(await readFile(path, 'utf8'));
const decoded = rows => rows.map(row => [...row].map(cell => cell === '1'));
const sizeSummary = new Map();
let failures = 0;
const started = performance.now();
for (const item of corpus.records) {
  const time = performance.now();
  const solution = decoded(item.solution);
  const clueOk = JSON.stringify(calculateClues(solution)) === JSON.stringify(item.clues);
  const unique = countSolutions(item.clues, item.size, item.size, 2) === 1;
  const result = solveLogically(item.clues, item.size, item.size, {
    ...item.validationOptions, allowContradictionProof: true
  });
  const solved = result.solved && JSON.stringify(result.board) === JSON.stringify(solution);
  const valid = clueOk && unique && solved;
  if (!valid) failures++;
  const stats = sizeSummary.get(item.size) || { count: 0, totalMs: 0, maxMs: 0 };
  const elapsed = performance.now() - time;
  stats.count++;
  stats.totalMs += elapsed;
  stats.maxMs = Math.max(stats.maxMs, elapsed);
  sizeSummary.set(item.size, stats);
  console.log(`${valid ? 'PASS' : 'FAIL'} ${item.id} ${elapsed.toFixed(2)}ms profile=${item.profile} pairChecks=${result.pairedLineChecks || 0}`);
}
console.log('\nNonoDream v1.3 reference corpus');
for (const [size, stats] of sizeSummary) {
  console.log(`${size}x${size}: ${stats.count} cases, avg ${(stats.totalMs / stats.count).toFixed(2)}ms, max ${stats.maxMs.toFixed(2)}ms`);
}
console.log(`${corpus.records.length - failures}/${corpus.records.length} passed in ${(performance.now() - started).toFixed(2)}ms`);
if (failures) process.exitCode = 1;
