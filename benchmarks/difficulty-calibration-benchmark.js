import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getEngineRelativeDifficultyPercentile, getDifficultyCalibrationSummary } from '../web-port/difficulty-calibration.js';

const data = JSON.parse(readFileSync(new URL('./cold-start-difficulty-calibration-v1.21.0.json', import.meta.url), 'utf8'));
const summary = getDifficultyCalibrationSummary();
assert.equal(data.totalSamples, 440);
assert.equal(data.totalFailures, 0);
assert.equal(summary.sampleCountPerSize, 40);
assert.equal(summary.humanCalibrated, false);
assert.deepEqual(data.runs.map(item => item.size), Array.from({ length: 11 }, (_, index) => index + 5));
for (const run of data.runs) {
  assert.equal(run.sampleCount, 40);
  assert.equal(run.perSeed.length, 40);
  const reference = run.quantiles;
  assert.ok(Math.abs(getEngineRelativeDifficultyPercentile(run.size, reference.p50) - 0.5) < 0.0001);
  let previous = -1;
  for (const score of run.scores) {
    const percentile = getEngineRelativeDifficultyPercentile(run.size, score);
    assert.ok(percentile >= previous, `non-monotonic percentile at ${run.size}x${run.size}`);
    previous = percentile;
  }
}
console.log('NonoDream engine-relative difficulty calibration check');
console.log(`Samples: ${data.totalSamples} (${summary.sampleCountPerSize} at each of 11 sizes), failures: ${data.totalFailures}`);
for (const run of data.runs) console.log(`${run.size}x${run.size}: p10=${run.quantiles.p10}, p50=${run.quantiles.p50}, p90=${run.quantiles.p90}`);
console.log('11/11 size distributions valid; percentile maps are monotonic.');
console.log('Reminder: engine-relative reference only, not human-calibrated.');
