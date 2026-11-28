/** Shared deterministic adaptive-candidate path used by the puzzle worker. */
import { generateAdaptivePuzzle } from './adaptive-generator.js';

export function generatePreloadedPuzzle(plan) {
  if (!plan || typeof plan.key !== 'string' || !Number.isSafeInteger(plan.level) ||
      !['easy', 'normal', 'hard'].includes(plan.difficulty) ||
      !Number.isInteger(plan.size) || plan.size < 5 || plan.size > 15 ||
      typeof plan.seed !== 'string' || typeof plan.journeySeed !== 'string' ||
      !Number.isFinite(plan.mastery) || plan.mastery < 0 || plan.mastery > 1 ||
      (plan.paceSignal !== undefined && (!Number.isFinite(plan.paceSignal) || plan.paceSignal < 0 || plan.paceSignal > 1)) ||
      (plan.skillProfile !== null && plan.skillProfile !== undefined && (typeof plan.skillProfile !== 'object' || Array.isArray(plan.skillProfile))) ||
      !Number.isSafeInteger(plan.candidateCount) || plan.candidateCount < 1 || plan.candidateCount > 5 ||
      !Array.isArray(plan.avoidFingerprints) || !Array.isArray(plan.avoidVisualPatterns) || !Array.isArray(plan.avoidCluePatterns) ||
      !Array.isArray(plan.difficultyFeedback)) {
    throw new TypeError('Invalid next-level adaptive preload plan.');
  }
  const options = {
    level: plan.level,
    seed: plan.seed,
    difficulty: plan.difficulty,
    size: plan.size,
    journeySeed: plan.journeySeed,
    mastery: plan.mastery,
    paceSignal: Number.isFinite(plan.paceSignal) ? plan.paceSignal : 0,
    skillProfile: plan.skillProfile || null,
    difficultyFeedback: plan.difficultyFeedback,
    candidateCount: plan.candidateCount,
    avoidFingerprints: plan.avoidFingerprints,
    avoidVisualPatterns: plan.avoidVisualPatterns,
    avoidCluePatterns: plan.avoidCluePatterns
  };
  try {
    const result = generateAdaptivePuzzle({ ...options, maxAttempts: 500 });
    return {
      planKey: plan.key,
      level: plan.level,
      seed: result.puzzle.seed,
      puzzle: result.puzzle,
      analysis: result.analysis,
      selection: result.selection
    };
  } catch (firstError) {
    const retrySeed = `${plan.seed}:retry1`;
    try {
      const result = generateAdaptivePuzzle({ ...options, seed: retrySeed, maxAttempts: 1000 });
      return {
        planKey: plan.key,
        level: plan.level,
        seed: result.puzzle.seed,
        puzzle: result.puzzle,
        analysis: result.analysis,
        selection: result.selection
      };
    } catch (retryError) {
      throw new Error(`Background adaptive generation failed for level ${plan.level}: ${retryError.message}`, { cause: firstError });
    }
  }
}
