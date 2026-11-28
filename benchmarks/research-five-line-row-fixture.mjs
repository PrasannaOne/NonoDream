import { calculateClues, createRng, solveLogically } from '../web-port/puzzle-engine.js';
import { countSolutionsIndependentlyDetailed } from './independent-row-mask-oracle.js';

const rng = createRng('nonodream-five-line-row-fixture-v1');
const started = performance.now();
const summary = { samples: 0, stalledAfterFour: 0, rowFiveActivated: 0, ambiguousRejected: 0, uniqueConfirmed: 0 };
const sizes = [8, 9, 10, 11];
const densities = [0.25, 0.30, 0.35, 0.42, 0.48, 0.54, 0.60, 0.66, 0.72, 0.78];
const knownRates = [0.00, 0.03, 0.06, 0.10, 0.15, 0.22, 0.30, 0.40];
const maxSamples = Number(process.env.NONODREAM_RESEARCH_SAMPLES || 60000);
const reportProgressEvery = 10000;

for (let index = 0; index < maxSamples; index++) {
  const size = sizes[index % sizes.length];
  const density = densities[Math.floor(index / sizes.length) % densities.length];
  const knownRate = knownRates[Math.floor(index / (sizes.length * densities.length)) % knownRates.length];
  const solution = Array.from({ length: size }, () => Array.from({ length: size }, () => rng() < density));
  const clues = calculateClues(solution);
  const initialBoard = solution.map(row => row.map(value => rng() < knownRate ? Number(value) : -1));
  const four = solveLogically(clues, size, size, {
    initialBoard,
    maxThreeLineChecks: 50000,
    maxFourLineChecks: 50000,
    maxFiveLineChecks: 0
  });
  summary.samples++;
  if (summary.samples % reportProgressEvery === 0) console.error(`PROGRESS ${summary.samples}/${maxSamples} ${JSON.stringify(summary)}`);
  if (four.status !== 'stalled') continue;
  summary.stalledAfterFour++;

  const rowFive = solveLogically(clues, size, size, {
    initialBoard: four.board,
    maxThreeLineChecks: 0,
    maxFourLineChecks: 0,
    maxFiveLineChecks: 50000,
    fiveLineAxisFilter: 'rows',
    includeTrace: true
  });
  if (rowFive.fiveLineRowPatternRemovals <= 0 || rowFive.fiveLineColumnChecks !== 0) continue;
  const fiveStep = rowFive.trace?.find(step => step.technique === 'five-line-consistency' && step.axis === 'rows-quintuples' && step.forcedCells > 0);
  if (!fiveStep) continue;
  summary.rowFiveActivated++;

  const exact = countSolutionsIndependentlyDetailed(clues, size, size, 2, 500000, null);
  if (exact.exhausted || exact.count !== 1) {
    summary.ambiguousRejected++;
    continue;
  }
  const oppositeProofs = [];
  let allOppositesProven = true;
  for (const cell of fiveStep.cells) {
    const assumed = four.board.map(row => row.slice());
    assumed[cell.row][cell.col] = 1 - cell.value;
    const proof = countSolutionsIndependentlyDetailed(clues, size, size, 1, 500000, assumed);
    oppositeProofs.push({ cell, count: proof.count, exhausted: proof.exhausted, nodes: proof.nodes, orientation: proof.orientation });
    if (proof.exhausted || proof.count !== 0) allOppositesProven = false;
  }
  if (!allOppositesProven) {
    summary.ambiguousRejected++;
    continue;
  }
  summary.uniqueConfirmed++;
  const report = {
    id: `five-line-row-${size}x${size}-${index}`,
    index,
    size,
    density,
    knownRate,
    solutionRows: solution.map(row => row.map(Boolean).map(value => value ? '1' : '0').join('')),
    clues,
    initialBoard,
    fourLineBaseline: {
      status: four.status,
      solved: four.solved,
      checks: four.fourLineChecks,
      removals: four.fourLinePatternRemovals,
      proofBudgetExhausted: four.proofBudgetExhausted,
      board: four.board
    },
    rowFiveLineProof: {
      status: rowFive.status,
      rowChecks: rowFive.fiveLineRowChecks,
      columnChecks: rowFive.fiveLineColumnChecks,
      rowPatternRemovals: rowFive.fiveLineRowPatternRemovals,
      forcedCells: fiveStep.cells,
      trace: fiveStep,
      proofBudgetExhausted: rowFive.proofBudgetExhausted
    },
    independentOracle: { count: exact.count, nodes: exact.nodes, orientation: exact.orientation, exhausted: exact.exhausted },
    oppositeProofs,
    researchSummary: { ...summary, elapsedMs: Math.round(performance.now() - started) },
    scope: 'Deterministic fixture discovery. Independent exact oracle validates uniqueness and each opposite cell assumption; this is a targeted proof, not broad human-difficulty evidence.'
  };
  console.log(JSON.stringify(report, null, 2));
  console.error(`SUMMARY ${JSON.stringify({ ...summary, elapsedMs: Math.round(performance.now() - started) })}`);
  process.exit(0);
}
console.error(`NO_FIXTURE ${JSON.stringify({ ...summary, elapsedMs: Math.round(performance.now() - started) })}`);
process.exitCode = 2;
