import { performance } from 'node:perf_hooks';
import { generateAdaptivePuzzle, getGenerationContradictionBudget, getGenerationForcingPairBudget, getGenerationLinePatternBudget, getGenerationLinePatternDepth, getGenerationThreeLineBudget } from '../web-port/adaptive-generator.js';

const SAMPLE_COUNT = Number.isSafeInteger(Number(process.env.SAMPLES))
  ? Math.max(1, Math.min(100, Number(process.env.SAMPLES))) : 3;
const GRID_SIZES = Array.from({ length: 11 }, (_, index) => index + 5);
const unseenTechniqueProfile = Object.fromEntries([
  'single-cell-contradiction-proof', 'forcing-pair-proof', 'line-pattern-contradiction-proof', 'three-line-consistency'
].map(key => [key, { readiness: 0.5, observations: 0 }]));

const MASTERY_PROFILES = [
  { label: 'new-player', mastery: 0.3, skillProfile: unseenTechniqueProfile },
  {
    label: 'careful-learner', mastery: 0.76,
    skillProfile: {
      'single-cell-contradiction-proof': { readiness: 0.5, observations: 0 },
      'forcing-pair-proof': { readiness: 0.68, observations: 4 },
      'line-pattern-contradiction-proof': { readiness: 0.5, observations: 0 }
    }
  },
  {
    label: 'experienced', mastery: 0.95,
    skillProfile: {
      'single-cell-contradiction-proof': { readiness: 0.88, observations: 20 },
      'forcing-pair-proof': { readiness: 0.87, observations: 18 },
      'line-pattern-contradiction-proof': { readiness: 0.92, observations: 9 },
      'three-line-consistency': { readiness: 0.90, observations: 6 }
    }
  }
];

function summarize(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const median = sorted.length % 2
    ? sorted[(sorted.length - 1) / 2]
    : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
  const p90 = sorted[Math.max(0, Math.ceil(0.9 * sorted.length) - 1)];
  return {
    count: sorted.length,
    mean: values.reduce((sum, value) => sum + value, 0) / values.length,
    median,
    p90,
    max: sorted.at(-1)
  };
}

function rounded(value) { return Number(value.toFixed(2)); }

// Warm up module/JIT paths before timing samples.
generateAdaptivePuzzle({
  level: 1,
  seed: 'nonodream-v07-benchmark-warmup',
  size: 5,
  mastery: 0.3,
  candidateCount: 3
});

console.log(`# NonoDream full-grid adaptive generation benchmark`);
console.log(`Node ${process.version}; ${process.platform}/${process.arch}; ${SAMPLE_COUNT} samples per profile and size.`);
console.log('All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.');
console.log('');
console.log('| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Three-line budget | Three-line checks avg | Patterns removed | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |');
console.log('|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|');

for (const profile of MASTERY_PROFILES) {
  for (const size of GRID_SIZES) {
    const times = [];
    let failures = 0;
    let candidatesValidated = 0;
    let candidateRejects = 0;
    let nestedProbeTotal = 0;
    let threeLineCheckTotal = 0;
    let threeLineRemovalTotal = 0;
    for (let index = 0; index < SAMPLE_COUNT; index++) {
      const started = performance.now();
      try {
        const generated = generateAdaptivePuzzle({
          level: index + 1,
          seed: `nonodream-v07-${profile.label}-${size}-${String(index).padStart(3, '0')}`,
          size,
          mastery: profile.mastery,
          skillProfile: profile.skillProfile,
          candidateCount: 3,
          maxAttempts: 5000
        });
        candidatesValidated += generated.selection.candidatesEvaluated;
        candidateRejects += generated.selection.candidateFailures;
        nestedProbeTotal += generated.selection.nestedLinePatternProbes || 0;
        threeLineCheckTotal += generated.selection.threeLineChecks || 0;
        threeLineRemovalTotal += generated.selection.threeLinePatternRemovals || 0;
        times.push(performance.now() - started);
      } catch (error) {
        failures++;
        console.error(`FAILED ${profile.label} ${size}x${size} sample ${index}: ${error.message}`);
      }
    }
    const result = summarize(times);
    const budget = getGenerationContradictionBudget(profile.mastery, profile.skillProfile);
    const pairBudget = getGenerationForcingPairBudget(profile.mastery, profile.skillProfile);
    const lineBudget = getGenerationLinePatternBudget(profile.mastery, profile.skillProfile);
    const lineDepth = getGenerationLinePatternDepth(profile.mastery, profile.skillProfile);
    const threeLineBudget = getGenerationThreeLineBudget(profile.mastery, profile.skillProfile);
    console.log(`| ${profile.label} | ${size}×${size} | ${budget} | ${pairBudget} | ${lineBudget} | ${lineDepth} | ${threeLineBudget} | ${rounded(threeLineCheckTotal / Math.max(1, result.count))} | ${threeLineRemovalTotal} | ${rounded(nestedProbeTotal / Math.max(1, result.count))} | ${result.count}/${SAMPLE_COUNT} | ${candidatesValidated}/${SAMPLE_COUNT * 3} | ${candidateRejects} | ${rounded(result.mean)} ms | ${rounded(result.median)} ms | ${rounded(result.p90)} ms | ${rounded(result.max)} ms |`);
    if (failures) console.log(`<!-- failures: ${failures} -->`);
  }
}
