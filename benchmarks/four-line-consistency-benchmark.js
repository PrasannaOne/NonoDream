import { performance } from 'node:perf_hooks';
import { calculateClues, createRng, generatePuzzle, solveLogically } from '../web-port/puzzle-engine.js';
import { countSolutionsIndependentlyDetailed } from './independent-row-mask-oracle.js';

const started = performance.now();
const fixtureClues = {
  rows: [[1,1],[1,2,2],[2,2,1],[1,3,3],[1,1,1,1],[2,6],[1,1,1],[2,2,1,2],[8],[1,1,1,1,2],[3,1,1]],
  columns: [[6],[1,1,1,2],[1,1,3],[2,2,1],[4,4],[1,1,1,1],[2,6],[1,2,1],[1,1,1],[1,1,1,1,1],[4,1,2]]
};
const fixtureBoard = [
  [-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1],
  [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
  [-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1],
  [-1,1,-1,-1,1,-1,-1,0,-1,-1,-1],
  [-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1],
  [-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
  [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
  [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
  [-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1],
  [-1,0,-1,0,-1,-1,-1,-1,-1,1,-1],
  [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]
];
const fixture = solveLogically(fixtureClues, 11, 11, {
  initialBoard: fixtureBoard, maxThreeLineChecks: 50000,
  maxFourLineChecks: 50000, includeTrace: true
});
const proofStep = fixture.trace.find(step => step.technique === 'four-line-consistency' && step.forcedCells >= 2);
if (!proofStep || fixture.board[0][4] !== 0 || fixture.board[4][4] !== 1) {
  throw new Error('Four-line fixture did not reproduce the two expected forced cells.');
}
const rowOnlyFixture = solveLogically(fixtureClues, 11, 11, {
  initialBoard: fixtureBoard, maxThreeLineChecks: 50000,
  maxFourLineChecks: 50000, fourLineAxisFilter: 'rows', includeTrace: true
});
const columnOnlyFixture = solveLogically(fixtureClues, 11, 11, {
  initialBoard: fixtureBoard, maxThreeLineChecks: 50000,
  maxFourLineChecks: 50000, fourLineAxisFilter: 'columns', includeTrace: true
});
if (rowOnlyFixture.fourLinePatternRemovals !== 0 ||
    columnOnlyFixture.board[0][4] !== 0 || columnOnlyFixture.board[4][4] !== 1 ||
    columnOnlyFixture.fourLineRowChecks !== 0 || columnOnlyFixture.fourLineColumnChecks === 0) {
  throw new Error('Isolated row/column four-line path comparison did not reproduce.');
}
const budgetSweep = [1, 100, 1000, 12000, 25000, 49984, 50000].map(budget => {
  const result = solveLogically(fixtureClues, 11, 11, {
    initialBoard: fixtureBoard, maxThreeLineChecks: 50000,
    maxFourLineChecks: budget
  });
  if (result.fourLineChecks > budget || result.status === 'contradiction') {
    throw new Error(`Four-line budget invariant failed at ${budget}.`);
  }
  return {
    budget,
    checksUsed: result.fourLineChecks,
    patternRemovals: result.fourLinePatternRemovals,
    forcedCells: [[0, 4], [4, 4]].filter(([row, col]) => result.board[row][col] !== -1).length
  };
});
let exactOppositeChecks = 0;
for (const [row, col, value] of [[0,4,0],[4,4,1]]) {
  const opposite = fixtureBoard.map(line => line.slice());
  opposite[row][col] = 1 - value;
  const exact = countSolutionsIndependentlyDetailed(fixtureClues, 11, 11, 2, 5_000_000, opposite);
  if (exact.exhausted || exact.count !== 0) throw new Error(`Independent exact completion did not disprove the opposite value at ${row},${col}.`);
  exactOppositeChecks++;
}

const generatedDiagnostics = {};
const generatedPuzzle = generatePuzzle({
  level: 134,
  seed: 'nonodream-v114-fourline-activation-34',
  difficulty: 'hard',
  size: 15,
  maxAttempts: 1000,
  maxFourLineChecks: 50000,
  includeSolverTrace: true,
  diagnostics: generatedDiagnostics
});
const generatedBaseline = solveLogically(generatedPuzzle.clues, 15, 15, { maxFourLineChecks: 0 });
if (generatedBaseline.status !== 'stalled' || !generatedDiagnostics.solverResult?.solved ||
    generatedDiagnostics.solverResult.fourLinePatternRemovals !== 8) {
  throw new Error('Generated 15x15 four-line fixture did not reproduce.');
}
const generatedExact = countSolutionsIndependentlyDetailed(
  generatedPuzzle.clues, 15, 15, 2, 5_000_000, null, 'columns'
);
if (generatedExact.exhausted || generatedExact.count !== 1) {
  throw new Error('Independent exact-search oracle did not complete the generated four-line puzzle uniqueness check.');
}

const activationStarted = performance.now();
let activationGenerated = 0;
let activationFailures = 0;
let activationCount = 0;
let activationMaxChecks = 0;
let activationMaxGenerationMs = 0;
for (let index = 0; index < 60; index++) {
  const generationStarted = performance.now();
  try {
    const diagnostics = {};
    generatePuzzle({
      level: 100 + index,
      seed: `nonodream-v114-fourline-activation-${index}`,
      difficulty: 'hard',
      size: 15,
      maxAttempts: 1000,
      maxFourLineChecks: 50000,
      includeSolverTrace: true,
      diagnostics
    });
    activationGenerated++;
    const result = diagnostics.solverResult;
    const checks = result?.fourLineChecks || 0;
    activationMaxChecks = Math.max(activationMaxChecks, checks);
    if ((result?.fourLinePatternRemovals || 0) > 0) activationCount++;
  } catch {
    activationFailures++;
  }
  activationMaxGenerationMs = Math.max(activationMaxGenerationMs, performance.now() - generationStarted);
}
const activationElapsedMs = performance.now() - activationStarted;

const rng = createRng('nonodream-four-line-property-v1');
let randomizedCases = 0;
let committedCells = 0;
let fourLineActivations = 0;
let falseContradictions = 0;
let wrongDeductions = 0;
let totalChecks = 0;
for (let index = 0; index < 220; index++) {
  const size = 5 + (index % 11);
  const solution = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => rng() < 0.47)
  );
  const initialBoard = solution.map(row => row.map(value => rng() < 0.18 ? Number(value) : -1));
  const budget = [1, 1000, 12000, 50000][index % 4];
  const result = solveLogically(calculateClues(solution), size, size, {
    initialBoard, maxThreeLineChecks: 12000, maxFourLineChecks: budget
  });
  randomizedCases++;
  if (result.status === 'contradiction') falseContradictions++;
  if (result.fourLinePatternRemovals > 0) fourLineActivations++;
  totalChecks += result.fourLineChecks || 0;
  for (let row = 0; row < size; row++) for (let col = 0; col < size; col++) {
    if (result.board[row][col] === -1) continue;
    committedCells++;
    if (Boolean(result.board[row][col]) !== Boolean(solution[row][col])) wrongDeductions++;
  }
}
if (falseContradictions || wrongDeductions) {
  throw new Error(`Soundness failure: ${falseContradictions} false contradictions, ${wrongDeductions} wrong deductions.`);
}

console.log(JSON.stringify({
  benchmark: 'four-line-consistency-v2',
  handReviewedPartialStateFixture: {
    grid: '11x11',
    threeLineBaseline: 'stalled',
    forcedCells: proofStep.cells,
    removedPatterns: proofStep.removedPatterns,
    fourLineChecks: fixture.fourLineChecks,
    independentlyDisprovedOppositeValues: exactOppositeChecks,
    oracle: 'independent row-mask exact-search oracle with initial marks',
    propagationCycles: proofStep.propagationCycles,
    rowChecks: fixture.fourLineRowChecks,
    columnChecks: fixture.fourLineColumnChecks
  },
  isolatedAxisRegression: {
    rowOnlyPatternRemovals: rowOnlyFixture.fourLinePatternRemovals,
    columnOnlyPatternRemovals: columnOnlyFixture.fourLineColumnPatternRemovals,
    columnOnlyForcedCells: [[0, 4], [4, 4]].filter(([row, col]) => columnOnlyFixture.board[row][col] !== -1).length,
    columnOnlyPropagationCycles: columnOnlyFixture.trace.find(step => step.technique === 'four-line-consistency')?.propagationCycles || 0,
    rowOnlyChecks: rowOnlyFixture.fourLineRowChecks,
    columnOnlyChecks: columnOnlyFixture.fourLineColumnChecks
  },
  budgetSweep,
  generatedUniquePuzzleFixture: {
    grid: '15x15',
    productionBaselineWithoutFourLine: generatedBaseline.status,
    productionSolverWithFourLine: generatedDiagnostics.solverResult.status,
    fourLineChecks: generatedDiagnostics.solverResult.fourLineChecks,
    removedPatterns: generatedDiagnostics.solverResult.fourLinePatternRemovals,
    forcedCells: generatedDiagnostics.solverResult.trace.find(step => step.technique === 'four-line-consistency')?.cells || [],
    independentExactOracle: { count: generatedExact.count, nodes: generatedExact.nodes, exhausted: generatedExact.exhausted, orientation: generatedExact.orientation }
  },
  generated15x15ActivationSweep: {
    samples: 60,
    generated: activationGenerated,
    failures: activationFailures,
    fourLineActivations: activationCount,
    maximumObservedFourLineChecks: activationMaxChecks,
    maximumGenerationMs: Number(activationMaxGenerationMs.toFixed(2)),
    totalElapsedMs: Number(activationElapsedMs.toFixed(2)),
    note: 'Generated puzzles are production-validated for uniqueness by the game generator; only the named 15x15 fixture above received independent exact-oracle verification.'
  },
  randomizedSoundness: {
    cases: randomizedCases,
    gridSizes: '5x5-15x15',
    budgets: [1, 1000, 12000, 50000],
    falseContradictions,
    wrongDeductions,
    committedCells,
    fourLineActivations,
    totalFourLineChecks: totalChecks
  },
  elapsedMs: Number((performance.now() - started).toFixed(2)),
  scope: 'Targeted partial-board fixture plus bounded randomized known-solution checks; not a formal proof and not human-difficulty calibration.'
}, null, 2));
