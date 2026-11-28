import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createRng, solveLogically } from '../web-port/puzzle-engine.js';
import { countSolutionsIndependentlyDetailed } from './independent-row-mask-oracle.js';

const corpusUrl = new URL('./corpus/reference-corpus-v1.3.0.json', import.meta.url);
const corpus = JSON.parse(await readFile(fileURLToPath(corpusUrl), 'utf8'));
const rng = createRng('nonodream-five-line-reference-row-sweep-v1');
const started = performance.now();
const summary = { uniqueReferencePuzzles: corpus.records.length, states: 0, stalledAfterFour: 0, rowFiveProofs: 0, uniqueFixtures: 0, ambiguousOrUnproven: 0 };
const statesPerPuzzle = Number(process.env.NONODREAM_REFERENCE_STATES || 400);

for (const record of corpus.records) {
  const solution = record.solution.map(row => [...row].map(cell => cell === '1'));
  const n = record.size;
  for (let sample = 0; sample < statesPerPuzzle; sample++) {
    const rate = [0, 0.02, 0.05, 0.08, 0.12, 0.18, 0.25, 0.35, 0.5, 0.7][sample % 10];
    const initialBoard = solution.map(row => row.map(value => rng() < rate ? Number(value) : -1));
    const baseline = solveLogically(record.clues, n, n, {
      initialBoard,
      maxThreeLineChecks: 50000,
      maxFourLineChecks: 50000,
      maxFiveLineChecks: 0
    });
    summary.states++;
    if (baseline.status !== 'stalled') continue;
    summary.stalledAfterFour++;
    const rowOnly = solveLogically(record.clues, n, n, {
      initialBoard: baseline.board,
      maxThreeLineChecks: 0,
      maxFourLineChecks: 0,
      maxFiveLineChecks: 50000,
      fiveLineAxisFilter: 'rows',
      includeTrace: true
    });
    const steps = rowOnly.trace?.filter(step => step.technique === 'five-line-consistency' && step.axis === 'rows-quintuples' && step.forcedCells > 0) || [];
    if (!steps.length || rowOnly.fiveLineRowPatternRemovals <= 0 || rowOnly.fiveLineColumnChecks !== 0) continue;
    summary.rowFiveProofs++;

    const exact = countSolutionsIndependentlyDetailed(record.clues, n, n, 2, 500000, null);
    if (exact.exhausted || exact.count !== 1) {
      summary.ambiguousOrUnproven++;
      continue;
    }
    const finalStep = steps[0];
    const oppositeProofs = [];
    let proven = true;
    for (const cell of finalStep.cells) {
      const assumed = baseline.board.map(row => row.slice());
      assumed[cell.row][cell.col] = 1 - cell.value;
      const proof = countSolutionsIndependentlyDetailed(record.clues, n, n, 1, 500000, assumed);
      oppositeProofs.push({ cell, count: proof.count, exhausted: proof.exhausted, nodes: proof.nodes, orientation: proof.orientation });
      if (proof.exhausted || proof.count !== 0) proven = false;
    }
    if (!proven) {
      summary.ambiguousOrUnproven++;
      continue;
    }
    summary.uniqueFixtures++;
    const report = {
      id: `five-line-row-reference-${record.id}-${sample}`,
      sourceReference: record.id,
      size: n,
      knownRate: rate,
      solutionRows: record.solution,
      clues: record.clues,
      initialBoard,
      fourLineBaseline: { status: baseline.status, checks: baseline.fourLineChecks, proofBudgetExhausted: baseline.proofBudgetExhausted, board: baseline.board },
      rowFiveLineProof: { status: rowOnly.status, rowChecks: rowOnly.fiveLineRowChecks, columnChecks: rowOnly.fiveLineColumnChecks, patternRemovals: rowOnly.fiveLineRowPatternRemovals, forcedCells: finalStep.cells, trace: finalStep, proofBudgetExhausted: rowOnly.proofBudgetExhausted },
      independentOracle: { count: exact.count, nodes: exact.nodes, orientation: exact.orientation, exhausted: exact.exhausted },
      oppositeProofs,
      researchSummary: { ...summary, elapsedMs: Math.round(performance.now() - started) },
      scope: 'A partial state derived from an independently unique reference puzzle. Five-line row-primary forced cells are independently checked by exact oracle opposite-value probes.'
    };
    console.log(JSON.stringify(report, null, 2));
    console.error(`SUMMARY ${JSON.stringify({ ...summary, elapsedMs: Math.round(performance.now() - started) })}`);
    process.exit(0);
  }
  console.error(`PUZZLE ${record.id} ${JSON.stringify(summary)}`);
}
console.error(`NO_FIXTURE ${JSON.stringify({ ...summary, elapsedMs: Math.round(performance.now() - started) })}`);
process.exitCode = 2;
