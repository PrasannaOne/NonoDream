import { performance } from 'node:perf_hooks';
import fs from 'node:fs';
import { generatePuzzle } from '../web-port/puzzle-engine.js';
import { analyzePuzzleDifficulty } from '../web-port/difficulty-analyzer.js';
import {
  getTargetDifficultyPercentile, getGenerationContradictionBudget,
  getGenerationForcingPairBudget, getGenerationLinePatternBudget,
  getGenerationLinePatternDepth, getGenerationPairedLineBudget,
  getGenerationThreeLineBudget, getGenerationFourLineBudget,
  getGenerationFiveLineBudget, getGenerationGroupedBandBudget
} from '../web-port/adaptive-generator.js';
import { createVisualSignature, getVisualNovelty } from '../web-port/puzzle-diversity.js';
import { getCluePatternNovelty } from '../web-port/clue-diversity.js';

const oldCalibration = JSON.parse(fs.readFileSync(new URL('./cold-start-difficulty-calibration-v1.6.0.json', import.meta.url), 'utf8'));
const oldReferences = Object.fromEntries(oldCalibration.runs.map(run => [run.size, run.quantiles]));
const quantileKeys = ['p05', 'p10', 'p20', 'p30', 'p40', 'p50', 'p60', 'p70', 'p80', 'p90', 'p95'];
const quantilePoints = [0.05, 0.10, 0.20, 0.30, 0.40, 0.50, 0.60, 0.70, 0.80, 0.90, 0.95];
const profile = Object.freeze({
  'single-cell-contradiction-proof': { readiness: 0.94, observations: 24 },
  'forcing-pair-proof': { readiness: 0.93, observations: 22 },
  'line-pattern-contradiction-proof': { readiness: 0.94, observations: 20 },
  'three-line-consistency': { readiness: 0.90, observations: 6 },
  'four-line-consistency': { readiness: 0.50, observations: 0 },
  'paired-line-consistency': { readiness: 0.93, observations: 18 }
});
const mastery = 0.96;
const productionBudgets = {
  maxContradictionProbes: getGenerationContradictionBudget(mastery, profile),
  maxForcingPairProbes: getGenerationForcingPairBudget(mastery, profile),
  maxLinePatternProbes: getGenerationLinePatternBudget(mastery, profile),
  maxLinePatternDepth: getGenerationLinePatternDepth(mastery, profile),
  maxPairedLineChecks: getGenerationPairedLineBudget(mastery, profile),
  maxThreeLineChecks: getGenerationThreeLineBudget(mastery, profile),
  maxFourLineChecks: getGenerationFourLineBudget(mastery, profile),
  maxFiveLineChecks: getGenerationFiveLineBudget(mastery, profile),
  maxGroupedLineChecks: getGenerationGroupedBandBudget(mastery, profile)
};

function oldPercentile(size, score) {
  const reference = oldReferences[size];
  const values = quantileKeys.map(key => reference[key]);
  if (score < values[0]) return 0.025;
  if (score > values.at(-1)) return 0.975;
  for (let index = 1; index < values.length; index++) {
    if (score <= values[index]) {
      const lower = values[index - 1];
      const upper = values[index];
      if (upper <= lower) return (quantilePoints[index - 1] + quantilePoints[index]) / 2;
      return quantilePoints[index - 1] + ((score - lower) / (upper - lower)) *
        (quantilePoints[index] - quantilePoints[index - 1]);
    }
  }
  return 0.975;
}

function legacyScore(analysis, configuredDepth) {
  // Before v1.21, every line-pattern proof event was treated as nested whenever
  // the configured depth ceiling exceeded one, even if no nested proof ran.
  const legacyNestedEvents = configuredDepth > 1
    ? (analysis.techniqueCounts['line-pattern-contradiction-proof'] || 0) : 0;
  return Number((analysis.reasoningScore +
    (legacyNestedEvents - analysis.nestedLinePatternProofCount) * 3.25).toFixed(3));
}

function rank(candidates, percentileField) {
  return [...candidates].sort((a, b) =>
    (a[percentileField] - b[percentileField]) ||
    (b.visualNovelty - a.visualNovelty) ||
    (b.clueNovelty - a.clueNovelty) ||
    a.seed.localeCompare(b.seed));
}

const started = performance.now();
let isolatedGenerated = 0;
let isolatedFailures = 0;
let isolatedLinePatternCandidates = 0;
let isolatedNestedCandidates = 0;
let isolatedOldNestedEvents = 0;
let isolatedActualNestedBranches = 0;
let isolatedScoreAdjustmentTotal = 0;
let isolatedMaxScoreAdjustment = 0;
const isolatedBySize = {};

// Controlled activation sweep: isolate line-pattern contradiction proofs so
// their real nested usage can be observed without earlier techniques masking it.
for (let size = 5; size <= 15; size++) {
  const stats = { generated: 0, linePatternCandidates: 0, nestedCandidates: 0 };
  for (let index = 0; index < 30; index++) {
    try {
      const diagnostics = {};
      const puzzle = generatePuzzle({
        level: index + 1,
        seed: `nested-scan-${size}-${String(index).padStart(2, '0')}`,
        difficulty: 'hard',
        size,
        maxAttempts: 1000,
        maxContradictionProbes: 0,
        maxForcingPairProbes: 0,
        maxLinePatternProbes: 16,
        maxLinePatternDepth: 2,
        maxPairedLineChecks: 0,
        maxThreeLineChecks: 0,
        maxFourLineChecks: 0,
        maxFiveLineChecks: 0,
        maxGroupedLineChecks: 0,
        includeSolverTrace: true,
        diagnostics
      });
      const analysis = analyzePuzzleDifficulty(puzzle.clues, size, size, { solverResult: diagnostics.solverResult });
      const lineEvents = analysis.techniqueCounts['line-pattern-contradiction-proof'] || 0;
      const nestedBranches = analysis.nestedLinePatternProofCount || 0;
      const legacyNestedEvents = lineEvents;
      const scoreAdjustment = (legacyNestedEvents - nestedBranches) * 3.25;
      stats.generated++;
      isolatedGenerated++;
      if (lineEvents > 0) { stats.linePatternCandidates++; isolatedLinePatternCandidates++; }
      if (nestedBranches > 0) {
        stats.nestedCandidates++;
        isolatedNestedCandidates++;
        isolatedOldNestedEvents += legacyNestedEvents;
        isolatedActualNestedBranches += nestedBranches;
        isolatedScoreAdjustmentTotal += scoreAdjustment;
        isolatedMaxScoreAdjustment = Math.max(isolatedMaxScoreAdjustment, scoreAdjustment);
      }
    } catch {
      isolatedFailures++;
    }
  }
  isolatedBySize[size] = stats;
}

// Production-profile selection audit: compare the old trace penalty against
// corrected trace scoring in 30 actual five-candidate batches across 11×11–15×15.
let productionCandidates = 0;
let productionFailures = 0;
let productionNestedCandidates = 0;
let productionOldNestedEvents = 0;
let productionActualNestedBranches = 0;
let changedSelectedBatches = 0;
const productionBatches = [];
const targetPercentile = getTargetDifficultyPercentile(mastery);
for (const size of [11, 12, 13, 14, 15]) {
  for (let batch = 0; batch < 6; batch++) {
    const seenFingerprints = new Set();
    const seenVisualPatterns = new Set();
    const seenCluePatterns = [];
    const candidates = [];
    for (let index = 0; index < 5; index++) {
      const seed = `nonodream-v122-prod-ranking-${size}-${batch}-${index}`;
      try {
        const diagnostics = {};
        const puzzle = generatePuzzle({
          level: batch + 1,
          seed,
          difficulty: 'hard',
          size,
          maxAttempts: 1000,
          ...productionBudgets,
          includeSolverTrace: true,
          diagnostics,
          avoidFingerprints: [...seenFingerprints],
          avoidVisualPatterns: [...seenVisualPatterns]
        });
        seenFingerprints.add(puzzle.fingerprint);
        const visualNovelty = getVisualNovelty(puzzle.solution, [...seenVisualPatterns]);
        seenVisualPatterns.add(puzzle.visualSignature || createVisualSignature(puzzle.solution));
        const clueNovelty = getCluePatternNovelty(puzzle.clues, size, size, seenCluePatterns);
        seenCluePatterns.push(clueNovelty.signature);
        const analysis = analyzePuzzleDifficulty(puzzle.clues, size, size, { solverResult: diagnostics.solverResult });
        const oldScore = legacyScore(analysis, productionBudgets.maxLinePatternDepth);
        const actualNested = analysis.nestedLinePatternProofCount || 0;
        productionNestedCandidates += actualNested > 0 ? 1 : 0;
        productionOldNestedEvents += analysis.techniqueCounts['line-pattern-contradiction-proof'] || 0;
        productionActualNestedBranches += actualNested;
        candidates.push({
          seed,
          analysis,
          oldPercentile: oldPercentile(size, oldScore),
          newPercentile: analysis.engineRelativeDifficultyPercentile,
          visualNovelty: visualNovelty.novelty,
          clueNovelty: clueNovelty.novelty
        });
        productionCandidates++;
      } catch {
        productionFailures++;
      }
    }
    if (candidates.length !== 5) continue;
    const oldSelection = rank(candidates, 'oldPercentile')[Math.round(targetPercentile * 4)];
    const newSelection = rank(candidates, 'newPercentile')[Math.round(targetPercentile * 4)];
    const changed = oldSelection.seed !== newSelection.seed;
    if (changed) changedSelectedBatches++;
    productionBatches.push({ size, batch, changed, oldSeed: oldSelection.seed, newSeed: newSelection.seed });
  }
}

console.log('# NonoDream v1.22.0 generator trace-ranking audit');
console.log('The old score is reconstructed from the v1.20/v1.6 trace rule; the corrected score uses actual nested proof branches and the v1.21 calibration.');
console.log('\n## Controlled nested-proof activation sweep');
console.log(`- Generated: ${isolatedGenerated}/330; failures: ${isolatedFailures}`);
console.log(`- Candidates with line-pattern proof events: ${isolatedLinePatternCandidates}`);
console.log(`- Candidates with actual nested proofs: ${isolatedNestedCandidates}`);
console.log(`- Legacy nested-event count on those candidates: ${isolatedOldNestedEvents}`);
console.log(`- Actual nested rejected-pattern branches: ${isolatedActualNestedBranches}`);
console.log(`- Total legacy score overstatement on those candidates: ${isolatedScoreAdjustmentTotal.toFixed(2)} points; maximum candidate adjustment: ${isolatedMaxScoreAdjustment.toFixed(2)} points`);
console.log('| Grid | Generated | Line-pattern candidates | Nested candidates |');
console.log('|---|---:|---:|---:|');
for (const [size, stats] of Object.entries(isolatedBySize)) {
  console.log(`| ${size}×${size} | ${stats.generated}/30 | ${stats.linePatternCandidates} | ${stats.nestedCandidates} |`);
}
console.log('\n## Production-profile selection comparison');
console.log(`- Candidate batches: ${productionBatches.length}/30; candidates: ${productionCandidates}/150; failures: ${productionFailures}`);
console.log(`- Actual nested-proof candidates: ${productionNestedCandidates}; line-pattern proof events: ${productionOldNestedEvents}; actual nested branches: ${productionActualNestedBranches}`);
console.log(`- Selected candidate changed under corrected scoring: ${changedSelectedBatches}/${productionBatches.length} batches`);
console.log(`- Profile budgets: ${JSON.stringify(productionBudgets)}`);
console.log(`- Target percentile: ${targetPercentile}`);
console.log(`\nElapsed: ${(performance.now() - started).toFixed(1)} ms`);
console.log('Scope: deterministic candidate-selection instrumentation only; no claim of human-perceived difficulty or device performance.');
if (isolatedGenerated !== 330 || isolatedFailures || productionBatches.length !== 30 || productionCandidates !== 150 || productionFailures) {
  process.exitCode = 1;
}
