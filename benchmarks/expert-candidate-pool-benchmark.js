import { performance } from 'node:perf_hooks';
import { generateAdaptivePuzzle, getAdaptiveCandidateCount } from '../web-port/adaptive-generator.js';
import { countSolutionsIndependentlyDetailed } from './independent-row-mask-oracle.js';

const SMOKE_RUN = process.argv.includes('--smoke');
const SAMPLE_COUNT = SMOKE_RUN ? 4 : Number.isSafeInteger(Number(process.env.SAMPLES))
  ? Math.max(4, Math.min(20, Number(process.env.SAMPLES))) : 8;
const GRID_SIZE = 15;
const MASTERY = 0.96;
const NODE_BUDGET = 5_000_000;
const ORACLE_SAMPLE_LIMIT = SMOKE_RUN ? SAMPLE_COUNT : Number.isSafeInteger(Number(process.env.ORACLE_SAMPLE_LIMIT))
  ? Math.max(0, Math.min(SAMPLE_COUNT, Number(process.env.ORACLE_SAMPLE_LIMIT))) : Math.min(SAMPLE_COUNT, 8);
const SKILL_PROFILE = Object.freeze({
  'single-cell-contradiction-proof': { readiness: 0.94, observations: 24 },
  'forcing-pair-proof': { readiness: 0.93, observations: 22 },
  'line-pattern-contradiction-proof': { readiness: 0.94, observations: 20 },
  'three-line-consistency': { readiness: 0.90, observations: 6 },
  'four-line-consistency': { readiness: 0.5, observations: 0 },
  'paired-line-consistency': { readiness: 0.93, observations: 18 }
});
const ADVANCED = new Set([
  'single-cell-contradiction-proof',
  'forcing-pair-proof',
  'line-pattern-contradiction-proof',
  'three-line-consistency',
  'four-line-consistency',
  'paired-line-consistency'
]);

function summarize(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    mean: values.reduce((sum, value) => sum + value, 0) / values.length,
    median: sorted[Math.floor((sorted.length - 1) / 2)],
    p90: sorted[Math.max(0, Math.ceil(sorted.length * 0.9) - 1)],
    max: sorted.at(-1)
  };
}
function round(value, digits = 2) { return Number(value.toFixed(digits)); }
function hasAdvancedTechnique(analysis) {
  return Object.keys(analysis.techniqueCounts || {}).some(key => ADVANCED.has(key));
}

const pools = [3, 5];
const rowsByPool = new Map(pools.map(pool => [pool, []]));
const statsByPool = new Map();
const oracleByFingerprint = new Map();
const oracleIncomplete = new Set();
const generatedFingerprints = new Set();
const startedAll = performance.now();

if (getAdaptiveCandidateCount(MASTERY, SKILL_PROFILE) !== 5) {
  throw new Error('The expert profile must select the expanded five-candidate background pool.');
}

for (let sample = 0; sample < SAMPLE_COUNT; sample++) {
  const seed = `nonodream-v112-paired-pool-${String(sample).padStart(2, '0')}`;
  for (const candidateCount of pools) {
    const start = performance.now();
    const result = generateAdaptivePuzzle({
      level: sample + 1,
      seed,
      size: GRID_SIZE,
      mastery: MASTERY,
      skillProfile: SKILL_PROFILE,
      candidateCount,
      maxFourLineChecks: 0, // Isolate candidate-pool behavior from the separate four-line reasoning benchmark.
      maxAttempts: 500
    });
    const elapsedMs = performance.now() - start;
    const { puzzle, analysis, selection } = result;
    if (!puzzle || puzzle.width !== GRID_SIZE || puzzle.height !== GRID_SIZE ||
        analysis?.solved !== true || selection?.candidatesEvaluated !== candidateCount) {
      throw new Error(`Invalid ${candidateCount}-candidate result for sample ${sample}.`);
    }

    const fingerprint = puzzle.fingerprint;
    generatedFingerprints.add(fingerprint);
    if (!oracleByFingerprint.has(fingerprint) && !oracleIncomplete.has(fingerprint) && sample < ORACLE_SAMPLE_LIMIT) {
      const exact = countSolutionsIndependentlyDetailed(puzzle.clues, GRID_SIZE, GRID_SIZE, 2, NODE_BUDGET);
      if (exact.count > 1) {
        throw new Error(`Independent oracle found multiple solutions for ${fingerprint}: ${JSON.stringify(exact)}.`);
      }
      if (exact.complete && exact.count === 1) oracleByFingerprint.set(fingerprint, exact.nodes);
      else oracleIncomplete.add(fingerprint);
    }

    rowsByPool.get(candidateCount).push({
      seed,
      fingerprint,
      elapsedMs,
      score: analysis.score,
      advanced: hasAdvancedTechnique(analysis),
      techniques: analysis.techniqueCounts || {},
      selectedRank: selection.selectedRank,
      attempts: puzzle.attempts,
      oracleNodes: oracleByFingerprint.get(fingerprint) ?? null,
      oracleIncomplete: oracleIncomplete.has(fingerprint)
    });
  }
}

console.log('# NonoDream 15×15 expert candidate-pool comparison');
console.log(`Runtime: ${process.version}; ${process.platform}/${process.arch}; ${SAMPLE_COUNT} paired deterministic seeds${SMOKE_RUN ? ' (integrated smoke)' : ''}.`);
console.log(`Same expert skill profile and seeds compared at candidate pools of 3 and 5. Independent exact row-mask checks run on the first ${ORACLE_SAMPLE_LIMIT} seed(s), with a ${NODE_BUDGET.toLocaleString()}-node cap per unique puzzle; other selected puzzles retain the production generator's uniqueness check only.`);
console.log(`Adaptive candidate-count policy for this expert profile: ${getAdaptiveCandidateCount(MASTERY, SKILL_PROFILE)}.`);
console.log('Advanced means the selected production solver trace contains at least one contradiction, forcing-pair, line-pattern, three-line, four-line, five-line or paired-line technique. This is not a human-difficulty label.\n');
console.log('| Measure | 3 candidates | 5 candidates |');
console.log('|---|---:|---:|');
for (const pool of pools) {
  const rows = rowsByPool.get(pool);
  const timings = summarize(rows.map(row => row.elapsedMs));
  const advancedCount = rows.filter(row => row.advanced).length;
  const meanScore = rows.reduce((sum, row) => sum + row.score, 0) / rows.length;
  const meanAttempts = rows.reduce((sum, row) => sum + row.attempts, 0) / rows.length;
  const checkedRows = rows.filter(row => row.oracleNodes !== null);
  const meanOracleNodes = checkedRows.length ? checkedRows.reduce((sum, row) => sum + row.oracleNodes, 0) / checkedRows.length : null;
  const stats = {
    rows: rows.length,
    advanced: advancedCount,
    rate: advancedCount / rows.length,
    meanScore,
    meanAttempts,
    meanOracleNodes,
    exactCheckedRows: checkedRows.length,
    timings
  };
  statsByPool.set(pool, stats);
}
for (const [label, getter] of [
  ['Successful selected puzzles', stats => `${stats.rows}/${SAMPLE_COUNT}`],
  ['Advanced-technique puzzles', stats => `${stats.advanced}/${SAMPLE_COUNT} (${round(stats.rate * 100, 1)}%)`],
  ['Mean engine score', stats => round(stats.meanScore, 3)],
  ['Mean generation time', stats => `${round(stats.timings.mean)} ms`],
  ['Median generation time', stats => `${round(stats.timings.median)} ms`],
  ['P90 generation time', stats => `${round(stats.timings.p90)} ms`],
  ['Maximum generation time', stats => `${round(stats.timings.max)} ms`],
  ['Mean attempts to first valid puzzle', stats => round(stats.meanAttempts, 2)],
  ['Independent oracle confirmed', stats => `${stats.exactCheckedRows} checked results`],
  ['Mean DFS nodes (confirmed cases)', stats => stats.meanOracleNodes === null ? 'n/a' : round(stats.meanOracleNodes, 0)]
]) {
  console.log(`| ${label} | ${getter(statsByPool.get(3))} | ${getter(statsByPool.get(5))} |`);
}

const techniqueTotals = new Map();
for (const pool of pools) {
  const totals = {};
  for (const row of rowsByPool.get(pool)) {
    for (const [technique, count] of Object.entries(row.techniques)) totals[technique] = (totals[technique] || 0) + count;
  }
  techniqueTotals.set(pool, totals);
}
console.log('\n## Aggregate technique trace steps');
console.log('| Technique | 3 candidates | 5 candidates |');
console.log('|---|---:|---:|');
for (const technique of [...new Set([...Object.keys(techniqueTotals.get(3)), ...Object.keys(techniqueTotals.get(5))])].sort()) {
  console.log(`| ${technique} | ${techniqueTotals.get(3)[technique] || 0} | ${techniqueTotals.get(5)[technique] || 0} |`);
}
console.log(`\nUnique selected puzzle fingerprints: ${generatedFingerprints.size}; independent unique confirmations: ${oracleByFingerprint.size}; oracle-incomplete cases: ${oracleIncomplete.size}; oracle-not-run fingerprints: ${Math.max(0, generatedFingerprints.size - oracleByFingerprint.size - oracleIncomplete.size)}; total benchmark wall time: ${round(performance.now() - startedAll)} ms.`);
console.log('Scope: deterministic engine-profile comparison only. It does not establish perceived difficulty, solve time or novice/expert recognition in real people.');
