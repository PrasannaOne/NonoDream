import { performance } from 'node:perf_hooks';
import { countSolutions, solveLogically, calculateClues } from '../web-port/puzzle-engine.js';
import { HUMAN_REASONING_CASES } from './fixtures/human-reasoning-cases.js';

console.log('NonoDream human-reasoning regression benchmark');
console.log('Fixtures are correctness checks, not human-calibrated difficulty labels.\n');
let failed = 0;
for (const fixture of HUMAN_REASONING_CASES) {
  const start = performance.now();
  const result = solveLogically(fixture.clues, fixture.height, fixture.width, {
    ...fixture.options,
    ...(fixture.initialBoard ? { initialBoard: fixture.initialBoard.map(row => [...row]) } : {})
  });
  const elapsed = performance.now() - start;
  const unique = countSolutions(fixture.clues, fixture.height, fixture.width, 2) === 1;
  const clueConsistent = JSON.stringify(calculateClues(fixture.solution)) === JSON.stringify(fixture.clues);
  const expectedSolution = result.solved && result.board.every((row, r) => row.every((value, c) => value === fixture.solution[r][c]));
  const techniqueSeen = result.trace?.some(step => step.technique === fixture.expectedTechnique) || false;
  const pass = result.solved && unique && clueConsistent && expectedSolution && techniqueSeen;
  if (!pass) failed++;
  console.log(`${pass ? 'PASS' : 'FAIL'} ${fixture.id.padEnd(34)} ${elapsed.toFixed(2).padStart(8)} ms  ${result.trace?.length || 0} trace steps`);
}
console.log(`\n${HUMAN_REASONING_CASES.length - failed}/${HUMAN_REASONING_CASES.length} fixtures passed.`);
if (failed) process.exitCode = 1;
