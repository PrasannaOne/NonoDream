/** Rebuild the deterministic engine-relative difficulty reference offline. */
import { writeFileSync } from 'node:fs';
import { generatePuzzle } from '../web-port/puzzle-engine.js';
import { analyzePuzzleDifficulty } from '../web-port/difficulty-analyzer.js';

const runs = [];
const started = performance.now();
for (let size = 5; size <= 15; size++) {
  const scores = [];
  const perSeed = [];
  let failures = 0;
  const sizeStarted = performance.now();
  for (let index = 0; index < 40; index++) {
    const seed = `nd121-calibration-${size}-${index}-20261126`;
    const diagnostics = {};
    try {
      const puzzle = generatePuzzle({
        difficulty: 'easy', level: index + 1, seed, size, maxAttempts: 1800,
        maxContradictionProbes: 16, maxForcingPairProbes: 3,
        maxLinePatternProbes: 16, maxLinePatternDepth: 2,
        maxPairedLineChecks: 5000, includeSolverTrace: true, diagnostics
      });
      const analysis = analyzePuzzleDifficulty(puzzle.clues, size, size, { solverResult: diagnostics.solverResult });
      if (!analysis.solved || !Number.isFinite(analysis.reasoningScore)) throw new Error('Candidate did not receive a complete valid reasoning score.');
      scores.push(analysis.reasoningScore);
      perSeed.push({ seed, score: analysis.reasoningScore, techniques: analysis.techniqueCounts, iterations: analysis.iterations, steps: analysis.reasoningSteps });
    } catch {
      failures++;
    }
  }
  scores.sort((a, b) => a - b);
  const quantile = fraction => scores.length ? scores[Math.min(scores.length - 1, Math.floor(fraction * (scores.length - 1)))] : null;
  runs.push({
    size, sampleCount: scores.length, failures,
    quantiles: { p05: quantile(.05), p10: quantile(.10), p20: quantile(.20), p30: quantile(.30), p40: quantile(.40), p50: quantile(.50), p60: quantile(.60), p70: quantile(.70), p80: quantile(.80), p90: quantile(.90), p95: quantile(.95) },
    scores, perSeed, elapsedMs: Math.round(performance.now() - sizeStarted)
  });
  console.log(`${size}x${size}: ${scores.length}/40 samples, failures=${failures}`);
}
const output = {
  version: '1.21.0', createdAt: '2026-11-26',
  method: '40 deterministic seeded valid unique logically solvable generated puzzles per square grid size; provisional engine-relative difficulty reference only, not human-calibrated',
  totalSamples: runs.reduce((sum, run) => sum + run.sampleCount, 0),
  totalFailures: runs.reduce((sum, run) => sum + run.failures, 0),
  elapsedMs: Math.round(performance.now() - started), runs
};
writeFileSync(new URL('./cold-start-difficulty-calibration-v1.21.0.json', import.meta.url), `${JSON.stringify(output, null, 2)}\n`);
console.log(`Wrote ${output.totalSamples} samples with ${output.totalFailures} failures in ${output.elapsedMs}ms.`);
