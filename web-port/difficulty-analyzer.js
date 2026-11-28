/**
 * Provisional puzzle analyser. Scores reflect the current deterministic
 * human-technique solver, not calibrated human difficulty. Grid size is kept
 * separate from logical work so adaptive selection can consider both.
 */
import { solveLogically } from './puzzle-engine.js';
import { getEngineRelativeDifficultyPercentile, DIFFICULTY_CALIBRATION_VERSION } from './difficulty-calibration.js';

export const DIFFICULTY_ANALYSER_VERSION = 'human-logic-trace-v14-actual-proof-depth-and-event-work';

export function analyzePuzzleDifficulty(clues, height, width, options = {}) {
  const solved = options?.solverResult ?? solveLogically(clues, height, width, {
    includeTrace: true,
    allowContradictionProof: true,
    maxContradictionProbes: 16,
    maxForcingPairProbes: 3,
    maxLinePatternProbes: 16,
    maxLinePatternDepth: 2,
    maxThreeLineChecks: 5000,
    maxFourLineChecks: 5000,
    maxFiveLineChecks: 0, // Advanced quintuple reasoning is enabled only by an evidence-gated Worker solver result.
    maxGroupedLineChecks: 0, // Whole-band joins are evidence-gated Worker-only reasoning.
    maxPairedLineChecks: 5000
  });
  const trace = Array.isArray(solved.trace) ? solved.trace : [];
  const techniqueCounts = trace.reduce((counts, step) => {
    counts[step.technique] = (counts[step.technique] || 0) + 1;
    return counts;
  }, {});
  const forcedCellCount = trace.reduce((sum, step) => sum + (Number.isFinite(step.forcedCells) ? step.forcedCells : 0), 0);
  const contradictionProofCount = techniqueCounts['single-cell-contradiction-proof'] || 0;
  const forcingPairProofCount = techniqueCounts['forcing-pair-proof'] || 0;
  const linePatternProofCount = techniqueCounts['line-pattern-contradiction-proof'] || 0;
  const nestedLinePatternProofCount = trace.reduce((sum, step) => {
    if (step.technique !== 'line-pattern-contradiction-proof') return sum;
    if (Number.isFinite(step.nestedProofCount)) return sum + step.nestedProofCount;
    return sum + ((step.proofDepth || 1) > 1 ? 1 : 0);
  }, 0);
  const threeLineConsistencyCount = techniqueCounts['three-line-consistency'] || 0;
  const fourLineConsistencyCount = techniqueCounts['four-line-consistency'] || 0;
  const fiveLineConsistencyCount = techniqueCounts['five-line-consistency'] || 0;
  const pairedLineConsistencyCount = techniqueCounts['paired-line-consistency'] || 0;
  const groupedBandConsistencyCount = techniqueCounts['grouped-band-consistency'] || 0;
  const proofBranches = [];
  for (const step of trace) {
    if (step.technique === 'single-cell-contradiction-proof' && step.proof) proofBranches.push(step.proof);
    if (step.technique === 'forcing-pair-proof') {
      for (const rejected of step.caseSummary?.rejected || []) if (rejected.proof) proofBranches.push(rejected.proof);
    }
    if (step.technique === 'line-pattern-contradiction-proof') {
      for (const rejected of step.rejected || []) if (rejected.proof) proofBranches.push(rejected.proof);
    }
  }
  const proofBranchStepCount = proofBranches.reduce((sum, proof) => sum + (proof.totalSteps || 0), 0);
  const rejectedPairCases = trace.reduce((sum, step) => sum +
    (step.technique === 'forcing-pair-proof' ? (step.rejectedCases || 0) : 0), 0);
  const rejectedLinePatterns = trace.reduce((sum, step) => sum +
    (step.technique === 'line-pattern-contradiction-proof' ? (step.rejectedPatterns || 0) : 0), 0);
  const proofBranchCount = contradictionProofCount + rejectedPairCases + rejectedLinePatterns;
  const proofTrailBranchCount = proofBranches.length;
  const maxProofBranchSteps = proofBranches.reduce((maximum, proof) => Math.max(maximum, proof.totalSteps || 0), 0);
  const passCounts = new Map();
  for (const step of trace) passCounts.set(step.pass, (passCounts.get(step.pass) || 0) + 1);
  const maxPassChain = passCounts.size ? Math.max(...passCounts.values()) : 0;
  const candidatePeak = Number.isFinite(solved.maxCandidateCount) ? solved.maxCandidateCount : 0;
  const candidateAverage = solved.candidateEvaluations > 0 ? solved.totalCandidateCount / solved.candidateEvaluations : 0;
  const logicalPressure = Math.log2(candidatePeak + 1) * 1.25 + Math.log2(candidateAverage + 1) * 0.65;
  const reasoningScore = Number((logicalPressure + solved.iterations * 1.15 + trace.length * 0.08 +
    maxPassChain * 0.12 + contradictionProofCount * 2.4 + forcingPairProofCount * 4.5 +
    linePatternProofCount * 6.5 + nestedLinePatternProofCount * 3.25 + threeLineConsistencyCount * 6.75 + fourLineConsistencyCount * 9.0 + fiveLineConsistencyCount * 11.5 + groupedBandConsistencyCount * 13.5 + pairedLineConsistencyCount * 7.25 + proofBranchStepCount * 0.035).toFixed(3));
  const sizeScore = Math.max(height, width);
  const compositeScore = Number((reasoningScore + sizeScore * 0.9).toFixed(3));
  const engineRelativeDifficultyPercentile = getEngineRelativeDifficultyPercentile(sizeScore, reasoningScore);

  let band = 'unrated';
  if (solved.solved) {
    if (reasoningScore < 5) band = 'gentle';
    else if (reasoningScore < 10) band = 'steady';
    else if (reasoningScore < 17) band = 'challenging';
    else band = 'advanced';
  }
  return Object.freeze({
    version: DIFFICULTY_ANALYSER_VERSION,
    solverScope: 'human-line-logic-with-single-cell-two-cell-nested-line-pattern-three-line-consistency-four-line-consistency-five-line-consistency-grouped-band-consistency-and-paired-line-consistency-proofs',
    calibrated: false,
    calibrationVersion: DIFFICULTY_CALIBRATION_VERSION,
    engineRelativeDifficultyPercentile,
    difficultyCalibrationSampleCount: 40,
    solved: solved.solved,
    status: solved.status,
    score: compositeScore,
    reasoningScore,
    sizeScore,
    band,
    grid: { width, height },
    iterations: solved.iterations,
    deductions: solved.deductions,
    reasoningSteps: trace.length,
    techniqueCounts,
    forcedCellCount,
    contradictionProofCount,
    forcingPairProofCount,
    linePatternProofCount,
    nestedLinePatternProofCount,
    threeLineConsistencyCount,
    fourLineConsistencyCount,
    fourLineChecks: solved.fourLineChecks || 0,
    fourLinePatternRemovals: solved.fourLinePatternRemovals || 0,
    fiveLineConsistencyCount,
    fiveLineChecks: solved.fiveLineChecks || 0,
    fiveLinePatternRemovals: solved.fiveLinePatternRemovals || 0,
    groupedBandConsistencyCount,
    groupedLineChecks: solved.groupedLineChecks || 0,
    groupedLinePatternRemovals: solved.groupedLinePatternRemovals || 0,
    groupedBandPairsCompleted: solved.groupedBandPairsCompleted || 0,
    groupedBandPairsSkippedForBudget: solved.groupedBandPairsSkippedForBudget || 0,
    threeLineChecks: solved.threeLineChecks || 0,
    threeLinePatternRemovals: solved.threeLinePatternRemovals || 0,
    pairedLineConsistencyCount,
    pairedLineChecks: solved.pairedLineChecks || 0,
    pairedLinePatternRemovals: solved.pairedLinePatternRemovals || 0,
    nestedLinePatternProbes: solved.nestedLinePatternProbes || 0,
    proofBranchCount,
    proofTrailBranchCount,
    proofBranchStepCount,
    maxProofBranchSteps,
    contradictionProbes: solved.contradictionProbes || 0,
    forcingPairProbes: solved.forcingPairProbes || 0,
    linePatternProbes: solved.linePatternProbes || 0,
    maxPassChain,
    candidatePeak,
    candidateAverage: Number(candidateAverage.toFixed(3)),
    trace
  });
}
