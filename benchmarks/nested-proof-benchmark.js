import { performance } from 'node:perf_hooks';
import { strict as assert } from 'node:assert';
import { countSolutions, solveLogically } from '../web-port/puzzle-engine.js';
import { HUMAN_REASONING_CASES } from './fixtures/human-reasoning-cases.js';

const fixture = HUMAN_REASONING_CASES.find(item => item.id === 'nested-line-pattern-proof-7x7');
assert.ok(fixture, 'nested proof fixture must exist');
assert.equal(countSolutions(fixture.clues, fixture.height, fixture.width, 2), 1, 'fixture must have exactly one solution');

const REPEATS = Number.isSafeInteger(Number(process.env.REPEATS))
  ? Math.max(5, Math.min(500, Number(process.env.REPEATS))) : 40;

function run(depth, includeTrace = false) {
  return solveLogically(fixture.clues, fixture.height, fixture.width, {
    includeTrace,
    includeProofTrails: includeTrace,
    maxContradictionProbes: 0,
    maxForcingPairProbes: 0,
    maxLinePatternProbes: 16,
    maxLinePatternDepth: depth
  });
}

const shallowWarmup = run(1);
const deepWarmup = run(2);
assert.equal(shallowWarmup.status, 'stalled', 'one proof layer should stall on the benchmark fixture');
assert.equal(deepWarmup.solved, true, 'two proof layers should solve the benchmark fixture');
assert.ok(deepWarmup.nestedLinePatternProbes > 0);

function summarize(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    mean: values.reduce((sum, value) => sum + value, 0) / values.length,
    median: sorted[Math.floor(sorted.length / 2)],
    p90: sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.9) - 1)],
    max: sorted.at(-1)
  };
}

const results = [];
for (const depth of [1, 2]) {
  const times = [];
  let totalNestedProbes = 0;
  for (let index = 0; index < REPEATS; index++) {
    const started = performance.now();
    const result = run(depth);
    times.push(performance.now() - started);
    totalNestedProbes += result.nestedLinePatternProbes || 0;
  }
  const stats = summarize(times);
  results.push({ depth, status: depth === 1 ? shallowWarmup.status : deepWarmup.status, nestedProbes: totalNestedProbes / REPEATS, ...stats });
}

console.log('# NonoDream nested line-pattern proof benchmark');
console.log(`Node ${process.version}; ${process.platform}/${process.arch}; ${REPEATS} repetitions per depth.`);
console.log('Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.');
console.log('');
console.log('| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |');
console.log('|---:|---|---:|---:|---:|---:|---:|');
for (const item of results) {
  console.log(`| ${item.depth} | ${item.status} | ${item.mean.toFixed(3)} ms | ${item.median.toFixed(3)} ms | ${item.p90.toFixed(3)} ms | ${item.max.toFixed(3)} ms | ${item.nestedProbes.toFixed(2)} |`);
}

const traced = run(2, true);
assert.equal(traced.solved, true);
const nestedProof = traced.trace.find(step => step.technique === 'line-pattern-contradiction-proof' && step.proofDepth === 2);
assert.ok(nestedProof, 'trace should identify the two-layer proof');
assert.ok(nestedProof.rejected.some(item => item.proof?.steps?.length > 0), 'trace should retain child deduction chains');
