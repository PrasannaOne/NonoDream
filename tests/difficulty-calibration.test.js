import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getEngineRelativeDifficultyPercentile, getDifficultyCalibrationSummary } from '../web-port/difficulty-calibration.js';
import { analyzePuzzleDifficulty } from '../web-port/difficulty-analyzer.js';
import { calculateClues, solveLogically } from '../web-port/puzzle-engine.js';

const calibration = JSON.parse(readFileSync(new URL('../benchmarks/cold-start-difficulty-calibration-v1.21.0.json', import.meta.url), 'utf8'));

test('engine difficulty calibration contains 40 valid deterministic samples for every grid size', () => {
  assert.equal(calibration.version, '1.21.0');
  assert.equal(calibration.totalSamples, 440);
  assert.equal(calibration.totalFailures, 0);
  assert.deepEqual(calibration.runs.map(item => item.size), Array.from({ length: 11 }, (_, index) => index + 5));
  assert.ok(calibration.runs.every(item => item.sampleCount === 40 && item.perSeed.length === 40));
});

test('calibrated engine-relative percentile is monotonic and anchored near the reference quantiles', () => {
  const summary = getDifficultyCalibrationSummary();
  assert.equal(summary.humanCalibrated, false);
  assert.equal(summary.version, 'engine-reference-40-per-size-v1.21.0');
  assert.equal(summary.sampleCountPerSize, 40);
  for (const run of calibration.runs) {
    const p50 = run.quantiles.p50;
    assert.ok(Math.abs(getEngineRelativeDifficultyPercentile(run.size, p50) - 0.5) < 0.0001);
    let previous = -1;
    for (const score of run.scores) {
      const percentile = getEngineRelativeDifficultyPercentile(run.size, score);
      assert.ok(percentile >= previous);
      previous = percentile;
    }
  }
});

test('calibration rejects unknown sizes and non-finite reasoning scores', () => {
  assert.equal(getEngineRelativeDifficultyPercentile(4, 10), null);
  assert.equal(getEngineRelativeDifficultyPercentile(16, 10), null);
  assert.equal(getEngineRelativeDifficultyPercentile(10, Number.NaN), null);
});

test('difficulty analyser exposes size-normalised engine percentile without claiming human calibration', () => {
  const solution = [
    [0,1,0,0,0], [1,1,1,0,0], [1,1,1,1,0], [0,1,1,1,0], [0,0,1,0,0]
  ];
  const clues = calculateClues(solution);
  const solved = solveLogically(clues, 5, 5, { includeTrace: true, allowContradictionProof: true, maxContradictionProbes: 16 });
  const analysis = analyzePuzzleDifficulty(clues, 5, 5, { solverResult: solved });
  assert.equal(analysis.calibrated, false);
  assert.equal(analysis.difficultyCalibrationSampleCount, 40);
  assert.ok(analysis.engineRelativeDifficultyPercentile >= 0 && analysis.engineRelativeDifficultyPercentile <= 1);
});
