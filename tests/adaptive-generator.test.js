import test from 'node:test';
import assert from 'node:assert/strict';
import { generateAdaptivePuzzle, getTargetDifficultyPercentile, getGenerationContradictionBudget, getGenerationForcingPairBudget, getGenerationLinePatternBudget, getGenerationLinePatternDepth, getGenerationPairedLineBudget, getGenerationThreeLineBudget, getGenerationFourLineBudget, getGenerationFiveLineBudget, getGenerationGroupedBandBudget, getAdaptiveCandidateCount, chooseCandidateByPercentile } from '../web-port/adaptive-generator.js';
import { countSolutions, generatePuzzle, solveLogically } from '../web-port/puzzle-engine.js';
import { analyzePuzzleDifficulty } from '../web-port/difficulty-analyzer.js';

const mockCandidates = [
  { seed: 'low', puzzle: { id: 'low' }, analysis: { score: 4 } },
  { seed: 'mid', puzzle: { id: 'mid' }, analysis: { score: 8 } },
  { seed: 'high', puzzle: { id: 'high' }, analysis: { score: 12 } }
];

test('target difficulty percentile rises with Bayesian mastery', () => {
  const beginnerTarget = getTargetDifficultyPercentile(0.3);
  const expertTarget = getTargetDifficultyPercentile(0.85);
  assert.ok(expertTarget > beginnerTarget);
  assert.ok(beginnerTarget < 0.25);
  assert.ok(expertTarget > 0.75);
  assert.equal(chooseCandidateByPercentile(mockCandidates, beginnerTarget).candidate.puzzle.id, 'low');
  assert.equal(chooseCandidateByPercentile(mockCandidates, 0.5).candidate.puzzle.id, 'mid');
  assert.equal(chooseCandidateByPercentile(mockCandidates, expertTarget).candidate.puzzle.id, 'high');
});

test('candidate ranking selects a lower or higher reasoning score by target percentile', () => {
  assert.equal(chooseCandidateByPercentile(mockCandidates, 0).candidate.puzzle.id, 'low');
  assert.equal(chooseCandidateByPercentile(mockCandidates, 1).candidate.puzzle.id, 'high');
});

test('clue-rhythm novelty breaks ties only after equal reasoning and solution novelty', () => {
  const candidates = [
    { seed: 'a', puzzle: {}, analysis: { score: 10 }, novelty: { novelty: 0.8 }, clueNovelty: { novelty: 0.2 } },
    { seed: 'b', puzzle: {}, analysis: { score: 10 }, novelty: { novelty: 0.8 }, clueNovelty: { novelty: 0.7 } },
    { seed: 'c', puzzle: {}, analysis: { score: 11 }, novelty: { novelty: 1 }, clueNovelty: { novelty: 1 } }
  ];
  const choice = chooseCandidateByPercentile(candidates, 0);
  assert.equal(choice.ordered[0].seed, 'b');
  assert.equal(choice.ordered[1].seed, 'a');
  assert.equal(choice.ordered[2].seed, 'c');
});

test('expert background candidate pool expands only after strong mastery or repeated advanced-technique evidence', () => {
  assert.equal(getAdaptiveCandidateCount(0.3), 3);
  assert.equal(getAdaptiveCandidateCount(0.73), 3);
  assert.equal(getAdaptiveCandidateCount(0.74), 5);

  const oneAdvancedExposure = {
    'line-pattern-contradiction-proof': { readiness: 0.95, observations: 1 },
    'paired-line-consistency': { readiness: 0.95, observations: 1 }
  };
  assert.equal(getAdaptiveCandidateCount(0.7, oneAdvancedExposure), 3);

  const repeatedLinePattern = {
    'line-pattern-contradiction-proof': { readiness: 0.78, observations: 2 }
  };
  assert.equal(getAdaptiveCandidateCount(0.7, repeatedLinePattern), 5);

  const broadEvidence = {
    'single-cell-contradiction-proof': { readiness: 0.83, observations: 3 },
    'forcing-pair-proof': { readiness: 0.84, observations: 3 }
  };
  assert.equal(getAdaptiveCandidateCount(0.7, broadEvidence), 5);

  const weakReadiness = {
    'single-cell-contradiction-proof': { readiness: 0.81, observations: 3 },
    'forcing-pair-proof': { readiness: 0.70, observations: 9 }
  };
  assert.equal(getAdaptiveCandidateCount(0.7, weakReadiness), 3);
});

test('generation reasoning budgets grow conservatively with Bayesian mastery', () => {
  assert.equal(getGenerationContradictionBudget(0), 0);
  assert.equal(getGenerationContradictionBudget(0.3), 5);
  assert.equal(getGenerationContradictionBudget(0.5), 8);
  assert.equal(getGenerationContradictionBudget(1), 16);
  assert.ok(getGenerationContradictionBudget(0.8) > getGenerationContradictionBudget(0.4));
  assert.equal(getGenerationForcingPairBudget(0.3), 0);
  assert.equal(getGenerationForcingPairBudget(0.5), 1);
  assert.equal(getGenerationForcingPairBudget(1), 3);
  assert.equal(getGenerationLinePatternBudget(0.5), 0);
  assert.equal(getGenerationLinePatternBudget(0.78), 7);
  assert.equal(getGenerationLinePatternBudget(1), 12);
  assert.equal(getGenerationLinePatternDepth(0.5), 0);
  assert.equal(getGenerationLinePatternDepth(0.9), 1);
  assert.equal(getGenerationPairedLineBudget(0.5), 0);
  assert.equal(getGenerationPairedLineBudget(0.9), 160);
});



test('experienced Bayesian profile can unlock bounded nested line-pattern generation', { timeout: 30000 }, () => {
  const skillProfile = {
    'single-cell-contradiction-proof': { readiness: 0.92, observations: 20 },
    'forcing-pair-proof': { readiness: 0.91, observations: 18 },
    'line-pattern-contradiction-proof': { readiness: 0.91, observations: 9 }
  };
  const result = generateAdaptivePuzzle({
    level: 19,
    seed: 'nonodream-v1-expert-nested-15x15',
    difficulty: 'easy',
    size: 15,
    mastery: 0.93,
    skillProfile,
    candidateCount: 1,
    maxAttempts: 2500
  });
  assert.equal(result.puzzle.width, 15);
  assert.equal(result.selection.maxLinePatternDepth, 2);
  assert.equal(result.analysis.solved, true);
  assert.equal(countSolutions(result.puzzle.clues, 15, 15, 2), 1);
});

test('adaptive generation rejects unsupported nested proof depth', () => {
  assert.throws(() => generateAdaptivePuzzle({ level: 1, seed: 'nonodream-invalid-depth-test', size: 5, maxLinePatternDepth: 3 }), /maxLinePatternDepth/);
});

test('adaptive generator evaluates and selects a validated 15x15 candidate batch', { timeout: 30000 }, () => {
  const result = generateAdaptivePuzzle({
    level: 4,
    seed: 'nonodream-adaptive-batch-15x15',
    difficulty: 'easy',
    journeySeed: '0123456789abcdef0123456789abcdef',
    size: 15,
    mastery: 0.78,
    candidateCount: 3,
    maxAttempts: 1000
  });
  assert.equal(result.puzzle.width, 15);
  assert.equal(result.puzzle.height, 15);
  assert.equal(countSolutions(result.puzzle.clues, 15, 15, 2), 1);
  assert.equal(solveLogically(result.puzzle.clues, 15, 15, { allowContradictionProof: true, maxContradictionProbes: result.selection.maxContradictionProbes }).solved, true);
  assert.equal(result.analysis.solved, true);
  assert.equal(result.selection.candidatesEvaluated, 3);
  assert.ok(result.selection.cluePatternNovelty >= 0 && result.selection.cluePatternNovelty <= 1);
  assert.match(result.selection.cluePatternSignature, /^c2:/);
  assert.equal(result.selection.maxContradictionProbes, 12);
  assert.equal(result.selection.maxForcingPairProbes, 2);
  assert.equal(result.selection.maxLinePatternDepth, 0);
  assert.equal(result.selection.maxPairedLineChecks, 160);
  assert.ok(result.analysis.trace.length > 0);
  assert.deepEqual(
    analyzePuzzleDifficulty(result.puzzle.clues, 15, 15).techniqueCounts,
    result.analysis.techniqueCounts
  );
  assert.ok(result.selection.selectedRank >= 1 && result.selection.selectedRank <= 3);
  assert.ok(result.selection.targetPercentile > 0.6);

  const restored = generatePuzzle({
    level: result.puzzle.level,
    seed: result.puzzle.seed,
    difficulty: result.puzzle.difficulty,
    size: result.puzzle.width,
    exactAttempt: result.puzzle.attempts - 1,
    allowLegacyRestore: true,
    maxAttempts: 1500
  });
  assert.equal(restored.fingerprint, result.puzzle.fingerprint);
});


test('adaptive generation rejects invalid reasoning budgets instead of silently changing them', () => {
  assert.throws(() => generateAdaptivePuzzle({
    level: 1, seed: 'nonodream-invalid-budget-test', size: 5,
    maxContradictionProbes: -1
  }), /maxContradictionProbes/);
  assert.throws(() => generateAdaptivePuzzle({
    level: 1, seed: 'nonodream-invalid-pair-budget-test', size: 5,
    maxForcingPairProbes: 13
  }), /maxForcingPairProbes/);
  assert.throws(() => generateAdaptivePuzzle({
    level: 1, seed: 'nonodream-invalid-paired-budget-test', size: 5,
    maxPairedLineChecks: 50001
  }), /maxPairedLineChecks/);
  assert.throws(() => generateAdaptivePuzzle({
    level: 1, seed: 'nonodream-invalid-five-line-budget-test', size: 5,
    maxFiveLineChecks: 50001
  }), /maxFiveLineChecks/);
});



test('grouped-band reasoning requires repeated five-line readiness and its own posterior', () => {
  const noFiveLineEvidence = { 'five-line-consistency': { observations: 0, readiness: 0.99 } };
  const firstGroupedExposure = { 'five-line-consistency': { observations: 2, readiness: 0.94 } };
  const repeatedGrouped = {
    'five-line-consistency': { observations: 2, readiness: 0.96 },
    'grouped-band-consistency': { observations: 2, readiness: 0.95 }
  };
  const weakGrouped = {
    'five-line-consistency': { observations: 2, readiness: 0.96 },
    'grouped-band-consistency': { observations: 2, readiness: 0.84 }
  };
  assert.equal(getGenerationGroupedBandBudget(1, noFiveLineEvidence), 0);
  assert.equal(getGenerationGroupedBandBudget(0.994, firstGroupedExposure), 0);
  assert.equal(getGenerationGroupedBandBudget(0.995, firstGroupedExposure), 5000);
  assert.equal(getGenerationGroupedBandBudget(0.995, repeatedGrouped), 25000);
  assert.equal(getGenerationGroupedBandBudget(0.998, weakGrouped), 0);
  assert.equal(getGenerationGroupedBandBudget(0.999, weakGrouped), 1000);
  assert.equal(getGenerationGroupedBandBudget(0.3), 0);
});

test('advanced reasoning budgets require their own Bayesian skill exposure after the first sampling puzzle', () => {
  const untouched = {
    'single-cell-contradiction-proof': { observations: 0, readiness: 0.5 },
    'forcing-pair-proof': { observations: 0, readiness: 0.5 },
    'line-pattern-contradiction-proof': { observations: 0, readiness: 0.5 },
    'paired-line-consistency': { observations: 0, readiness: 0.5 }
  };
  assert.equal(getGenerationContradictionBudget(0.9, untouched), 3);
  assert.equal(getGenerationForcingPairBudget(0.9, untouched), 1);
  assert.equal(getGenerationLinePatternBudget(0.9, untouched), 2);
  assert.equal(getGenerationLinePatternDepth(0.9, untouched), 1);
  assert.equal(getGenerationPairedLineBudget(0.9, untouched), 160);
  assert.equal(getGenerationFiveLineBudget(0.99, untouched), 0);
  assert.equal(getGenerationFiveLineBudget(0.99, { 'four-line-consistency': { observations: 2, readiness: 0.87 } }), 0);
  assert.equal(getGenerationFiveLineBudget(0.96, { 'four-line-consistency': { observations: 2, readiness: 0.95 } }), 0);
  assert.equal(getGenerationFiveLineBudget(0.97, { 'four-line-consistency': { observations: 2, readiness: 0.90 } }), 6000);
  assert.equal(getGenerationFiveLineBudget(0.97, { 'four-line-consistency': { observations: 2, readiness: 0.90 }, 'five-line-consistency': { observations: 1, readiness: 0.99 } }), 6000);
  assert.equal(getGenerationFiveLineBudget(0.97, { 'four-line-consistency': { observations: 2, readiness: 0.90 }, 'five-line-consistency': { observations: 2, readiness: 0.95 } }), 25000);
  assert.equal(getGenerationFiveLineBudget(0.995, { 'four-line-consistency': { observations: 2, readiness: 0.95 }, 'five-line-consistency': { observations: 2, readiness: 0.80 } }), 1500);
  const struggling = {
    'single-cell-contradiction-proof': { observations: 8, readiness: 0.2 },
    'forcing-pair-proof': { observations: 8, readiness: 0.35 },
    'line-pattern-contradiction-proof': { observations: 6, readiness: 0.4 },
    'paired-line-consistency': { observations: 4, readiness: 0.38 }
  };
  assert.equal(getGenerationContradictionBudget(0.9, struggling), 3);
  assert.equal(getGenerationForcingPairBudget(0.9, struggling), 0);
  assert.equal(getGenerationLinePatternBudget(0.9, struggling), 0);
  assert.equal(getGenerationLinePatternDepth(0.9, struggling), 0);
  assert.equal(getGenerationPairedLineBudget(0.9, struggling), 0);
  const confident = {
    'single-cell-contradiction-proof': { observations: 8, readiness: 0.9 },
    'forcing-pair-proof': { observations: 8, readiness: 0.9 },
    'line-pattern-contradiction-proof': { observations: 6, readiness: 0.9 },
    'paired-line-consistency': { observations: 8, readiness: 0.9 }
  };
  assert.ok(getGenerationContradictionBudget(0.9, confident) > 3);
  assert.ok(getGenerationForcingPairBudget(0.9, confident) > 0);
  assert.ok(getGenerationLinePatternBudget(0.9, confident) > 0);
  assert.equal(getGenerationLinePatternDepth(0.9, confident), 2);
  assert.ok(getGenerationPairedLineBudget(0.9, confident) > 0);
});


test('adaptive generation validates every supported grid size from 5x5 through 15x15', { timeout: 30000 }, () => {
  for (let size = 5; size <= 15; size++) {
    const result = generateAdaptivePuzzle({
      level: size - 4,
      seed: `nonodream-full-range-${size}x${size}`,
      difficulty: 'easy',
      size,
      mastery: 0.3,
      candidateCount: 1,
      maxAttempts: 2000
    });
    assert.equal(result.puzzle.width, size, `${size}x${size} width`);
    assert.equal(result.puzzle.height, size, `${size}x${size} height`);
    assert.equal(countSolutions(result.puzzle.clues, size, size, 2), 1, `${size}x${size} uniqueness`);
    assert.equal(result.analysis.solved, true, `${size}x${size} deterministic human-logic validation`);
    assert.equal(result.selection.candidatesEvaluated, 1);
  }
});


test('human difficulty ratings adjust candidate choice without overriding the mastery prior', () => {
  const tooEasy = Array(3).fill({ rating: 'too-easy' });
  const tooHard = Array(3).fill({ rating: 'too-hard' });
  const beginnerBase = getTargetDifficultyPercentile(0.3);
  const beginnerAdjusted = getTargetDifficultyPercentile(0.3, tooEasy);
  const expertBase = getTargetDifficultyPercentile(0.85);
  const expertAdjusted = getTargetDifficultyPercentile(0.85, tooHard);
  assert.ok(beginnerAdjusted > beginnerBase);
  assert.ok(expertAdjusted < expertBase);
  assert.ok(beginnerAdjusted <= 0.95 && beginnerAdjusted >= 0.05);
  assert.ok(expertAdjusted <= 0.95 && expertAdjusted >= 0.05);
  assert.equal(getTargetDifficultyPercentile(0.3, [{ rating: 'about-right' }]), beginnerBase);
});

test('adaptive generation reports and applies optional human difficulty feedback', { timeout: 30000 }, () => {
  const feedback = Array(3).fill({ rating: 'too-easy' });
  const result = generateAdaptivePuzzle({
    level: 8,
    seed: 'nonodream-human-feedback-rank',
    difficulty: 'easy',
    size: 7,
    mastery: 0.3,
    difficultyFeedback: feedback,
    candidateCount: 3,
    maxAttempts: 2000
  });
  assert.ok(result.selection.feedbackAdjustment > 0);
  assert.ok(result.selection.targetPercentile > getTargetDifficultyPercentile(0.3));
  assert.equal(countSolutions(result.puzzle.clues, 7, 7, 2), 1);
});


test('clean active-time pace moves fast players to harder candidates sooner, but about-right feedback holds challenge', () => {
  const steady = getTargetDifficultyPercentile(0.35, [], 0);
  const fast = getTargetDifficultyPercentile(0.35, [], 0.9);
  const comfortable = getTargetDifficultyPercentile(0.35, [{ rating: 'about-right' }], 0.9);
  assert.ok(fast > steady);
  assert.equal(comfortable, steady);
});

test('candidate ranking uses the size-normalised engine percentile when calibration is available', () => {
  const candidates = [
    { seed: 'raw-score-low', puzzle: { id: 'raw-score-low' }, analysis: { score: 10, engineRelativeDifficultyPercentile: 0.82 } },
    { seed: 'engine-percentile-low', puzzle: { id: 'engine-percentile-low' }, analysis: { score: 40, engineRelativeDifficultyPercentile: 0.18 } },
    { seed: 'engine-percentile-mid', puzzle: { id: 'engine-percentile-mid' }, analysis: { score: 20, engineRelativeDifficultyPercentile: 0.51 } }
  ];
  const selected = chooseCandidateByPercentile(candidates, 0.5);
  assert.equal(selected.candidate.puzzle.id, 'engine-percentile-mid');
  assert.deepEqual(selected.ordered.map(item => item.seed), ['engine-percentile-low', 'engine-percentile-mid', 'raw-score-low']);
});


test('three-line reasoning is introduced only at high mastery and then follows its own readiness evidence', () => {
  assert.equal(getGenerationThreeLineBudget(0.85), 0);
  assert.equal(getGenerationThreeLineBudget(0.86), 1500);
  const unobserved = { 'three-line-consistency': { observations: 0, readiness: 0.5 } };
  assert.equal(getGenerationThreeLineBudget(0.95, unobserved), 1500);
  const experienced = { 'three-line-consistency': { observations: 4, readiness: 0.9 } };
  assert.equal(getGenerationThreeLineBudget(0.95, experienced), 10312);
  const notReady = { 'three-line-consistency': { observations: 4, readiness: 0.6 } };
  assert.equal(getGenerationThreeLineBudget(0.95, notReady), 0);
});


test('adaptive generation rejects an out-of-range three-line proof budget', () => {
  assert.throws(() => generateAdaptivePuzzle({
    level: 1, seed: 'nonodream-invalid-three-line-budget', size: 5,
    mastery: 0.9, candidateCount: 1, maxThreeLineChecks: 50001
  }), /maxThreeLineChecks must be an integer from 0 to 50000/);
});


test('four-line reasoning requires very high mastery and its own repeated readiness evidence', () => {
  assert.equal(getGenerationFourLineBudget(0.89), 0);
  assert.equal(getGenerationFourLineBudget(0.90), 50000);
  const firstExposure = { 'four-line-consistency': { observations: 1, readiness: 0.99 } };
  assert.equal(getGenerationFourLineBudget(0.90, firstExposure), 50000);
  const ready = { 'four-line-consistency': { observations: 3, readiness: 0.93 } };
  assert.equal(getGenerationFourLineBudget(0.99, ready), 25000);
  const notReady = { 'four-line-consistency': { observations: 3, readiness: 0.84 } };
  assert.equal(getGenerationFourLineBudget(0.95, notReady), 0);
  assert.equal(getGenerationFourLineBudget(0.99, notReady), 5000);
});

test('adaptive generation rejects an out-of-range four-line proof budget', () => {
  assert.throws(() => generateAdaptivePuzzle({
    level: 1, seed: 'nonodream-invalid-four-line-budget', size: 5,
    mastery: 0.99, candidateCount: 1, maxFourLineChecks: 50001
  }), /maxFourLineChecks must be an integer from 0 to 50000/);
});


test('adaptive generation validates an explicitly supplied grouped-band budget', () => {
  assert.throws(() => generateAdaptivePuzzle({
    level: 1, seed: 'group-budget-invalid', difficulty: 'easy', size: 5, mastery: 0.3,
    candidateCount: 1, maxGroupedLineChecks: 50001
  }), /maxGroupedLineChecks/);
});
