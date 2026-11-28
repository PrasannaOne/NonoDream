/**
 * NonoDream's first candidate-ranking generation path.
 *
 * It generates a small deterministic batch at the Bayesian-selected grid
 * size, scores each candidate with the current human-logic trace, and chooses
 * a percentile appropriate to the player's estimated mastery. The score is
 * still provisional until calibrated with human playtests.
 */
import { generatePuzzle } from './puzzle-engine.js';
import { analyzePuzzleDifficulty } from './difficulty-analyzer.js';
import { createVisualSignature, getVisualNovelty } from './puzzle-diversity.js';
import { getCluePatternNovelty } from './clue-diversity.js';
import { getDifficultyFeedbackAdjustment } from './bayesian-player-model.js';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function getTargetDifficultyPercentile(mastery, difficultyFeedback = [], paceSignal = 0) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  // Novices receive a gentler candidate; experienced players receive a harder
  // candidate from the same generated batch. This is a ranking target, not a
  // claim that the provisional score is already human-calibrated.
  const progress = clamp((safeMastery - 0.25) / 0.55, 0, 1);
  const base = 0.1 + progress * 0.8;
  // A fast accurate player sees harder candidates sooner. No time signal means
  // zero adjustment; slow completions are never used as a negative penalty.
  const latestRating = difficultyFeedback.at(-1)?.rating;
  const tempoBoost = latestRating === 'about-right' ? 0
    : clamp(Number.isFinite(paceSignal) ? paceSignal : 0, 0, 1) * 0.2;
  return Number(clamp(base + tempoBoost + getDifficultyFeedbackAdjustment(difficultyFeedback), 0.05, 0.98).toFixed(3));
}

export function getGenerationContradictionBudget(mastery, skillProfile = null) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  const evidence = readTechniqueEvidence(skillProfile, 'single-cell-contradiction-proof');
  // A technique cannot have observed readiness before its first exposure.
  // Permit only a small introductory budget after general mastery develops.
  if (evidence && evidence.observations === 0) {
    return safeMastery < 0.42 ? 0 : Math.round(clamp((safeMastery - 0.42) / 0.58, 0, 1) * 4);
  }
  const skillSignal = evidence ? Math.min(safeMastery, evidence.readiness) : safeMastery;
  return Math.round(clamp(skillSignal, 0, 1) * 16);
}

/**
 * Expand the background candidate pool only when the profile has enough
 * evidence for advanced reasoning. This improves the odds that the selected
 * puzzle actually exercises a higher-order technique without making the
 * synchronous fallback more expensive.
 */
export function getAdaptiveCandidateCount(mastery, skillProfile = null) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  if (safeMastery >= 0.74) return 5;

  const advancedKeys = [
    'line-pattern-contradiction-proof',
    'three-line-consistency',
    'four-line-consistency',
    'five-line-consistency',
    'grouped-band-consistency',
    'paired-line-consistency'
  ];
  const hasRepeatedAdvancedExposure = advancedKeys.some(key => {
    const evidence = readTechniqueEvidence(skillProfile, key);
    return evidence && evidence.observations >= 2 && evidence.readiness >= 0.78;
  });
  if (hasRepeatedAdvancedExposure) return 5;

  const confidentTechniqueCount = Object.keys({
    'single-cell-contradiction-proof': true,
    'forcing-pair-proof': true,
    'line-pattern-contradiction-proof': true,
    'three-line-consistency': true,
    'four-line-consistency': true,
    'five-line-consistency': true,
    'grouped-band-consistency': true,
    'paired-line-consistency': true
  }).filter(key => {
    const evidence = readTechniqueEvidence(skillProfile, key);
    return evidence && evidence.observations >= 3 && evidence.readiness >= 0.82;
  }).length;
  return confidentTechniqueCount >= 2 ? 5 : 3;
}

function readTechniqueEvidence(skillProfile, technique) {
  const skill = skillProfile && typeof skillProfile === 'object' ? skillProfile[technique] : null;
  if (!skill || typeof skill !== 'object') return null;
  return {
    observations: Number.isSafeInteger(skill.observations) ? skill.observations : 0,
    readiness: Number.isFinite(skill.readiness) ? clamp(skill.readiness, 0, 1) : 0.5
  };
}

export function getGenerationForcingPairBudget(mastery, skillProfile = null) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  const evidence = readTechniqueEvidence(skillProfile, 'forcing-pair-proof');
  // Give a highly capable player a first bounded exposure. Subsequent puzzles
  // depend on that technique's own posterior, not just the global score.
  if (evidence && evidence.observations === 0) return safeMastery >= 0.58 ? 1 : 0;
  const skillSignal = evidence ? evidence.readiness : safeMastery;
  return Math.round(clamp((Math.min(safeMastery, skillSignal) - 0.38) / 0.62, 0, 1) * 3);
}

export function getGenerationLinePatternBudget(mastery, skillProfile = null) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  const evidence = readTechniqueEvidence(skillProfile, 'line-pattern-contradiction-proof');
  if (evidence && evidence.observations === 0) return safeMastery >= 0.74 ? 2 : 0;
  const skillSignal = evidence ? evidence.readiness : safeMastery;
  return Math.round(clamp((Math.min(safeMastery, skillSignal) - 0.52) / 0.48, 0, 1) * 12);
}


export function getGenerationLinePatternDepth(mastery, skillProfile = null) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  const evidence = readTechniqueEvidence(skillProfile, 'line-pattern-contradiction-proof');
  if (!evidence || evidence.observations === 0) return safeMastery >= 0.88 ? 1 : 0;
  const signal = Math.min(safeMastery, evidence.readiness);
  if (evidence.observations >= 5 && signal >= 0.88) return 2;
  if (evidence.observations >= 2 && signal >= 0.70) return 1;
  return 0;
}

export function getGenerationThreeLineBudget(mastery, skillProfile = null) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  const evidence = readTechniqueEvidence(skillProfile, 'three-line-consistency');
  if (!evidence || evidence.observations === 0) return safeMastery >= 0.86 ? 1500 : 0;
  const signal = Math.min(safeMastery, evidence.readiness);
  return Math.round(clamp((signal - 0.68) / 0.32, 0, 1) * 15000);
}

export function getGenerationFourLineBudget(mastery, skillProfile = null) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  const evidence = readTechniqueEvidence(skillProfile, 'four-line-consistency');
  // Four-line tuples are expensive. Give a first exposure only to a very
  // experienced profile; subsequent exposure requires its own observed
  // readiness rather than borrowing confidence from lower-level techniques.
  if (safeMastery < 0.90) return 0;
  // Keep the sampling window open until two completed-puzzle exposures exist;
  // otherwise a single low-readiness observation could permanently close the
  // gate before the posterior has enough evidence to mean anything.
  if (!evidence || evidence.observations < 2) return 50000;
  if (evidence.readiness < 0.86) return safeMastery >= 0.96 ? 5000 : 0;
  return Math.round(clamp((Math.min(safeMastery, evidence.readiness) - 0.86) / 0.14, 0, 1) * 50000);
}

export function getGenerationFiveLineBudget(mastery, skillProfile = null) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  const fourLine = readTechniqueEvidence(skillProfile, 'four-line-consistency');
  // Five-line tuple reasoning is the highest-cost technique. It is never
  // enabled from global mastery alone: the player must first have repeated
  // exposure to, and a strong readiness estimate for, four-line reasoning.
  if (safeMastery < 0.97 || !fourLine || fourLine.observations < 2 || fourLine.readiness < 0.88) return 0;
  const fiveLine = readTechniqueEvidence(skillProfile, 'five-line-consistency');
  // Keep a small first-exposure window open for two observations so one weak
  // sample cannot permanently close the technique gate.
  if (!fiveLine || fiveLine.observations < 2) return 6000;
  if (fiveLine.readiness < 0.90) return safeMastery >= 0.995 ? 1500 : 0;
  const signal = Math.min(safeMastery, fiveLine.readiness);
  return Math.round(clamp((signal - 0.90) / 0.10, 0, 1) * 50000);
}


/**
 * Grouped-band joins are the most expensive whole-band proof currently
 * available. They require repeated five-line readiness plus their own
 * observations before the full Worker budget is opened.
 */
export function getGenerationGroupedBandBudget(mastery, skillProfile = null) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  const fiveLine = readTechniqueEvidence(skillProfile, 'five-line-consistency');
  if (safeMastery < 0.995 || !fiveLine || fiveLine.observations < 2 || fiveLine.readiness < 0.92) return 0;

  const grouped = readTechniqueEvidence(skillProfile, 'grouped-band-consistency');
  // A very small first exposure lets the technique posterior collect evidence.
  if (!grouped || grouped.observations < 2) return 5000;
  if (grouped.readiness < 0.90) return safeMastery >= 0.999 ? 1000 : 0;
  return Math.round(clamp((Math.min(safeMastery, grouped.readiness) - 0.90) / 0.10, 0, 1) * 50000);
}

export function getGenerationPairedLineBudget(mastery, skillProfile = null) {
  const safeMastery = Number.isFinite(mastery) ? clamp(mastery, 0, 1) : 0.3;
  const evidence = readTechniqueEvidence(skillProfile, 'paired-line-consistency');
  // A first, small introduction is reserved for an already capable player.
  // Further work depends on this technique's own Bayesian readiness.
  if (!evidence || evidence.observations === 0) return safeMastery >= 0.78 ? 160 : 0;
  const signal = evidence ? Math.min(safeMastery, evidence.readiness) : safeMastery;
  return Math.round(clamp((signal - 0.56) / 0.44, 0, 1) * 5000);
}

export function chooseCandidateByPercentile(candidates, percentile) {
  if (!Array.isArray(candidates) || candidates.length === 0) return null;
  const valid = candidates.filter(candidate =>
    candidate && Number.isFinite(candidate.analysis?.score) && candidate.puzzle
  );
  if (!valid.length) return null;
  const ordered = [...valid].sort((a, b) =>
    (Number.isFinite(a.analysis.engineRelativeDifficultyPercentile) ? a.analysis.engineRelativeDifficultyPercentile : a.analysis.score) -
      (Number.isFinite(b.analysis.engineRelativeDifficultyPercentile) ? b.analysis.engineRelativeDifficultyPercentile : b.analysis.score) ||
    (b.novelty?.novelty ?? 0) - (a.novelty?.novelty ?? 0) ||
    (b.clueNovelty?.novelty ?? 0) - (a.clueNovelty?.novelty ?? 0) ||
    String(a.seed).localeCompare(String(b.seed))
  );
  const target = Number.isFinite(percentile) ? clamp(percentile, 0, 1) : 0.5;
  const selectedIndex = Math.round(target * (ordered.length - 1));
  return {
    candidate: ordered[selectedIndex],
    selectedIndex,
    ordered
  };
}

export function generateAdaptivePuzzle({
  level = 1,
  seed,
  difficulty = 'easy',
  journeySeed = null,
  size,
  mastery = 0.3,
  paceSignal = 0,
  skillProfile = null,
  difficultyFeedback = [],
  candidateCount = 3,
  maxAttempts = 500,
  maxContradictionProbes = null,
  maxForcingPairProbes = null,
  maxLinePatternProbes = null,
  maxLinePatternDepth = null,
  maxPairedLineChecks = null,
  maxThreeLineChecks = null,
  maxFourLineChecks = null,
  maxFiveLineChecks = null,
  maxGroupedLineChecks = null,
  avoidFingerprints = [],
  avoidVisualPatterns = [],
  avoidCluePatterns = []
} = {}) {
  if (!Number.isSafeInteger(candidateCount) || candidateCount < 1 || candidateCount > 5) {
    throw new RangeError('Adaptive candidateCount must be between 1 and 5.');
  }
  if (!Array.isArray(difficultyFeedback) || difficultyFeedback.some(item => !item || !['too-easy', 'about-right', 'too-hard'].includes(item.rating))) {
    throw new TypeError('difficultyFeedback must contain valid challenge ratings.');
  }
  if (!Array.isArray(avoidFingerprints) || avoidFingerprints.some(value => typeof value !== 'string')) {
    throw new TypeError('avoidFingerprints must be an array of strings.');
  }
  if (!Array.isArray(avoidVisualPatterns) || avoidVisualPatterns.some(value => typeof value !== 'string')) {
    throw new TypeError('avoidVisualPatterns must be an array of strings.');
  }
  if (!Array.isArray(avoidCluePatterns) || avoidCluePatterns.some(value => typeof value !== 'string')) {
    throw new TypeError('avoidCluePatterns must be an array of strings.');
  }

  if (maxContradictionProbes !== null &&
      (!Number.isSafeInteger(maxContradictionProbes) || maxContradictionProbes < 0 || maxContradictionProbes > 64)) {
    throw new RangeError('maxContradictionProbes must be an integer from 0 to 64.');
  }
  if (maxForcingPairProbes !== null &&
      (!Number.isSafeInteger(maxForcingPairProbes) || maxForcingPairProbes < 0 || maxForcingPairProbes > 12)) {
    throw new RangeError('maxForcingPairProbes must be an integer from 0 to 12.');
  }
  if (maxLinePatternProbes !== null &&
      (!Number.isSafeInteger(maxLinePatternProbes) || maxLinePatternProbes < 0 || maxLinePatternProbes > 48)) {
    throw new RangeError('maxLinePatternProbes must be an integer from 0 to 48.');
  }
  if (maxLinePatternDepth !== null &&
      (!Number.isSafeInteger(maxLinePatternDepth) || maxLinePatternDepth < 0 || maxLinePatternDepth > 2)) {
    throw new RangeError('maxLinePatternDepth must be an integer from 0 to 2.');
  }
  if (maxPairedLineChecks !== null &&
      (!Number.isSafeInteger(maxPairedLineChecks) || maxPairedLineChecks < 0 || maxPairedLineChecks > 50000)) {
    throw new RangeError('maxPairedLineChecks must be an integer from 0 to 50000.');
  }
  if (maxThreeLineChecks !== null &&
      (!Number.isSafeInteger(maxThreeLineChecks) || maxThreeLineChecks < 0 || maxThreeLineChecks > 50000)) {
    throw new RangeError('maxThreeLineChecks must be an integer from 0 to 50000.');
  }
  const reasoningBudget = maxContradictionProbes ?? getGenerationContradictionBudget(mastery, skillProfile);
  const forcingPairBudget = maxForcingPairProbes ?? getGenerationForcingPairBudget(mastery, skillProfile);
  const linePatternBudget = maxLinePatternProbes ?? getGenerationLinePatternBudget(mastery, skillProfile);
  const linePatternDepth = maxLinePatternDepth ?? getGenerationLinePatternDepth(mastery, skillProfile);
  const pairedLineBudget = maxPairedLineChecks ?? getGenerationPairedLineBudget(mastery, skillProfile);
  const threeLineBudget = maxThreeLineChecks ?? getGenerationThreeLineBudget(mastery, skillProfile);
  if (maxFourLineChecks !== null && (!Number.isSafeInteger(maxFourLineChecks) || maxFourLineChecks < 0 || maxFourLineChecks > 50000)) {
    throw new RangeError('maxFourLineChecks must be an integer from 0 to 50000.');
  }
  const fourLineBudget = maxFourLineChecks ?? getGenerationFourLineBudget(mastery, skillProfile);
  if (maxFiveLineChecks !== null && (!Number.isSafeInteger(maxFiveLineChecks) || maxFiveLineChecks < 0 || maxFiveLineChecks > 50000)) {
    throw new RangeError('maxFiveLineChecks must be an integer from 0 to 50000.');
  }
  const fiveLineBudget = maxFiveLineChecks ?? getGenerationFiveLineBudget(mastery, skillProfile);
  if (maxGroupedLineChecks !== null && (!Number.isSafeInteger(maxGroupedLineChecks) || maxGroupedLineChecks < 0 || maxGroupedLineChecks > 50000)) {
    throw new RangeError('maxGroupedLineChecks must be an integer from 0 to 50000.');
  }
  const groupedBandBudget = maxGroupedLineChecks ?? getGenerationGroupedBandBudget(mastery, skillProfile);
  const candidates = [];
  const failures = [];
  const seenFingerprints = new Set(avoidFingerprints);
  const seenVisualPatterns = new Set(avoidVisualPatterns);
  const seenCluePatterns = [...avoidCluePatterns];

  for (let index = 0; index < candidateCount; index++) {
    const candidateSeed = index === 0 ? seed : `${seed}:candidate:${index}`;
    try {
      const generationDiagnostics = {};
      const puzzle = generatePuzzle({
        level,
        seed: candidateSeed,
        difficulty,
        journeySeed,
        size,
        maxAttempts,
        maxContradictionProbes: reasoningBudget,
        maxForcingPairProbes: forcingPairBudget,
        maxLinePatternProbes: linePatternBudget,
        maxLinePatternDepth: linePatternDepth,
        maxPairedLineChecks: pairedLineBudget,
        maxThreeLineChecks: threeLineBudget,
        maxFourLineChecks: fourLineBudget,
        maxFiveLineChecks: fiveLineBudget,
        maxGroupedLineChecks: groupedBandBudget,
        includeSolverTrace: true,
        diagnostics: generationDiagnostics,
        avoidFingerprints: [...seenFingerprints],
        avoidVisualPatterns: [...seenVisualPatterns]
      });
      seenFingerprints.add(puzzle.fingerprint);
      const visualSignature = puzzle.visualSignature || createVisualSignature(puzzle.solution);
      const novelty = getVisualNovelty(puzzle.solution, [...seenVisualPatterns]);
      seenVisualPatterns.add(visualSignature);
      const clueNovelty = getCluePatternNovelty(puzzle.clues, puzzle.height, puzzle.width, seenCluePatterns);
      const cluePatternSignature = clueNovelty.signature;
      seenCluePatterns.push(cluePatternSignature);
      const analysis = analyzePuzzleDifficulty(puzzle.clues, puzzle.height, puzzle.width, {
        solverResult: generationDiagnostics.solverResult
      });
      candidates.push({ puzzle, analysis, seed: candidateSeed, novelty, clueNovelty, cluePatternSignature });
    } catch (error) {
      failures.push({ seed: candidateSeed, message: String(error?.message || error) });
    }
  }

  const targetPercentile = getTargetDifficultyPercentile(mastery, difficultyFeedback, paceSignal);
  const feedbackAdjustment = getDifficultyFeedbackAdjustment(difficultyFeedback);
  const selection = chooseCandidateByPercentile(candidates, targetPercentile);
  if (!selection) {
    const detail = failures[0]?.message || 'No candidate passed validation.';
    throw new Error(`NonoDream could not create an adaptive candidate batch at ${size}x${size}. ${detail}`);
  }

  const selected = selection.candidate;
  const scores = selection.ordered.map(item => item.analysis.score);
  // Keep per-candidate five-line work visible in Worker diagnostics. Reporting
  // only the selected candidate hides expensive proof work performed while
  // evaluating the rest of an adaptive batch.
  const fiveLineCandidateWork = candidates.map(candidate => Object.freeze({
    seed: candidate.seed,
    checks: candidate.analysis.fiveLineChecks || 0,
    patternRemovals: candidate.analysis.fiveLinePatternRemovals || 0,
    score: candidate.analysis.score,
    reasoningScore: candidate.analysis.reasoningScore,
    engineRelativeDifficultyPercentile: candidate.analysis.engineRelativeDifficultyPercentile ?? null,
    selected: candidate.seed === selected.seed
  }));
  const fiveLineBatchChecks = fiveLineCandidateWork.reduce((sum, item) => sum + item.checks, 0);
  const fiveLineCandidatesWithWork = fiveLineCandidateWork.filter(item => item.checks > 0 || item.patternRemovals > 0).length;
  const maxFiveLineCandidateChecks = Math.max(0, ...fiveLineCandidateWork.map(item => item.checks));
  const groupedBandCandidateWork = candidates.map(candidate => Object.freeze({
    seed: candidate.seed,
    checks: candidate.analysis.groupedLineChecks || 0,
    patternRemovals: candidate.analysis.groupedLinePatternRemovals || 0,
    completedBandPairs: candidate.analysis.groupedBandPairsCompleted || 0,
    skippedBandPairsForBudget: candidate.analysis.groupedBandPairsSkippedForBudget || 0,
    selected: candidate.seed === selected.seed
  }));
  const groupedBandBatchChecks = groupedBandCandidateWork.reduce((sum, item) => sum + item.checks, 0);
  return Object.freeze({
    puzzle: selected.puzzle,
    analysis: selected.analysis,
    selection: Object.freeze({
      candidateCountRequested: candidateCount,
      candidatesEvaluated: candidates.length,
      candidateFailures: failures.length,
      targetPercentile,
      paceSignal: clamp(Number.isFinite(paceSignal) ? paceSignal : 0, 0, 1),
      feedbackAdjustment,
      selectedRank: selection.selectedIndex + 1,
      selectedScore: selected.analysis.score,
      lowestScore: scores[0],
      highestScore: scores[scores.length - 1],
      scoreSpread: Number((scores[scores.length - 1] - scores[0]).toFixed(3)),
      maxContradictionProbes: reasoningBudget,
      maxForcingPairProbes: forcingPairBudget,
      maxLinePatternProbes: linePatternBudget,
      maxLinePatternDepth: linePatternDepth,
      maxPairedLineChecks: pairedLineBudget,
      maxThreeLineChecks: threeLineBudget,
      maxFourLineChecks: fourLineBudget,
      maxFiveLineChecks: fiveLineBudget,
      maxGroupedLineChecks: groupedBandBudget,
      groupedLineChecks: selected.analysis.groupedLineChecks || 0,
      groupedLinePatternRemovals: selected.analysis.groupedLinePatternRemovals || 0,
      groupedBandPairsCompleted: selected.analysis.groupedBandPairsCompleted || 0,
      groupedBandPairsSkippedForBudget: selected.analysis.groupedBandPairsSkippedForBudget || 0,
      groupedBandCandidateWork: Object.freeze(groupedBandCandidateWork),
      groupedBandBatchChecks,
      groupedBandBatchBudget: groupedBandBudget * candidates.length,
      fiveLineChecks: selected.analysis.fiveLineChecks || 0,
      fiveLinePatternRemovals: selected.analysis.fiveLinePatternRemovals || 0,
      fiveLineCandidateWork: Object.freeze(fiveLineCandidateWork),
      fiveLineCandidatesWithWork,
      fiveLineBatchChecks,
      maxFiveLineCandidateChecks,
      fiveLineBatchBudget: fiveLineBudget * candidates.length,
      fourLinePatternRemovals: selected.analysis.fourLinePatternRemovals || 0,
      threeLineChecks: selected.analysis.threeLineChecks || 0,
      threeLinePatternRemovals: selected.analysis.threeLinePatternRemovals || 0,
      pairedLineChecks: selected.analysis.pairedLineChecks || 0,
      pairedLinePatternRemovals: selected.analysis.pairedLinePatternRemovals || 0,
      nestedLinePatternProbes: selected.analysis.nestedLinePatternProbes || 0,
      visualNovelty: selected.novelty?.novelty ?? 1,
      minimumVisualDistance: selected.novelty?.minimumDistance ?? null,
      visualHistoryComparisons: selected.novelty?.comparisons ?? 0,
      cluePatternNovelty: selected.clueNovelty?.novelty ?? 1,
      cluePatternComparisons: selected.clueNovelty?.comparisons ?? 0,
      cluePatternSignature: selected.cluePatternSignature ?? null,
      selectedEngineDifficultyPercentile: selected.analysis.engineRelativeDifficultyPercentile ?? null,
      rankingBasis: 'provisional-size-normalised-engine-percentile-with-solution-and-clue-novelty-tiebreaks'
    })
  });
}
