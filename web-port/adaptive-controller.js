/** NonoDream adaptive progression: slow-and-steady by default, fast-lane when evidence supports it. */
import { getAdaptiveMastery, getPlayerMastery, normalizePlayerModel } from './bayesian-player-model.js';

export const MIN_ADAPTIVE_GRID_SIZE = 5;
export const MAX_ADAPTIVE_GRID_SIZE = 15;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Build an interpretable progression signal from recent completed puzzles.
 * Active time is a one-sided accelerator: a fast, accurate solve can speed up
 * advancement, while a slow solve never subtracts skill or progression credit.
 * Time is normalised by board area and is ignored when missing/invalid.
 */
export function getProgressionProfile(model) {
  const state = normalizePlayerModel(model);
  const recent = state.recentOutcomes.slice(-4);
  const metrics = recent.map(item => {
    const size = clamp(Number.isInteger(item.gridSize) ? item.gridSize : 5, 5, 15);
    const area = size * size;
    const secondsPerCell = Number.isSafeInteger(item.elapsedMs) && item.elapsedMs > 0
      ? item.elapsedMs / 1000 / area : null;
    // 4 sec/cell and slower receive no speed boost. 1 sec/cell reaches the cap.
    const paceSignal = secondsPerCell === null ? null : clamp((4 - secondsPerCell) / 3, 0, 1);
    const evidence = Number.isFinite(item.evidence) ? clamp(item.evidence, 0, 1) : 0;
    const fillAccuracy = Number.isFinite(item.fillAccuracy) ? clamp(item.fillAccuracy, 0, 1) : null;
    const crossAccuracy = Number.isFinite(item.crossAccuracy) ? clamp(item.crossAccuracy, 0, 1) : null;
    const fillActions = Number.isFinite(item.fillActions) ? Math.max(0, item.fillActions) : 0;
    const crossActions = Number.isFinite(item.crossActions) ? Math.max(0, item.crossActions) : 0;
    const accuracyParts = [
      fillAccuracy === null ? null : { value: fillAccuracy, weight: fillActions || 1 },
      crossAccuracy === null ? null : { value: crossAccuracy, weight: crossActions || 1 }
    ].filter(Boolean);
    const accuracyWeight = accuracyParts.reduce((sum, part) => sum + part.weight, 0);
    const observedAccuracy = accuracyParts.length
      ? accuracyParts.reduce((sum, part) => sum + part.value * part.weight, 0) / accuracyWeight : null;
    return { evidence, paceSignal, secondsPerCell, observedAccuracy, gridSize: size };
  });
  const latest = metrics.at(-1) || null;
  let cleanStreak = 0;
  for (let i = metrics.length - 1; i >= 0; i--) {
    if (metrics[i].evidence < 0.84 || (metrics[i].observedAccuracy !== null && metrics[i].observedAccuracy < 0.9)) break;
    cleanStreak++;
  }
  const timed = metrics.filter(item => item.paceSignal !== null);
  const rawPaceSignal = timed.length
    ? timed.reduce((sum, item, index) => sum + item.paceSignal * (index + 1), 0) /
      timed.reduce((sum, item, index) => sum + index + 1, 0)
    : 0;
  const paceConfidence = timed.length / Math.max(1, metrics.length);
  const recentQuality = metrics.length
    ? metrics.reduce((sum, item, index) => sum + item.evidence * (index + 1), 0) /
      metrics.reduce((sum, item, index) => sum + index + 1, 0)
    : null;
  const accuracyReady = latest?.observedAccuracy !== null && latest?.observedAccuracy !== undefined && latest.observedAccuracy >= 0.9;
  // Speed is useful only when both general completion evidence and directly
  // measured fill/cross accuracy are strong. Otherwise it must not accelerate
  // either grid size or the logical candidate percentile.
  const paceSignal = accuracyReady
    ? rawPaceSignal * clamp(recentQuality ?? 0, 0, 1)
    : 0;

  let suggestedGridStep = 0;
  if (latest && latest.evidence >= 0.72) {
    // Multi-size acceleration needs direct, recent fill/cross accuracy evidence
    // as well as clean completion evidence and foreground pace. Older saves
    // without accuracy counters remain eligible for steady one-size progress.
    if (latest.evidence >= 0.88 && accuracyReady && paceSignal >= 0.8) suggestedGridStep = cleanStreak >= 2 ? 4 : 3;
    else if (latest.evidence >= 0.84 && accuracyReady && paceSignal >= 0.45) suggestedGridStep = 2;
    else suggestedGridStep = 1;
  }
  return Object.freeze({
    paceSignal: Number(paceSignal.toFixed(4)),
    rawPaceSignal: Number(rawPaceSignal.toFixed(4)),
    paceConfidence: Number(paceConfidence.toFixed(3)),
    recentQuality: recentQuality === null ? null : Number(recentQuality.toFixed(4)),
    cleanStreak,
    accuracyReady,
    latestObservedAccuracy: latest?.observedAccuracy ?? null,
    suggestedGridStep,
    latestEvidence: latest?.evidence ?? null,
    latestSecondsPerCell: latest?.secondsPerCell ?? null,
    timedPuzzles: timed.length,
    sampleSize: metrics.length
  });
}

function countConsecutiveGridCompletions(state, gridSize) {
  let count = 0;
  for (let index = state.recentOutcomes.length - 1; index >= 0; index--) {
    if (state.recentOutcomes[index].gridSize !== gridSize) break;
    count++;
  }
  return count;
}

function getComfortableGridSize(state) {
  const latest = state.recentDifficultyFeedback.at(-1);
  if (!latest || latest.rating !== 'about-right') return null;
  // An explicit "about right" becomes a remembered soft grid preference.
  // It stays until the player changes their rating, so a 10x10 specialist is
  // not silently pushed into larger boards simply for completing cleanly.
  return latest.gridSize;
}

/**
 * Select the next grid independently from logical difficulty. Clean players
 * can fast-track by up to four sizes; deliberate players advance one at a time.
 * A latest explicit "about right" rating remembers a soft grid-size preference;
 * complexity can still rise at that size instead of forcing a 15x15 chase.
 */
export function selectAdaptiveGridSize(model, options = {}) {
  const state = normalizePlayerModel(model);
  const previousSize = Number.isInteger(options.previousSize)
    ? clamp(options.previousSize, MIN_ADAPTIVE_GRID_SIZE, MAX_ADAPTIVE_GRID_SIZE)
    : state.lastGridSize;
  const mastery = getAdaptiveMastery(state);
  const globalMastery = getPlayerMastery(state);
  const progression = getProgressionProfile(state);
  // A neutral 7×7 first board gives the model a useful observation without
  // forcing experienced players through a long beginner ladder.
  if (state.recentOutcomes.length === 0 && state.lastGridSize === 7 && previousSize === 7) {
    return Object.freeze({ gridSize: 7, targetGridSize: 7, masteryTargetGridSize: 7, mastery, globalMastery, recentEvidence: null, recovery: false, feedbackNudge: 0, comfortableGridSize: null, consecutiveGridCompletions: 0, suggestedGridStep: 0, paceSignal: 0, paceConfidence: 0, cleanStreak: 0, accuracyReady: false, latestObservedAccuracy: null, reason: 'natural-cold-start-probe' });
  }
  const masteryProgress = clamp((mastery - 0.3) / 0.45, 0, 1);
  const masteryTarget = MIN_ADAPTIVE_GRID_SIZE + Math.round(masteryProgress * (MAX_ADAPTIVE_GRID_SIZE - MIN_ADAPTIVE_GRID_SIZE));
  const recent = state.recentOutcomes.slice(-4);
  const recentEvidence = recent.length
    ? recent.reduce((sum, item) => sum + item.evidence, 0) / recent.length : null;
  let recovery = false;
  if (recent.length >= 2 && recentEvidence < 0.42) recovery = true;

  const feedbackNudge = state.pendingGridFeedbackNudge;
  const comfortableGridSize = getComfortableGridSize(state);
  const consecutiveGridCompletions = countConsecutiveGridCompletions(state, previousSize);
  let nextSize;
  let reason;
  if (feedbackNudge !== 0) {
    nextSize = clamp(previousSize + feedbackNudge, MIN_ADAPTIVE_GRID_SIZE, MAX_ADAPTIVE_GRID_SIZE);
    reason = 'direct-human-difficulty-feedback';
  } else if (comfortableGridSize === previousSize) {
    nextSize = previousSize;
    reason = 'comfortable-grid-size-preference';
  } else if (recovery && consecutiveGridCompletions >= 3) {
    // A player who keeps completing boards must not be trapped forever just
    // because they use hints or make mistakes. After three completed boards
    // at this size, graduate by one size while mastery keeps the logic gentle.
    nextSize = Math.min(MAX_ADAPTIVE_GRID_SIZE, previousSize + 1);
    reason = 'slow-graduation-after-three-completions-at-current-size';
  } else if (recovery) {
    // Do not take grid progress away for a difficult session. Keep the board
    // size stable and let the mastery-based candidate percentile ease the
    // logical challenge. A grid-size decrease requires repeated explicit
    // human feedback, not merely slow, hinted or error-prone play.
    nextSize = previousSize;
    reason = 'hold-grid-and-ease-logical-challenge-after-difficult-completions';
  } else {
    const step = progression.suggestedGridStep;
    const masteryStep = masteryTarget > previousSize ? 1 : 0;
    const desiredStep = Math.max(step, masteryStep);
    nextSize = clamp(previousSize + desiredStep, MIN_ADAPTIVE_GRID_SIZE, MAX_ADAPTIVE_GRID_SIZE);
    reason = step >= 3 ? 'fast-lane-strong-accurate-fast-completions'
      : step === 2 ? 'accelerated-clean-completions'
      : step === 1 ? 'steady-evidence-led-progression'
      : 'hold-until-more-evidence';
  }
  return Object.freeze({
    gridSize: nextSize,
    targetGridSize: nextSize,
    masteryTargetGridSize: masteryTarget,
    mastery,
    globalMastery,
    recentEvidence,
    recovery,
    feedbackNudge,
    comfortableGridSize,
    consecutiveGridCompletions,
    suggestedGridStep: progression.suggestedGridStep,
    paceSignal: progression.paceSignal,
    paceConfidence: progression.paceConfidence,
    cleanStreak: progression.cleanStreak,
    accuracyReady: progression.accuracyReady,
    latestObservedAccuracy: progression.latestObservedAccuracy,
    reason
  });
}

/** Pick the measured candidate closest to a provisional target score. */
export function choosePuzzleCandidate(candidates, targetScore) {
  if (!Array.isArray(candidates) || candidates.length === 0) return null;
  const target = Number.isFinite(targetScore) ? targetScore : null;
  return candidates.reduce((best, candidate) => {
    const score = candidate?.analysis?.score;
    if (!Number.isFinite(score)) return best ?? candidate;
    if (!best || !Number.isFinite(best.analysis?.score)) return candidate;
    if (target === null) return score < best.analysis.score ? candidate : best;
    return Math.abs(score - target) < Math.abs(best.analysis.score - target) ? candidate : best;
  }, null);
}
