import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { analyzePuzzleDifficulty } from '../web-port/difficulty-analyzer.js';
import { solveLogically } from '../web-port/puzzle-engine.js';
import { HUMAN_REASONING_CASES } from '../benchmarks/fixtures/human-reasoning-cases.js';

test('legacy nested-event scoring overstates the nested 7x7 fixture compared with actual rejected branches', () => {
  const fixture = HUMAN_REASONING_CASES.find(item => item.id === 'nested-line-pattern-proof-7x7');
  const solved = solveLogically(fixture.clues, 7, 7, {
    ...fixture.options,
    includeTrace: true,
    includeProofTrails: true
  });
  const analysis = analyzePuzzleDifficulty(fixture.clues, 7, 7, { solverResult: solved });
  const legacyNestedEvents = analysis.techniqueCounts['line-pattern-contradiction-proof'];
  assert.equal(legacyNestedEvents, 3);
  assert.equal(analysis.nestedLinePatternProofCount, 1);
  assert.equal((legacyNestedEvents - analysis.nestedLinePatternProofCount) * 3.25, 6.5);
});

test('v1.22 generator selection audit records the bounded decision and candidate-pool trade-off', async () => {
  const script = await readFile(new URL('../benchmarks/generator-trace-ranking-audit-v1.22.0.js', import.meta.url), 'utf8');
  const report = await readFile(new URL('../benchmarks/GENERATOR-TRACE-SELECTION-V1.22.0.md', import.meta.url), 'utf8');
  assert.match(script, /330/);
  assert.match(script, /productionBudgets/);
  assert.match(report, /4\/330 candidates contained actual nested proof branches/);
  assert.match(report, /selected candidate was identical/);
  assert.match(report, /14\/20 \(70%\)/);
  assert.match(report, /Keep the existing candidate-count policy unchanged/);
});
