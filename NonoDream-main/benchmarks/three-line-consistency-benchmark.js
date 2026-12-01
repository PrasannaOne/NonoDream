import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';

const started = performance.now();
const rng = createRng('nonodream-three-line-soundness-v1');
const budgets = [1, 250, 2000, 12000, 50000];
let deductions = 0;
let casesUsingTechnique = 0;
let totalChecks = 0;
let totalRemoved = 0;
let maxChecks = 0;
let solved = 0;

for (let caseIndex = 0; caseIndex < 220; caseIndex++) {
  const size = 5 + (caseIndex % 11);
  const solution = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => rng() < 0.47)
  );
  const initialBoard = solution.map(row => row.map(value =>
    rng() < 0.22 ? Number(value) : -1
  ));
  const budget = budgets[caseIndex % budgets.length];
  const result = solveLogically(calculateClues(solution), size, size, {
    initialBoard, maxThreeLineChecks: budget
  });
  if (result.status === 'contradiction') throw new Error(`False contradiction at case ${caseIndex} (${size}x${size}).`);
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (result.board[row][col] === -1) continue;
      if (Boolean(result.board[row][col]) !== Boolean(solution[row][col])) {
        throw new Error(`Wrong deduction at case ${caseIndex}, cell ${row},${col}.`);
      }
      if (initialBoard[row][col] === -1) deductions++;
    }
  }
  if (result.status === 'solved') solved++;
  if (result.threeLinePatternRemovals > 0) casesUsingTechnique++;
  totalChecks += result.threeLineChecks;
  totalRemoved += result.threeLinePatternRemovals;
  maxChecks = Math.max(maxChecks, result.threeLineChecks);
}

const fixtureClues = {
  rows: [[1], [1, 1], [2], [1], [1, 1]],
  columns: [[0], [1, 1], [1], [1, 1], [1, 2]]
};
const fixtureBoard = [
  [-1, -1, 0, -1, -1], [-1, -1, -1, -1, -1], [-1, -1, -1, -1, -1],
  [-1, 0, 0, 0, -1], [-1, -1, 0, -1, -1]
];
const fixture = solveLogically(fixtureClues, 5, 5, {
  initialBoard: fixtureBoard, includeTrace: true, maxThreeLineChecks: 50000
});
const fixtureStep = fixture.trace.find(step => step.technique === 'three-line-consistency' && step.forcedCells > 0);
if (!fixture.solved || !fixtureStep) throw new Error('Hand-reviewed three-line fixture did not reproduce.');

console.log(JSON.stringify({
  benchmark: 'three-line-consistency-soundness-v1',
  cases: 220,
  gridSizes: '5x5-15x15',
  budgets: [1, 250, 2000, 12000, 50000],
  falseContradictions: 0,
  wrongDeductions: 0,
  deductions,
  casesUsingThreeLineConsistency: casesUsingTechnique,
  totalThreeLineChecks: totalChecks,
  totalRemovedPatterns: totalRemoved,
  maxChecksInCase: maxChecks,
  solvedCases: solved,
  handReviewedFixture: {
    solved: fixture.solved,
    forcedByTechnique: fixtureStep.forcedCells,
    removedPatterns: fixtureStep.removedPatterns,
    checks: fixture.threeLineChecks
  },
  elapsedMs: Number((performance.now() - started).toFixed(2)),
  scope: 'Known-solution randomized partial boards and one targeted fixture; sampled soundness evidence, not a formal proof or human-difficulty calibration.'
}, null, 2));
