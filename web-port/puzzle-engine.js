import { createVisualSignature, isVisualNearDuplicate } from './puzzle-diversity.js';
import { partitionLineGroups } from './line-group-scheduler.js';

/*
 * NonoDream Nonogram puzzle engine - independently implemented.
 * No original game code, assets, level data, or branding is used.
 * Grid format: solution[row][column] is boolean.
 */

export const DIFFICULTY_GRID_SIZES = Object.freeze({
  easy: Object.freeze([5, 6, 7]),
  normal: Object.freeze([7, 8, 9]),
  hard: Object.freeze([10, 11, 12])
});
export const DIFFICULTIES = Object.freeze(['easy', 'normal', 'hard']);

/** Human-usable deterministic techniques currently implemented by the solver. */
export const HUMAN_TECHNIQUE_CATALOGUE = Object.freeze({
  'single-line-pattern': Object.freeze({
    name: 'Single-line pattern',
    description: 'Only one valid arrangement remains for a row or column, so every cell in that line is determined.',
    level: 1
  }),
  'line-overlap': Object.freeze({
    name: 'Line overlap',
    description: 'Cells shared by every remaining valid arrangement are certain, even when the whole line is not determined.',
    level: 1
  }),
  'single-cell-contradiction-proof': Object.freeze({
    name: 'Single-cell contradiction proof',
    description: 'Temporarily test one cell state. If ordinary line deductions make that assumption impossible, the opposite state is logically forced.',
    level: 2
  }),
  'forcing-pair-proof': Object.freeze({
    name: 'Two-cell forcing proof',
    description: 'Test all four possible states of two related unknown cells. If every surviving case agrees on a cell, that value is logically forced.',
    level: 3
  }),
  'line-pattern-contradiction-proof': Object.freeze({
    name: 'Line-pattern contradiction proof',
    description: 'Test complete legal arrangements for one row or column. Reject only arrangements that force a contradiction through deterministic line reasoning, then use the remaining arrangements to prove shared cells.',
    level: 4
  }),
  'three-line-consistency': Object.freeze({
    name: 'Three-line consistency',
    description: 'Test three candidate rows or columns together. Retain a combination only when every perpendicular clue has a candidate supporting all three crossing cell states.',
    level: 5
  }),
  'four-line-consistency': Object.freeze({
    name: 'Four-line consistency',
    description: 'Test four candidate rows or columns together. Retain a combination only when every perpendicular clue has a candidate supporting all four crossing cell states.',
    level: 6
  }),
  'five-line-consistency': Object.freeze({
    name: 'Five-line consistency',
    description: 'Test five candidate rows or columns together. Retain a combination only when every perpendicular clue has a candidate supporting all five crossing cell states.',
    level: 7
  }),
  'grouped-band-consistency': Object.freeze({
    name: 'Grouped-band consistency',
    description: 'Join two complete bands of rows or columns and test their combined assignments against every crossing clue, allowing deductions to travel across band boundaries.',
    level: 8
  }),
  'paired-line-consistency': Object.freeze({
    name: 'Paired-line consistency',
    description: 'Compare candidate arrangements for two rows or columns together. Eliminate a line arrangement only when no arrangement of its paired line can be supported by every crossing clue.',
    level: 4
  })
});
export const EASY_GRID_SIZES = DIFFICULTY_GRID_SIZES.easy; // Backwards-compatible export.
export const LEGACY_EASY_GRID_SIZES = Object.freeze([5, 6, 7, 8, 9, 10]);
export const EASY_LEVEL_BATCH_SIZE = 10;

function cyrb128(text) {
  let h1 = 1779033703, h2 = 3144134277, h3 = 1013904242, h4 = 2773480762;
  for (let i = 0; i < text.length; i++) {
    const k = text.charCodeAt(i);
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
  }
  h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
  h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
  h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
  h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
  return [(h1 ^ h2 ^ h3 ^ h4) >>> 0, (h2 ^ h1) >>> 0, (h3 ^ h1) >>> 0, (h4 ^ h1) >>> 0];
}

function sfc32(a, b, c, d) {
  return () => {
    a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
    let t = (a + b) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0;
    t = (t + d) | 0;
    c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
}

function isValidSeed(seed) {
  return Number.isSafeInteger(seed) ||
    (typeof seed === 'string' && seed.length >= 8 && seed.length <= 180 && /^[a-zA-Z0-9:_-]+$/.test(seed));
}

export function createRng(seed = Date.now()) {
  // New player journeys use namespaced 128-bit random IDs. String seeds feed a
  // four-word PRNG so the whole player seed, not merely a 32-bit slice, matters.
  if (typeof seed === 'string') {
    if (!isValidSeed(seed)) throw new TypeError('String seed must be 8-180 safe characters.');
    return sfc32(...cyrb128(seed));
  }
  if (!Number.isSafeInteger(seed)) throw new TypeError('Seed must be a safe integer or a valid string.');
  // Preserve the established numeric PRNG stream for existing v1-v54 saves.
  let state = (Number(seed) >>> 0) || 0x6d2b79f5;
  return () => {
    state += 0x6D2B79F5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function calculateLineClues(line) {
  const clues = [];
  let run = 0;
  for (const filled of line) {
    if (filled) run++;
    else if (run) { clues.push(run); run = 0; }
  }
  if (run) clues.push(run);
  return clues.length ? clues : [0];
}

export function calculateClues(solution) {
  const rows = solution.map(calculateLineClues);
  const width = solution[0]?.length ?? 0;
  const columns = Array.from({ length: width }, (_, c) =>
    calculateLineClues(solution.map(row => row[c]))
  );
  return { rows, columns };
}

export function validateSolution(solution) {
  if (!Array.isArray(solution) || solution.length < 1 || solution.length > 15) return false;
  const width = solution[0]?.length;
  if (!Number.isInteger(width) || width < 1 || width > 15) return false;
  return solution.every(row => Array.isArray(row) && row.length === width && row.every(v => typeof v === 'boolean'));
}

const LINE_MASK_CACHE = new Map();
const LINE_MASK_CACHE_LIMIT = 4096;

function lineMasks(length, clues) {
  const cacheKey = `${length}:${clues.join(',')}`;
  const cached = LINE_MASK_CACHE.get(cacheKey);
  if (cached) {
    // Refresh insertion order to keep frequently reused clue shapes hot.
    LINE_MASK_CACHE.delete(cacheKey);
    LINE_MASK_CACHE.set(cacheKey, cached);
    return cached;
  }

  let out;
  if (clues.length === 1 && clues[0] === 0) {
    out = [0];
  } else {
    const runs = clues;
    const suffixCells = Array(runs.length + 1).fill(0);
    for (let i = runs.length - 1; i >= 0; i--) suffixCells[i] = suffixCells[i + 1] + runs[i];
    out = [];
    function place(index, earliest, mask) {
      if (index === runs.length) { out.push(mask); return; }
      const remainingRuns = runs.length - index;
      const minimumTail = suffixCells[index] + remainingRuns - 1;
      const latestStart = length - minimumTail;
      for (let start = earliest; start <= latestStart; start++) {
        const runMask = ((1 << runs[index]) - 1) << start;
        place(index + 1, start + runs[index] + 1, mask | runMask);
      }
    }
    place(0, 0, 0);
  }

  if (LINE_MASK_CACHE.size >= LINE_MASK_CACHE_LIMIT) {
    const oldestKey = LINE_MASK_CACHE.keys().next().value;
    LINE_MASK_CACHE.delete(oldestKey);
  }
  LINE_MASK_CACHE.set(cacheKey, out);
  return out;
}

// Counts up to `limit`. Line placements are generated directly from run clues,
// and column-prefix possibilities are indexed once. This avoids scanning every
// 2^width row mask and allocating temporary arrays at every recursion node.
/**
 * Deterministic, deduction-only Nonogram solver.
 * Cell state: -1 unknown, 0 empty, 1 filled. It never commits to a speculative
 * branch. Optional single-cell contradiction proofs reject only impossible
 * cell states. Bounded two-cell forcing checks all four pair combinations and
 * commits only values shared by every case that avoids contradiction.
 */
export function solveLogically(clues, height, width, options = {}) {
  const includeTrace = options?.includeTrace === true;
  const includeProofTrails = includeTrace && options?.includeProofTrails === true;
  const allowContradictionProof = options?.allowContradictionProof === true;
  const maxContradictionProbes = Number.isSafeInteger(options?.maxContradictionProbes)
    ? Math.max(0, Math.min(64, options.maxContradictionProbes)) : 16;
  const maxForcingPairProbes = Number.isSafeInteger(options?.maxForcingPairProbes)
    ? Math.max(0, Math.min(12, options.maxForcingPairProbes)) : 0;
  const maxLinePatternProbes = Number.isSafeInteger(options?.maxLinePatternProbes)
    ? Math.max(0, Math.min(48, options.maxLinePatternProbes)) : 0;
  const maxLinePatternDepth = Number.isSafeInteger(options?.maxLinePatternDepth)
    ? Math.max(0, Math.min(2, options.maxLinePatternDepth)) : 0;
  const maxPairedLineChecks = Number.isSafeInteger(options?.maxPairedLineChecks)
    ? Math.max(0, Math.min(50000, options.maxPairedLineChecks)) : 0;
  const maxThreeLineChecks = Number.isSafeInteger(options?.maxThreeLineChecks)
    ? Math.max(0, Math.min(50000, options.maxThreeLineChecks)) : 0;
  const maxFourLineChecks = Number.isSafeInteger(options?.maxFourLineChecks)
    ? Math.max(0, Math.min(50000, options.maxFourLineChecks)) : 0;
  const maxFiveLineChecks = Number.isSafeInteger(options?.maxFiveLineChecks)
    ? Math.max(0, Math.min(50000, options.maxFiveLineChecks)) : 0;
  const maxGroupedLineChecks = Number.isSafeInteger(options?.maxGroupedLineChecks)
    ? Math.max(0, Math.min(50000, options.maxGroupedLineChecks)) : 0;
  // Axis filtering is diagnostic-only; production callers use the default 'both'.
  const fourLineAxisFilter = options?.fourLineAxisFilter ?? 'both';
  const fiveLineAxisFilter = options?.fiveLineAxisFilter ?? 'both';
  const initialBoard = options?.initialBoard ?? null;
  const validClueLine = (line, lineLength) => Array.isArray(line) && line.length > 0 &&
    line.every(n => Number.isInteger(n) && n >= 0 && n <= lineLength) &&
    (line.length === 1 ? true : line.every(n => n > 0)) &&
    (line.length === 1 && line[0] === 0 || line.length > 0 && line[0] > 0);
  if (!Number.isInteger(height) || height < 1 || height > 15 ||
      !Number.isInteger(width) || width < 1 || width > 15 ||
      !clues || !Array.isArray(clues.rows) || !Array.isArray(clues.columns) ||
      clues.rows.length !== height || clues.columns.length !== width ||
      !clues.rows.every(line => validClueLine(line, width)) ||
      !clues.columns.every(line => validClueLine(line, height)) ||
      !['both', 'rows', 'columns'].includes(fourLineAxisFilter) ||
      !['both', 'rows', 'columns'].includes(fiveLineAxisFilter) ||
      (initialBoard !== null && (!Array.isArray(initialBoard) || initialBoard.length !== height ||
        !initialBoard.every(row => Array.isArray(row) && row.length === width &&
          row.every(value => value === -1 || value === 0 || value === 1))))) {
    return { status: 'invalid', solved: false, stopReason: 'invalid-input', proofBudgetExhausted: false, board: null, iterations: 0, deductions: 0,
      trace: includeTrace ? [] : null, candidateEvaluations: 0, totalCandidateCount: 0, maxCandidateCount: 0, contradictionProbes: 0, forcingPairProbes: 0, linePatternProbes: 0, linePatternPatternRejections: 0, nestedLinePatternProbes: 0, threeLineChecks: 0, threeLinePatternRemovals: 0, fourLineChecks: 0, fourLinePatternRemovals: 0, fourLineRowChecks: 0, fourLineColumnChecks: 0, fourLineRowPatternRemovals: 0, fourLineColumnPatternRemovals: 0, fiveLineChecks: 0, fiveLinePatternRemovals: 0, fiveLineRowChecks: 0, fiveLineColumnChecks: 0, fiveLineRowPatternRemovals: 0, fiveLineColumnPatternRemovals: 0, pairedLineChecks: 0, pairedLinePatternRemovals: 0, groupedLineChecks: 0, groupedLinePatternRemovals: 0, groupedBandPairsCompleted: 0, groupedBandPairsSkippedForBudget: 0, groupedLineBudget: maxGroupedLineChecks, groupedLineBandLayout: { rows: partitionLineGroups(height), columns: partitionLineGroups(width) }, hybridDomainPrunings: 0, hybridBoardFilterRemovals: 0, hybridPropagationRounds: 0 };
  }

  const board = initialBoard === null
    ? Array.from({ length: height }, () => Array(width).fill(-1))
    : initialBoard.map(row => [...row]);
  let iterations = 0, deductions = 0, contradictionProbes = 0, forcingPairProbes = 0, linePatternProbes = 0, nestedLinePatternProbes = 0, threeLineChecks = 0, threeLinePatternRemovals = 0, fourLineChecks = 0, fourLinePatternRemovals = 0, fourLineRowChecks = 0, fourLineColumnChecks = 0, fourLineRowPatternRemovals = 0, fourLineColumnPatternRemovals = 0, fiveLineChecks = 0, fiveLinePatternRemovals = 0, fiveLineRowChecks = 0, fiveLineColumnChecks = 0, fiveLineRowPatternRemovals = 0, fiveLineColumnPatternRemovals = 0, pairedLineChecks = 0, pairedLinePatternRemovals = 0, groupedLineChecks = 0, groupedLinePatternRemovals = 0, groupedBandPairsCompleted = 0, groupedBandPairsSkippedForBudget = 0;
  let lastConflict = null;
  let threeLineBudgetExhausted = false;
  let fourLineBudgetExhausted = false;
  let fiveLineBudgetExhausted = false;
  let groupedLineBudgetExhausted = false;
  const rowCandidateCounts = Array(height).fill(0);
  const columnCandidateCounts = Array(width).fill(0);
  let candidateEvaluations = 0, totalCandidateCount = 0, maxCandidateCount = 0, linePatternPatternRejections = 0;
  const trace = includeTrace ? [] : null;
  const finish = (status, solved = false) => {
    const proofBudgetExhausted = status === 'stalled' && (
      (allowContradictionProof && maxContradictionProbes > 0 && contradictionProbes >= maxContradictionProbes) ||
      (maxForcingPairProbes > 0 && forcingPairProbes >= maxForcingPairProbes) ||
      (maxLinePatternProbes > 0 && linePatternProbes >= maxLinePatternProbes) ||
      threeLineBudgetExhausted || (maxThreeLineChecks > 0 && threeLineChecks >= maxThreeLineChecks) ||
      fourLineBudgetExhausted || (maxFourLineChecks > 0 && fourLineChecks >= maxFourLineChecks) ||
      fiveLineBudgetExhausted || (maxFiveLineChecks > 0 && fiveLineChecks >= maxFiveLineChecks) ||
      groupedLineBudgetExhausted || (maxGroupedLineChecks > 0 && groupedLineChecks >= maxGroupedLineChecks) ||
      (maxPairedLineChecks > 0 && pairedLineChecks >= maxPairedLineChecks)
    );
    return {
      status, solved,
      stopReason: status === 'invalid' ? 'invalid-input' : status === 'contradiction' ? 'proven-contradiction' :
        status === 'solved' ? 'all-cells-proven' : proofBudgetExhausted ? 'proof-budget-exhausted' : 'no-available-deduction',
      proofBudgetExhausted,
      board: solved ? board.map(row => row.map(Boolean)) : board,
      iterations, deductions,
      trace,
      conflict: lastConflict,
      candidateEvaluations,
      totalCandidateCount,
      maxCandidateCount,
      contradictionProbes,
      forcingPairProbes,
      linePatternProbes,
      linePatternPatternRejections,
      nestedLinePatternProbes,
      threeLineChecks,
      threeLinePatternRemovals,
      fourLineChecks,
      fourLinePatternRemovals,
      fourLineRowChecks,
      fourLineColumnChecks,
      fourLineRowPatternRemovals,
      fourLineColumnPatternRemovals,
      fiveLineChecks,
      fiveLinePatternRemovals,
      fiveLineRowChecks,
      fiveLineColumnChecks,
      fiveLineRowPatternRemovals,
      fiveLineColumnPatternRemovals,
      pairedLineChecks,
      pairedLinePatternRemovals,
      groupedLineChecks,
      groupedLinePatternRemovals,
      groupedBandPairsCompleted,
      groupedBandPairsSkippedForBudget,
      groupedLineBudget: maxGroupedLineChecks,
      groupedLineBandLayout: { rows: partitionLineGroups(height), columns: partitionLineGroups(width) },
      hybridDomainPrunings,
      hybridBoardFilterRemovals,
      hybridPropagationRounds
    };
  };
  const captureProofTrail = (probe, nestedDepth = 0) => {
    const source = Array.isArray(probe?.trace) ? probe.trace : [];
    const limit = 24;
    const steps = source.slice(0, limit).map(step => {
      const cells = (Array.isArray(step.cells) ? step.cells : []).map(cell => {
        if (Number.isInteger(cell.row) && Number.isInteger(cell.col)) return { ...cell };
        if (step.axis === 'row' && Number.isInteger(step.line) && Number.isInteger(cell.offset)) {
          return { row: step.line, col: cell.offset, value: cell.value };
        }
        if (step.axis === 'column' && Number.isInteger(step.line) && Number.isInteger(cell.offset)) {
          return { row: cell.offset, col: step.line, value: cell.value };
        }
        return null;
      }).filter(Boolean);
      const compact = {
        technique: step.technique,
        axis: step.axis,
        line: step.line,
        pass: step.pass,
        proofDepth: step.proofDepth || 1,
        nestedProofCount: step.nestedProofCount || 0,
        nestedLinePatternProbes: step.nestedLinePatternProbes || 0,
        cells,
        explanation: step.explanation
      };
      // Keep the rejected-case tree, not just the label of a nested proof.
      // Both branch count and recursion depth are capped to keep saves/traces
      // compact and to avoid presenting a partial certificate as exhaustive.
      if (nestedDepth < 2 && Array.isArray(step.rejected)) {
        compact.rejected = step.rejected.slice(0, 8).map(item => ({
          mask: item.mask,
          conflict: item.conflict ? { ...item.conflict } : null,
          proofDepth: item.proofDepth || 1,
          nestedProofPatternsRejected: item.nestedProofPatternsRejected || 0,
          proof: item.proof ? captureProofTrail(item.proof, nestedDepth + 1) : null
        }));
      }
      if (nestedDepth < 2 && step.caseSummary) {
        compact.caseSummary = {
          tested: step.caseSummary.tested,
          rejected: (step.caseSummary.rejected || []).slice(0, 4).map(item => ({
            first: item.first,
            second: item.second,
            conflict: item.conflict ? { ...item.conflict } : null,
            proof: item.proof ? captureProofTrail(item.proof, nestedDepth + 1) : null
          }))
        };
      }
      return compact;
    });
    const conflict = probe?.conflict ? { ...probe.conflict } : null;
    // Sometimes an assumption immediately leaves a row/column with zero valid
    // arrangements. Preserve that direct contradiction as an explicit proof
    // step instead of returning an empty explanation chain.
    if (!steps.length && conflict) steps.push({
      technique: 'direct-line-conflict',
      axis: conflict.axis,
      line: conflict.line,
      pass: 0,
      cells: [],
      explanation: `The assumed cell state leaves ${conflict.axis === 'row' ? 'row' : conflict.axis === 'column' ? 'column' : 'related line'} ${Number.isInteger(conflict.line) ? conflict.line + 1 : ''} with no valid arrangement.`.trim()
    });
    return {
      steps,
      totalSteps: Math.max(source.length, steps.length),
      truncated: source.length > limit,
      linePatternPatternRejections: probe?.linePatternPatternRejections || 0,
      nestedLinePatternProbes: probe?.nestedLinePatternProbes || 0,
      conflict
    };
  };
  const fullMaskForLength = length => (1 << length) - 1;
  const inspectLine = (isRow, index, clue, stopAtFirst = false) => {
    const length = isRow ? width : height;
    const masks = lineMasks(length, clue);
    const fullMask = fullMaskForLength(length);
    let count = 0;
    let allFilled = fullMask;
    let anyFilled = 0;
    for (const mask of masks) {
      let matches = true;
      for (let offset = 0; offset < length; offset++) {
        const known = isRow ? board[index][offset] : board[offset][index];
        if (known !== -1 && Number(Boolean(mask & (1 << offset))) !== known) {
          matches = false;
          break;
        }
      }
      if (!matches) continue;
      if (stopAtFirst) return { count: 1, allFilled: mask, anyFilled: mask };
      count++;
      allFilled &= mask;
      anyFilled |= mask;
    }
    return { count, allFilled: count ? allFilled : 0, anyFilled };
  };

  const compatibleLineMasks = (isRow, index, clue) => {
    const length = isRow ? width : height;
    return lineMasks(length, clue).filter(mask => {
      for (let offset = 0; offset < length; offset++) {
        const known = isRow ? board[index][offset] : board[offset][index];
        if (known !== -1 && Number(Boolean(mask & (1 << offset))) !== known) return false;
      }
      return true;
    });
  };

  // Advanced reasoning stages share one monotonically shrinking set of line
  // domains. Earlier versions rebuilt domains independently for triples,
  // quadruples, quintuples and pairs; a sound elimination made by one stage
  // could therefore disappear before the next stage used it. A retained mask
  // is always a legal arrangement for its clue and every proven board cell.
  // New board deductions only filter these domains further; they never add a
  // candidate back. Each solver invocation (including a hypothetical probe)
  // owns its own domain state.
  let sharedLineDomains = null;
  let hybridDomainPrunings = 0;
  let hybridBoardFilterRemovals = 0;
  let hybridPropagationRounds = 0;
  const getSharedLineDomains = () => {
    if (!sharedLineDomains) {
      sharedLineDomains = {
        rows: clues.rows.map((clue, r) => compatibleLineMasks(true, r, clue)),
        columns: clues.columns.map((clue, c) => compatibleLineMasks(false, c, clue))
      };
      return sharedLineDomains;
    }
    const filterToBoard = (domain, isRow, index) => {
      const filtered = domain.filter(mask => {
        const length = isRow ? width : height;
        for (let offset = 0; offset < length; offset++) {
          const known = isRow ? board[index][offset] : board[offset][index];
          if (known !== -1 && Number(Boolean(mask & (1 << offset))) !== known) return false;
        }
        return true;
      });
      hybridBoardFilterRemovals += domain.length - filtered.length;
      return filtered;
    };
    sharedLineDomains.rows = sharedLineDomains.rows.map((domain, r) => filterToBoard(domain, true, r));
    sharedLineDomains.columns = sharedLineDomains.columns.map((domain, c) => filterToBoard(domain, false, c));
    return sharedLineDomains;
  };

  const commitSharedDomainConsensus = () => {
    if (!sharedLineDomains) return { forcedCells: [], contradiction: false };
    const forced = new Map();
    const record = (row, col, value, axis, line) => {
      const key = `${row}:${col}`;
      const previous = forced.get(key);
      if (previous && previous.value !== value) {
        lastConflict = { axis: 'hybrid-domains', line, row, col, kind: 'row-column-domain-consensus-conflict' };
        return false;
      }
      forced.set(key, { row, col, value });
      return true;
    };
    for (let r = 0; r < height; r++) {
      const domain = sharedLineDomains.rows[r];
      if (!domain.length) {
        lastConflict = { axis: 'row', line: r, kind: 'hybrid-empty-row-domain' };
        return { forcedCells: [], contradiction: true };
      }
      for (let c = 0; c < width; c++) {
        if (board[r][c] !== -1) continue;
        const value = Number(Boolean(domain[0] & (1 << c)));
        if (domain.every(mask => Number(Boolean(mask & (1 << c))) === value) && !record(r, c, value, 'row', r)) {
          return { forcedCells: [], contradiction: true };
        }
      }
    }
    for (let c = 0; c < width; c++) {
      const domain = sharedLineDomains.columns[c];
      if (!domain.length) {
        lastConflict = { axis: 'column', line: c, kind: 'hybrid-empty-column-domain' };
        return { forcedCells: [], contradiction: true };
      }
      for (let r = 0; r < height; r++) {
        if (board[r][c] !== -1) continue;
        const value = Number(Boolean(domain[0] & (1 << r)));
        if (domain.every(mask => Number(Boolean(mask & (1 << r))) === value) && !record(r, c, value, 'column', c)) {
          return { forcedCells: [], contradiction: true };
        }
      }
    }
    const forcedCells = [...forced.values()];
    for (const cell of forcedCells) board[cell.row][cell.col] = cell.value;
    return { forcedCells, contradiction: false };
  };

  const applyLine = (isRow, index, clue) => {
    const length = isRow ? width : height;
    const summary = inspectLine(isRow, index, clue);
    const { count, allFilled, anyFilled } = summary;
    if (isRow) rowCandidateCounts[index] = count;
    else columnCandidateCounts[index] = count;
    candidateEvaluations++;
    totalCandidateCount += count;
    maxCandidateCount = Math.max(maxCandidateCount, count);
    if (!count) { lastConflict = { axis: isRow ? 'row' : 'column', line: index, kind: 'no-compatible-line-pattern' }; return -1; }

    const fullMask = fullMaskForLength(length);
    const forcedMask = allFilled | ((~anyFilled) & fullMask);
    let changed = 0;
    const forcedCells = [];
    for (let offset = 0; offset < length; offset++) {
      const bit = 1 << offset;
      if (!(forcedMask & bit)) continue;
      const value = (allFilled & bit) ? 1 : 0;
      const current = isRow ? board[index][offset] : board[offset][index];
      if (current === -1) {
        if (isRow) board[index][offset] = value;
        else board[offset][index] = value;
        forcedCells.push({ offset, value });
        changed++;
        deductions++;
      } else if (current !== value) {
        return -1;
      }
    }
    if (includeTrace && changed > 0) {
      trace.push({
        pass: iterations,
        axis: isRow ? 'row' : 'column',
        line: index,
        candidatesRemaining: count,
        forcedCells: changed,
        cells: forcedCells,
        technique: count === 1 ? 'single-line-pattern' : 'line-overlap',
        explanation: count === 1
          ? 'Only one arrangement matches the known cells in this line.'
          : 'These cells agree across every remaining valid arrangement.'
      });
    }
    return changed;
  };

  while (true) {
    iterations++;
    let changed = 0;
    let advancedDomainChangedThisIteration = false;
    for (let r = 0; r < height; r++) {
      const result = applyLine(true, r, clues.rows[r]);
      if (result < 0) return finish('contradiction');
      changed += result;
    }
    for (let c = 0; c < width; c++) {
      const result = applyLine(false, c, clues.columns[c]);
      if (result < 0) return finish('contradiction');
      changed += result;
    }
    // Rows are checked before their own updates and columns afterwards. Column
    // deductions can only change rows, so if any cell changed we simply begin
    // another pass. If the board is complete, perform the one required final
    // row validation before accepting it. This avoids rescanning every line on
    // every iteration without weakening contradiction detection.
    const boardComplete = board.every(row => row.every(cell => cell !== -1));
    if (boardComplete) {
      const invalidRow = clues.rows.some((clue, r) => inspectLine(true, r, clue, true).count === 0);
      if (invalidRow) { lastConflict = { axis: 'row', line: clues.rows.findIndex((clue, r) => inspectLine(true, r, clue, true).count === 0), kind: 'completed-row-mismatch' }; return finish('contradiction'); }
      return finish('solved', true);
    }
    if (changed > 0) continue;
    if (allowContradictionProof && contradictionProbes < maxContradictionProbes) {
      // Probe the most constrained unresolved intersections first. Each probe
      // runs only the ordinary line solver on a copied board. An assumption is
      // never accepted as a move; it is used solely to prove one state impossible.
      const unresolved = [];
      for (let r = 0; r < height; r++) {
        for (let c = 0; c < width; c++) {
          if (board[r][c] !== -1) continue;
          const rowCount = Math.max(1, rowCandidateCounts[r]);
          const columnCount = Math.max(1, columnCandidateCounts[c]);
          unresolved.push({ row: r, col: c, pressure: 1 / rowCount + 1 / columnCount });
        }
      }
      unresolved.sort((a, b) => b.pressure - a.pressure || a.row - b.row || a.col - b.col);
      let proved = false;
      for (const cell of unresolved) {
        if (contradictionProbes >= maxContradictionProbes) break;
        contradictionProbes++;
        for (const testedValue of [1, 0]) {
          const hypothetical = board.map(row => [...row]);
          hypothetical[cell.row][cell.col] = testedValue;
          const probe = solveLogically(clues, height, width, {
            initialBoard: hypothetical,
            includeTrace: includeProofTrails,
            allowContradictionProof: false,
            maxContradictionProbes: 0,
            maxForcingPairProbes: 0
          });
          if (probe.status !== 'contradiction') continue;
          const forcedValue = 1 - testedValue;
          board[cell.row][cell.col] = forcedValue;
          deductions++;
          if (includeTrace) trace.push({
            pass: iterations,
            axis: 'cell',
            line: null,
            row: cell.row,
            column: cell.col,
            candidatesRemaining: 1,
            forcedCells: 1,
            cells: [{ row: cell.row, col: cell.col, value: forcedValue }],
            testedValue,
            ...(includeProofTrails ? { proof: captureProofTrail(probe) } : {}),
            technique: 'single-cell-contradiction-proof',
            explanation: includeProofTrails
              ? `Assuming this cell is ${testedValue ? 'filled' : 'empty'} produces ${probe.trace?.length || 0} line-deduction step(s) before a contradiction, so the opposite state is forced.`
              : `Assuming this cell is ${testedValue ? 'filled' : 'empty'} creates a contradiction in line logic, so the opposite state is forced.`
          });
          proved = true;
          break;
        }
        if (proved) break;
      }
      if (proved) continue;
    }

    // Line-pattern contradiction proof tests a complete legal arrangement
    // for one row/column at a time. An arrangement is rejected only if ordinary
    // line propagation proves it impossible. Untested arrangements remain
    // viable, so a partial probe budget can never create an invalid deduction.
    if (maxLinePatternProbes > linePatternProbes) {
      const lineDomains = [];
      for (let r = 0; r < height; r++) {
        const masks = compatibleLineMasks(true, r, clues.rows[r]);
        if (masks.length > 1 && masks.length <= 12) lineDomains.push({ isRow: true, index: r, masks, pressure: 1 / masks.length });
      }
      for (let c = 0; c < width; c++) {
        const masks = compatibleLineMasks(false, c, clues.columns[c]);
        if (masks.length > 1 && masks.length <= 12) lineDomains.push({ isRow: false, index: c, masks, pressure: 1 / masks.length });
      }
      lineDomains.sort((a, b) => b.pressure - a.pressure || Number(b.isRow) - Number(a.isRow) || a.index - b.index);
      let linePatternForced = false;
      for (const domain of lineDomains) {
        if (linePatternProbes >= maxLinePatternProbes) break;
        const length = domain.isRow ? width : height;
        const viableMasks = [];
        const rejectedPatterns = [];
        let testedPatterns = 0;
        const nestedProbesAtDomainStart = nestedLinePatternProbes;
        for (let maskIndex = 0; maskIndex < domain.masks.length; maskIndex++) {
          const mask = domain.masks[maskIndex];
          if (linePatternProbes >= maxLinePatternProbes) {
            viableMasks.push(...domain.masks.slice(maskIndex));
            break;
          }
          linePatternProbes++;
          testedPatterns++;
          const hypothetical = board.map(row => [...row]);
          for (let offset = 0; offset < length; offset++) {
            const value = Number(Boolean(mask & (1 << offset)));
            if (domain.isRow) hypothetical[domain.index][offset] = value;
            else hypothetical[offset][domain.index] = value;
          }
          const nestedBudget = maxLinePatternDepth > 1 ? 2 : 0;
          const probe = solveLogically(clues, height, width, {
            initialBoard: hypothetical,
            includeTrace: includeProofTrails,
            includeProofTrails,
            allowContradictionProof: false,
            maxContradictionProbes: 0,
            maxForcingPairProbes: 0,
            maxLinePatternProbes: nestedBudget,
            maxLinePatternDepth: Math.max(0, maxLinePatternDepth - 1),
            maxPairedLineChecks: 0
          });
          if (maxLinePatternDepth > 1) {
            nestedLinePatternProbes += (probe.linePatternProbes || 0) + (probe.nestedLinePatternProbes || 0);
          }
          if (probe.status === 'contradiction') {
            const nestedProofPatternsRejected = probe.linePatternPatternRejections || 0;
            rejectedPatterns.push({
              mask,
              conflict: probe.conflict,
              proofDepth: nestedProofPatternsRejected > 0 ? 2 : 1,
              nestedProofPatternsRejected,
              ...(includeProofTrails ? { proof: captureProofTrail(probe) } : {})
            });
          } else {
            viableMasks.push(mask);
          }
        }
        if (!rejectedPatterns.length) continue;
        linePatternPatternRejections += rejectedPatterns.length;
        if (!viableMasks.length) {
          lastConflict = {
            axis: domain.isRow ? 'row' : 'column',
            line: domain.index,
            kind: 'all-line-patterns-proved-impossible'
          };
          return finish('contradiction');
        }
        const forcedCells = [];
        for (let offset = 0; offset < length; offset++) {
          const bit = 1 << offset;
          const firstValue = Number(Boolean(viableMasks[0] & bit));
          if (viableMasks.every(candidateMask => Number(Boolean(candidateMask & bit)) === firstValue)) {
            const row = domain.isRow ? domain.index : offset;
            const col = domain.isRow ? offset : domain.index;
            if (board[row][col] === -1) {
              board[row][col] = firstValue;
              forcedCells.push({ row, col, value: firstValue });
            }
          }
        }
        if (includeTrace) trace.push({
          pass: iterations,
          axis: domain.isRow ? 'row' : 'column',
          line: domain.index,
          candidatesRemaining: viableMasks.length,
          testedPatterns,
          rejectedPatterns: rejectedPatterns.length,
          forcedCells: forcedCells.length,
          cells: forcedCells,
          ...(includeProofTrails ? { rejected: rejectedPatterns.map(item => ({
            mask: item.mask,
            conflict: item.conflict,
            proofDepth: item.proofDepth,
            nestedProofPatternsRejected: item.nestedProofPatternsRejected,
            proof: item.proof
          })) } : {}),
          technique: 'line-pattern-contradiction-proof',
          proofDepth: Math.max(1, ...rejectedPatterns.map(item => item.proofDepth)),
          nestedProofCount: rejectedPatterns.filter(item => item.proofDepth > 1).length,
          nestedLinePatternProbes: nestedLinePatternProbes - nestedProbesAtDomainStart,
          eliminationOnly: forcedCells.length === 0,
          explanation: `Complete arrangements for this ${domain.isRow ? 'row' : 'column'} were tested. ${rejectedPatterns.length} arrangement${rejectedPatterns.length === 1 ? '' : 's'} led to contradictions${rejectedPatterns.some(item => item.proofDepth > 1) ? ' using bounded nested line-pattern reasoning' : ''}${forcedCells.length ? `; the remaining legal arrangements all agree on ${forcedCells.length} cell${forcedCells.length === 1 ? '' : 's'}` : '; no cell is committed yet because the remaining arrangements still disagree on every unknown cell'}.`
        });
        if (forcedCells.length) {
          deductions += forcedCells.length;
          linePatternForced = true;
          break;
        }
      }
      if (linePatternForced) continue;
    }

    // Three-line consistency generalises paired-line support. For a triple of
    // rows (or columns), a candidate tuple survives only when every crossing
    // perpendicular clue has at least one candidate supporting all three cell
    // states together. A triple is pruned only after its complete Cartesian
    // product has been checked; if the budget expires mid-triple, that entire
    // triple is left untouched. This is deliberately conservative.
    if (maxThreeLineChecks > threeLineChecks) {
      const threeLineChecksAtStart = threeLineChecks;
      const { rows: rowDomains, columns: columnDomains } = getSharedLineDomains();
      let totalRemoved = 0;
      let cycles = 0;
      let budgetStopped = false;
      let domainChanged = false;
      const maxDomainSize = 8;

      const propagateTriples = (primaryDomains, perpendicularDomains, perpendicularCount) => {
        let changedDomains = false;
        for (let first = 0; first < primaryDomains.length - 2; first++) {
          for (let second = first + 1; second < primaryDomains.length - 1; second++) {
            for (let third = second + 1; third < primaryDomains.length; third++) {
              const aDomain = primaryDomains[first];
              const bDomain = primaryDomains[second];
              const cDomain = primaryDomains[third];
              if (!aDomain.length || !bDomain.length || !cDomain.length ||
                  aDomain.length > maxDomainSize || bDomain.length > maxDomainSize || cDomain.length > maxDomainSize) continue;
              const combinationCount = aDomain.length * bDomain.length * cDomain.length;
              if (combinationCount * perpendicularCount > maxThreeLineChecks - threeLineChecks) {
                // Do not begin a triple that cannot be exhaustively completed.
                threeLineBudgetExhausted = true;
                budgetStopped = true;
                return { changedDomains, contradiction: false };
              }
              const supportStates = perpendicularDomains.map(domain => {
                let states = 0;
                for (const pattern of domain) {
                  const state = Number(Boolean(pattern & (1 << first))) |
                    (Number(Boolean(pattern & (1 << second))) << 1) |
                    (Number(Boolean(pattern & (1 << third))) << 2);
                  states |= 1 << state;
                  if (states === 255) break;
                }
                return states;
              });
              const viableA = new Set();
              const viableB = new Set();
              const viableC = new Set();
              for (const a of aDomain) {
                for (const b of bDomain) {
                  for (const c of cDomain) {
                    let supported = true;
                    for (let crossing = 0; crossing < perpendicularCount; crossing++) {
                      threeLineChecks++;
                      const state = Number(Boolean(a & (1 << crossing))) |
                        (Number(Boolean(b & (1 << crossing))) << 1) |
                        (Number(Boolean(c & (1 << crossing))) << 2);
                      if (!(supportStates[crossing] & (1 << state))) { supported = false; break; }
                    }
                    if (supported) {
                      viableA.add(a);
                      viableB.add(b);
                      viableC.add(c);
                    }
                  }
                }
              }
              // No viable tuple means the supplied clue system is inconsistent
              // under the current board. A valid full solution would be one tuple.
              if (!viableA.size) {
                lastConflict = { axis: 'three-line', lines: [first, second, third], kind: 'three-line-no-supported-tuples' };
                return { contradiction: true, changedDomains };
              }
              const nextA = aDomain.filter(pattern => viableA.has(pattern));
              const nextB = bDomain.filter(pattern => viableB.has(pattern));
              const nextC = cDomain.filter(pattern => viableC.has(pattern));
              const removed = (aDomain.length - nextA.length) + (bDomain.length - nextB.length) + (cDomain.length - nextC.length);
              if (removed) {
                totalRemoved += removed;
                primaryDomains[first] = nextA;
                primaryDomains[second] = nextB;
                primaryDomains[third] = nextC;
                changedDomains = true;
              }
            }
          }
        }
        return { changedDomains, contradiction: false };
      };

      do {
        domainChanged = false;
        cycles++;
        const rowResult = propagateTriples(rowDomains, columnDomains, width);
        if (rowResult.contradiction) return finish('contradiction');
        domainChanged = rowResult.changedDomains || domainChanged;
        if (budgetStopped) break;
        const columnResult = propagateTriples(columnDomains, rowDomains, height);
        if (columnResult.contradiction) return finish('contradiction');
        domainChanged = columnResult.changedDomains || domainChanged;
      } while (domainChanged && !budgetStopped && cycles < height + width);

      const forcedCells = [];
      for (let r = 0; r < height; r++) {
        if (!rowDomains[r].length) {
          lastConflict = { axis: 'row', line: r, kind: 'three-line-empty-domain' };
          return finish('contradiction');
        }
        for (let c = 0; c < width; c++) {
          if (board[r][c] !== -1) continue;
          const value = Number(Boolean(rowDomains[r][0] & (1 << c)));
          if (rowDomains[r].every(mask => Number(Boolean(mask & (1 << c))) === value)) {
            board[r][c] = value;
            forcedCells.push({ row: r, col: c, value });
          }
        }
      }
      for (let c = 0; c < width; c++) {
        if (!columnDomains[c].length) {
          lastConflict = { axis: 'column', line: c, kind: 'three-line-empty-domain' };
          return finish('contradiction');
        }
        for (let r = 0; r < height; r++) {
          if (board[r][c] !== -1 || forcedCells.some(cell => cell.row === r && cell.col === c)) continue;
          const value = Number(Boolean(columnDomains[c][0] & (1 << r)));
          if (columnDomains[c].every(mask => Number(Boolean(mask & (1 << r))) === value)) {
            board[r][c] = value;
            forcedCells.push({ row: r, col: c, value });
          }
        }
      }
      threeLinePatternRemovals += totalRemoved;
      if (totalRemoved) { advancedDomainChangedThisIteration = true; hybridDomainPrunings += totalRemoved; }
      if (includeTrace && (totalRemoved || forcedCells.length)) trace.push({
        pass: iterations,
        axis: 'row-and-column-triples',
        line: null,
        cells: forcedCells,
        forcedCells: forcedCells.length,
        removedPatterns: totalRemoved,
        tripleChecks: threeLineChecks - threeLineChecksAtStart,
        propagationCycles: cycles,
        technique: 'three-line-consistency',
        explanation: `${totalRemoved} line arrangement(s) were removed because no combination with two other lines could satisfy every crossing clue${forcedCells.length ? `, forcing ${forcedCells.length} cell(s)` : '; no cell is forced yet'}.`
      });
      if (forcedCells.length) {
        deductions += forcedCells.length;
        continue;
      }
    }

    // Four-line consistency is a deliberately opt-in extension of the
    // three-line relation. A tuple is retained only if every perpendicular
    // clue has at least one legal pattern supporting all four crossing states.
    // The full Cartesian product must fit the remaining budget before a tuple
    // group starts; an interrupted group is never used to prune any domain.
    if (maxFourLineChecks > fourLineChecks) {
      const fourLineChecksAtStart = fourLineChecks;
      const fourLineRowChecksAtStart = fourLineRowChecks;
      const fourLineColumnChecksAtStart = fourLineColumnChecks;
      const fourLineRowRemovalsAtStart = fourLineRowPatternRemovals;
      const fourLineColumnRemovalsAtStart = fourLineColumnPatternRemovals;
      const { rows: rowDomains, columns: columnDomains } = getSharedLineDomains();
      const maxDomainSize = 7;
      let totalRemoved = 0;
      let cycles = 0;
      let domainChanged = false;
      const propagateQuadruples = (primaryDomains, perpendicularDomains, perpendicularCount, axis) => {
        let changedDomains = false;
        for (let first = 0; first < primaryDomains.length - 3; first++) {
          for (let second = first + 1; second < primaryDomains.length - 2; second++) {
            for (let third = second + 1; third < primaryDomains.length - 1; third++) {
              for (let fourth = third + 1; fourth < primaryDomains.length; fourth++) {
                const indices = [first, second, third, fourth];
                const domains = indices.map(index => primaryDomains[index]);
                if (domains.some(domain => !domain.length || domain.length > maxDomainSize)) continue;
                const combinationCount = domains.reduce((product, domain) => product * domain.length, 1);
                if (combinationCount * perpendicularCount > maxFourLineChecks - fourLineChecks) {
                  // Skip this complete group, but keep scanning: a later
                  // quadruple may have a smaller domain product and still fit.
                  // The skipped group itself is never partially examined.
                  fourLineBudgetExhausted = true;
                  continue;
                }
                const supportStates = perpendicularDomains.map(domain => {
                  let states = 0;
                  for (const pattern of domain) {
                    let state = 0;
                    for (let bit = 0; bit < 4; bit++) {
                      if (pattern & (1 << indices[bit])) state |= 1 << bit;
                    }
                    states |= 1 << state;
                    if (states === 0xffff) break;
                  }
                  return states;
                });
                const viable = [new Set(), new Set(), new Set(), new Set()];
                for (const a of domains[0]) {
                  for (const b of domains[1]) {
                    for (const c of domains[2]) {
                      for (const d of domains[3]) {
                        let supported = true;
                        for (let crossing = 0; crossing < perpendicularCount; crossing++) {
                          fourLineChecks++;
                          if (axis === 'rows') fourLineRowChecks++;
                          else fourLineColumnChecks++;
                          const state = Number(Boolean(a & (1 << crossing))) |
                            (Number(Boolean(b & (1 << crossing))) << 1) |
                            (Number(Boolean(c & (1 << crossing))) << 2) |
                            (Number(Boolean(d & (1 << crossing))) << 3);
                          if (!(supportStates[crossing] & (1 << state))) {
                            supported = false;
                            break;
                          }
                        }
                        if (supported) {
                          viable[0].add(a);
                          viable[1].add(b);
                          viable[2].add(c);
                          viable[3].add(d);
                        }
                      }
                    }
                  }
                }
                if (viable.some(set => !set.size)) {
                  lastConflict = { axis: 'four-line', lines: indices, kind: 'four-line-no-supported-tuples' };
                  return { contradiction: true, changedDomains };
                }
                for (let index = 0; index < 4; index++) {
                  const next = primaryDomains[indices[index]].filter(pattern => viable[index].has(pattern));
                  const removed = primaryDomains[indices[index]].length - next.length;
                  if (removed) {
                    totalRemoved += removed;
                    if (axis === 'rows') fourLineRowPatternRemovals += removed;
                    else fourLineColumnPatternRemovals += removed;
                    primaryDomains[indices[index]] = next;
                    changedDomains = true;
                  }
                }
              }
            }
          }
        }
        return { changedDomains, contradiction: false };
      };
      do {
        domainChanged = false;
        cycles++;
        if (fourLineAxisFilter !== 'columns') {
          const rowResult = propagateQuadruples(rowDomains, columnDomains, width, 'rows');
          if (rowResult.contradiction) return finish('contradiction');
          domainChanged = rowResult.changedDomains || domainChanged;
        }
        if (fourLineAxisFilter !== 'rows') {
          const columnResult = propagateQuadruples(columnDomains, rowDomains, height, 'columns');
          if (columnResult.contradiction) return finish('contradiction');
          domainChanged = columnResult.changedDomains || domainChanged;
        }
      } while (domainChanged && cycles < height + width);

      const forcedCells = [];
      for (let r = 0; r < height; r++) {
        if (!rowDomains[r].length) {
          lastConflict = { axis: 'row', line: r, kind: 'four-line-empty-domain' };
          return finish('contradiction');
        }
        for (let c = 0; c < width; c++) {
          if (board[r][c] !== -1) continue;
          const value = Number(Boolean(rowDomains[r][0] & (1 << c)));
          if (rowDomains[r].every(mask => Number(Boolean(mask & (1 << c))) === value)) {
            board[r][c] = value;
            forcedCells.push({ row: r, col: c, value });
          }
        }
      }
      for (let c = 0; c < width; c++) {
        if (!columnDomains[c].length) {
          lastConflict = { axis: 'column', line: c, kind: 'four-line-empty-domain' };
          return finish('contradiction');
        }
        for (let r = 0; r < height; r++) {
          if (board[r][c] !== -1 || forcedCells.some(cell => cell.row === r && cell.col === c)) continue;
          const value = Number(Boolean(columnDomains[c][0] & (1 << r)));
          if (columnDomains[c].every(mask => Number(Boolean(mask & (1 << r))) === value)) {
            board[r][c] = value;
            forcedCells.push({ row: r, col: c, value });
          }
        }
      }
      fourLinePatternRemovals += totalRemoved;
      if (totalRemoved) { advancedDomainChangedThisIteration = true; hybridDomainPrunings += totalRemoved; }
      if (includeTrace && (totalRemoved || forcedCells.length)) trace.push({
        pass: iterations,
        axis: fourLineAxisFilter === 'both' ? 'row-and-column-quadruples' : `${fourLineAxisFilter}-quadruples`,
        rowChecks: fourLineRowChecks - fourLineRowChecksAtStart,
        columnChecks: fourLineColumnChecks - fourLineColumnChecksAtStart,
        rowPatternRemovals: fourLineRowPatternRemovals - fourLineRowRemovalsAtStart,
        columnPatternRemovals: fourLineColumnPatternRemovals - fourLineColumnRemovalsAtStart,
        line: null,
        cells: forcedCells,
        forcedCells: forcedCells.length,
        removedPatterns: totalRemoved,
        quadrupleChecks: fourLineChecks - fourLineChecksAtStart,
        propagationCycles: cycles,
        technique: 'four-line-consistency',
        explanation: `${totalRemoved} line arrangement(s) were removed because no combination with three other lines could satisfy every crossing clue${forcedCells.length ? `, forcing ${forcedCells.length} cell(s)` : '; no cell is forced yet'}.`
      });
      if (forcedCells.length) {
        deductions += forcedCells.length;
        continue;
      }
    }

    // Five-line consistency is an advanced, Worker-only-capable extension.
    // A tuple of five primary-line masks is retained only if every crossing
    // clue has at least one perpendicular mask supporting all five states.
    // The full Cartesian product x crossing count must fit before a group is
    // inspected; an interrupted or over-budget group is never partially used.
    if (maxFiveLineChecks > fiveLineChecks) {
      const fiveLineChecksAtStart = fiveLineChecks;
      const fiveLineRowChecksAtStart = fiveLineRowChecks;
      const fiveLineColumnChecksAtStart = fiveLineColumnChecks;
      const fiveLineRowRemovalsAtStart = fiveLineRowPatternRemovals;
      const fiveLineColumnRemovalsAtStart = fiveLineColumnPatternRemovals;
      const { rows: rowDomains, columns: columnDomains } = getSharedLineDomains();
      const maxDomainSize = 7;
      let totalRemoved = 0;
      let cycles = 0;
      let domainChanged = false;
      let groupsCompleted = 0;
      let groupsSkippedForBudget = 0;
      const propagateQuintuples = (primaryDomains, perpendicularDomains, perpendicularCount, axis) => {
        let changedDomains = false;
        for (let first = 0; first < primaryDomains.length - 4; first++) {
          for (let second = first + 1; second < primaryDomains.length - 3; second++) {
            for (let third = second + 1; third < primaryDomains.length - 2; third++) {
              for (let fourth = third + 1; fourth < primaryDomains.length - 1; fourth++) {
                for (let fifth = fourth + 1; fifth < primaryDomains.length; fifth++) {
                  const indices = [first, second, third, fourth, fifth];
                  const domains = indices.map(index => primaryDomains[index]);
                  if (domains.some(domain => !domain.length || domain.length > maxDomainSize)) continue;
                  const combinationCount = domains.reduce((product, domain) => product * domain.length, 1);
                  const worstCaseChecks = combinationCount * perpendicularCount;
                  if (worstCaseChecks > maxFiveLineChecks - fiveLineChecks) {
                    fiveLineBudgetExhausted = true;
                    groupsSkippedForBudget++;
                    continue;
                  }

                  // Each perpendicular candidate contributes one of 32 possible
                  // five-bit crossing states. A tuple is sound only if every
                  // crossing's state is represented by at least one legal mask.
                  const supportStates = perpendicularDomains.map(domain => {
                    let states = 0;
                    for (const pattern of domain) {
                      let state = 0;
                      for (let bit = 0; bit < 5; bit++) {
                        if (pattern & (1 << indices[bit])) state |= 1 << bit;
                      }
                      states |= 1 << state;
                      if (states === -1) break; // All 32 states are represented.
                    }
                    return states;
                  });
                  const viable = [new Set(), new Set(), new Set(), new Set(), new Set()];
                  for (const a of domains[0]) {
                    for (const b of domains[1]) {
                      for (const c of domains[2]) {
                        for (const d of domains[3]) {
                          for (const e of domains[4]) {
                            let supported = true;
                            const tuple = [a, b, c, d, e];
                            for (let crossing = 0; crossing < perpendicularCount; crossing++) {
                              fiveLineChecks++;
                              if (axis === 'rows') fiveLineRowChecks++;
                              else fiveLineColumnChecks++;
                              let state = 0;
                              for (let bit = 0; bit < 5; bit++) {
                                if (tuple[bit] & (1 << crossing)) state |= 1 << bit;
                              }
                              if (!(supportStates[crossing] & (1 << state))) {
                                supported = false;
                                break;
                              }
                            }
                            if (supported) {
                              for (let bit = 0; bit < 5; bit++) viable[bit].add(tuple[bit]);
                            }
                          }
                        }
                      }
                    }
                  }
                  groupsCompleted++;
                  if (viable.some(set => !set.size)) {
                    lastConflict = { axis: 'five-line', lines: indices, kind: 'five-line-no-supported-tuples' };
                    return { contradiction: true, changedDomains };
                  }
                  for (let index = 0; index < 5; index++) {
                    const next = primaryDomains[indices[index]].filter(pattern => viable[index].has(pattern));
                    const removed = primaryDomains[indices[index]].length - next.length;
                    if (removed) {
                      totalRemoved += removed;
                      if (axis === 'rows') fiveLineRowPatternRemovals += removed;
                      else fiveLineColumnPatternRemovals += removed;
                      primaryDomains[indices[index]] = next;
                      changedDomains = true;
                    }
                  }
                }
              }
            }
          }
        }
        return { changedDomains, contradiction: false };
      };

      do {
        domainChanged = false;
        cycles++;
        if (fiveLineAxisFilter !== 'columns') {
          const rowResult = propagateQuintuples(rowDomains, columnDomains, width, 'rows');
          if (rowResult.contradiction) return finish('contradiction');
          domainChanged = rowResult.changedDomains || domainChanged;
        }
        if (fiveLineAxisFilter !== 'rows') {
          const columnResult = propagateQuintuples(columnDomains, rowDomains, height, 'columns');
          if (columnResult.contradiction) return finish('contradiction');
          domainChanged = columnResult.changedDomains || domainChanged;
        }
      } while (domainChanged && cycles < height + width);

      const forcedCells = [];
      for (let r = 0; r < height; r++) {
        if (!rowDomains[r].length) {
          lastConflict = { axis: 'row', line: r, kind: 'five-line-empty-domain' };
          return finish('contradiction');
        }
        for (let c = 0; c < width; c++) {
          if (board[r][c] !== -1) continue;
          const value = Number(Boolean(rowDomains[r][0] & (1 << c)));
          if (rowDomains[r].every(mask => Number(Boolean(mask & (1 << c))) === value)) {
            board[r][c] = value;
            forcedCells.push({ row: r, col: c, value });
          }
        }
      }
      for (let c = 0; c < width; c++) {
        if (!columnDomains[c].length) {
          lastConflict = { axis: 'column', line: c, kind: 'five-line-empty-domain' };
          return finish('contradiction');
        }
        for (let r = 0; r < height; r++) {
          if (board[r][c] !== -1 || forcedCells.some(cell => cell.row === r && cell.col === c)) continue;
          const value = Number(Boolean(columnDomains[c][0] & (1 << r)));
          if (columnDomains[c].every(mask => Number(Boolean(mask & (1 << r))) === value)) {
            board[r][c] = value;
            forcedCells.push({ row: r, col: c, value });
          }
        }
      }
      fiveLinePatternRemovals += totalRemoved;
      if (totalRemoved) { advancedDomainChangedThisIteration = true; hybridDomainPrunings += totalRemoved; }
      if (includeTrace && (totalRemoved || forcedCells.length)) trace.push({
        pass: iterations,
        axis: fiveLineAxisFilter === 'both' ? 'row-and-column-quintuples' : `${fiveLineAxisFilter}-quintuples`,
        rowChecks: fiveLineRowChecks - fiveLineRowChecksAtStart,
        columnChecks: fiveLineColumnChecks - fiveLineColumnChecksAtStart,
        rowPatternRemovals: fiveLineRowPatternRemovals - fiveLineRowRemovalsAtStart,
        columnPatternRemovals: fiveLineColumnPatternRemovals - fiveLineColumnRemovalsAtStart,
        cells: forcedCells,
        forcedCells: forcedCells.length,
        removedPatterns: totalRemoved,
        quintupleChecks: fiveLineChecks - fiveLineChecksAtStart,
        completeGroups: groupsCompleted,
        skippedGroupsForBudget: groupsSkippedForBudget,
        propagationCycles: cycles,
        technique: 'five-line-consistency',
        explanation: `${totalRemoved} line arrangement(s) were removed because no combination with four other lines could satisfy every crossing clue${forcedCells.length ? `, forcing ${forcedCells.length} cell(s)` : '; no cell is forced yet'}.`
      });
      if (forcedCells.length) {
        deductions += forcedCells.length;
        continue;
      }
    }

    // Paired-line consistency compares complete domains for two rows (or two
    // columns) at once. A pair of line patterns is compatible only if every
    // perpendicular clue has at least one legal pattern supporting the two
    // crossing cell values together. This is stronger than checking each
    // crossing cell independently. It is sound: a real solution must supply
    // one such perpendicular pattern at every crossing. Budgets are strict;
    // partially examined domains are never pruned on incomplete evidence.
    if (maxPairedLineChecks > pairedLineChecks) {
      const pairedLineChecksAtStart = pairedLineChecks;
      const { rows: rowDomains, columns: columnDomains } = getSharedLineDomains();
      const maxDomainSize = 64;
      let domainChanged = false;
      let pairedForced = false;
      let totalRemovedThisPass = 0;
      let cycles = 0;

      const propagatePairs = (primaryDomains, perpendicularDomains, perpendicularCount, primaryLength, isRows) => {
        let changedDomains = false;
        for (let firstLine = 0; firstLine < primaryDomains.length; firstLine++) {
          for (let secondLine = firstLine + 1; secondLine < primaryDomains.length; secondLine++) {
            const firstDomain = primaryDomains[firstLine];
            const secondDomain = primaryDomains[secondLine];
            if (!firstDomain.length || !secondDomain.length ||
                firstDomain.length > maxDomainSize || secondDomain.length > maxDomainSize) continue;

            // Four support states for each crossing line: 00, 01, 10, 11.
            const support = Array.from({ length: perpendicularCount }, (_, index) => {
              const maskA = 1 << firstLine;
              const maskB = 1 << secondLine;
              let states = 0;
              for (const crossingPattern of perpendicularDomains[index]) {
                const a = Number(Boolean(crossingPattern & maskA));
                const b = Number(Boolean(crossingPattern & maskB));
                states |= 1 << (a | (b << 1));
                if (states === 15) break;
              }
              return states;
            });
            const supportedSecond = new Set();
            const keepFirst = [];
            let allFirstScanned = true;

            for (let firstIndex = 0; firstIndex < firstDomain.length; firstIndex++) {
              const firstPattern = firstDomain[firstIndex];
              let hasPartner = false;
              let fullyScanned = true;
              for (const secondPattern of secondDomain) {
                if (pairedLineChecks >= maxPairedLineChecks) {
                  fullyScanned = false;
                  allFirstScanned = false;
                  break;
                }
                pairedLineChecks++;
                let compatible = true;
                for (let crossing = 0; crossing < perpendicularCount; crossing++) {
                  const a = Number(Boolean(firstPattern & (1 << crossing)));
                  const b = Number(Boolean(secondPattern & (1 << crossing)));
                  if (!(support[crossing] & (1 << (a | (b << 1))))) {
                    compatible = false;
                    break;
                  }
                }
                if (compatible) {
                  hasPartner = true;
                  supportedSecond.add(secondPattern);
                }
              }
              if (hasPartner || !fullyScanned) keepFirst.push(firstPattern);
              if (!fullyScanned) {
                // Preserve every not-yet-tested pattern. A bounded search must
                // never treat lack of budget as evidence of impossibility.
                keepFirst.push(...firstDomain.slice(firstIndex + 1));
                break;
              }
            }

            // Fully scanned first-line candidates without a partner are
            // impossible. If the global budget interrupted the scan, all
            // unvisited candidates are retained conservatively.
            if (keepFirst.length < firstDomain.length) {
              totalRemovedThisPass += firstDomain.length - keepFirst.length;
              primaryDomains[firstLine] = keepFirst;
              changedDomains = true;
            }
            // The second domain can be pruned only after every first candidate
            // was fully scanned. Otherwise unsupportedSecond is incomplete.
            if (allFirstScanned && supportedSecond.size < secondDomain.length) {
              const keepSecond = secondDomain.filter(pattern => supportedSecond.has(pattern));
              totalRemovedThisPass += secondDomain.length - keepSecond.length;
              primaryDomains[secondLine] = keepSecond;
              changedDomains = true;
            }
            if (pairedLineChecks >= maxPairedLineChecks) return changedDomains;
          }
        }
        return changedDomains;
      };

      // Alternate row-pair and column-pair consistency to a bounded fixed
      // point. Every domain removal is backed by an exhaustive partner scan.
      do {
        domainChanged = false;
        cycles++;
        domainChanged = propagatePairs(rowDomains, columnDomains, width, height, true) || domainChanged;
        domainChanged = propagatePairs(columnDomains, rowDomains, height, width, false) || domainChanged;
      } while (domainChanged && pairedLineChecks < maxPairedLineChecks && cycles < height + width);

      // A cell is forced only when every still-possible pattern in its row or
      // column domain agrees. Domains only lose patterns after sound proofs.
      const forcedCells = [];
      for (let r = 0; r < height; r++) {
        const domain = rowDomains[r];
        if (!domain.length) {
          lastConflict = { axis: 'row', line: r, kind: 'paired-line-empty-domain' };
          return finish('contradiction');
        }
        for (let c = 0; c < width; c++) {
          if (board[r][c] !== -1) continue;
          const firstValue = Number(Boolean(domain[0] & (1 << c)));
          if (domain.every(mask => Number(Boolean(mask & (1 << c))) === firstValue)) {
            board[r][c] = firstValue;
            forcedCells.push({ row: r, col: c, value: firstValue });
          }
        }
      }
      for (let c = 0; c < width; c++) {
        const domain = columnDomains[c];
        if (!domain.length) {
          lastConflict = { axis: 'column', line: c, kind: 'paired-line-empty-domain' };
          return finish('contradiction');
        }
        for (let r = 0; r < height; r++) {
          if (board[r][c] !== -1) continue;
          const firstValue = Number(Boolean(domain[0] & (1 << r)));
          if (domain.every(mask => Number(Boolean(mask & (1 << r))) === firstValue) &&
              !forcedCells.some(cell => cell.row === r && cell.col === c)) {
            board[r][c] = firstValue;
            forcedCells.push({ row: r, col: c, value: firstValue });
          }
        }
      }
      pairedLinePatternRemovals += totalRemovedThisPass;
      if (totalRemovedThisPass) { advancedDomainChangedThisIteration = true; hybridDomainPrunings += totalRemovedThisPass; }
      if (includeTrace && (totalRemovedThisPass || forcedCells.length)) trace.push({
        pass: iterations,
        axis: 'row-and-column-pairs',
        line: null,
        cells: forcedCells,
        forcedCells: forcedCells.length,
        removedPatterns: totalRemovedThisPass,
        pairChecks: pairedLineChecks - pairedLineChecksAtStart,
        propagationCycles: cycles,
        technique: 'paired-line-consistency',
        explanation: `${totalRemovedThisPass} line arrangement(s) were eliminated because no candidate for a paired row or column could satisfy all crossing clues together${forcedCells.length ? `, forcing ${forcedCells.length} cell(s)` : '; no cell is forced yet'}.`
      });
      if (forcedCells.length) {
        deductions += forcedCells.length;
        pairedForced = true;
      }
      if (pairedForced) continue;
    }

    // Grouped-band consistency joins two complete contiguous bands (for
    // example 5+3 or 5+5) and checks their combined row/column assignment
    // against every perpendicular clue. Bands are never solved independently:
    // both are checked together against the same crossing domains. The exact
    // Cartesian product must fit the remaining Worker budget before pruning.
    if (maxGroupedLineChecks > groupedLineChecks) {
      const groupedLineChecksAtStart = groupedLineChecks;
      const { rows: rowDomains, columns: columnDomains } = getSharedLineDomains();
      const rowGroups = partitionLineGroups(height);
      const columnGroups = partitionLineGroups(width);
      let totalRemoved = 0;
      let changedDomains = false;
      let completedThisPass = 0;
      let skippedThisPass = 0;
      let cycles = 0;

      const propagateBandPairs = (primaryDomains, perpendicularDomains, perpendicularCount, groups, axis) => {
        let changed = false;
        for (let firstGroup = 0; firstGroup < groups.length - 1; firstGroup++) {
          for (let secondGroup = firstGroup + 1; secondGroup < groups.length; secondGroup++) {
            const indices = [...groups[firstGroup], ...groups[secondGroup]].sort((a, b) => a - b);
            const domains = indices.map(index => primaryDomains[index]);
            if (domains.some(domain => !domain.length)) {
              lastConflict = { axis: `grouped-${axis}`, groups: [firstGroup, secondGroup], kind: 'grouped-band-empty-domain' };
              return { changed, contradiction: true };
            }

            let combinationCount = 1;
            let overBudget = false;
            const remaining = maxGroupedLineChecks - groupedLineChecks;
            for (const domain of domains) {
              if (combinationCount > Math.floor(remaining / Math.max(1, perpendicularCount) / domain.length)) {
                overBudget = true;
                break;
              }
              combinationCount *= domain.length;
            }
            if (overBudget || combinationCount * perpendicularCount > remaining) {
              groupedLineBudgetExhausted = true;
              groupedBandPairsSkippedForBudget++;
              skippedThisPass++;
              continue;
            }

            // Each perpendicular clue contributes the set of states it can
            // supply over the selected lines. Bit N corresponds to indices[N].
            const supportStates = perpendicularDomains.map(domain => {
              const states = new Set();
              for (const pattern of domain) {
                let state = 0;
                for (let bit = 0; bit < indices.length; bit++) {
                  if (pattern & (1 << indices[bit])) state |= 1 << bit;
                }
                states.add(state);
              }
              return states;
            });

            const viable = domains.map(() => new Set());
            const tuple = Array(indices.length);
            const inspectTuple = () => {
              for (let crossing = 0; crossing < perpendicularCount; crossing++) {
                groupedLineChecks++;
                let state = 0;
                for (let bit = 0; bit < tuple.length; bit++) {
                  if (tuple[bit] & (1 << crossing)) state |= 1 << bit;
                }
                if (!supportStates[crossing].has(state)) return;
              }
              for (let bit = 0; bit < tuple.length; bit++) viable[bit].add(tuple[bit]);
            };
            const visit = depth => {
              if (depth === domains.length) {
                inspectTuple();
                return;
              }
              for (const pattern of domains[depth]) {
                tuple[depth] = pattern;
                visit(depth + 1);
              }
            };
            visit(0);
            completedThisPass++;
            groupedBandPairsCompleted++;

            if (viable.some(set => !set.size)) {
              lastConflict = { axis: `grouped-${axis}`, groups: [firstGroup, secondGroup], lines: indices, kind: 'grouped-band-no-supported-tuples' };
              return { changed, contradiction: true };
            }

            for (let bit = 0; bit < indices.length; bit++) {
              const line = indices[bit];
              const next = primaryDomains[line].filter(pattern => viable[bit].has(pattern));
              const removed = primaryDomains[line].length - next.length;
              if (removed) {
                totalRemoved += removed;
                primaryDomains[line] = next;
                changed = true;
              }
            }
          }
        }
        return { changed, contradiction: false };
      };

      do {
        changedDomains = false;
        cycles++;
        const rowResult = propagateBandPairs(rowDomains, columnDomains, width, rowGroups, 'rows');
        if (rowResult.contradiction) return finish('contradiction');
        changedDomains = rowResult.changed || changedDomains;
        if (groupedLineChecks < maxGroupedLineChecks) {
          const columnResult = propagateBandPairs(columnDomains, rowDomains, height, columnGroups, 'columns');
          if (columnResult.contradiction) return finish('contradiction');
          changedDomains = columnResult.changed || changedDomains;
        } else if (groupedLineChecks >= maxGroupedLineChecks) {
          groupedLineBudgetExhausted = true;
        }
      } while (changedDomains && groupedLineChecks < maxGroupedLineChecks);

      if (totalRemoved) {
        groupedLinePatternRemovals += totalRemoved;
        hybridDomainPrunings += totalRemoved;
        advancedDomainChangedThisIteration = true;
      }
      const consensus = commitSharedDomainConsensus();
      if (consensus.contradiction) return finish('contradiction');
      if (includeTrace && (totalRemoved || consensus.forcedCells.length)) trace.push({
        pass: iterations,
        axis: 'row-and-column-band-pairs',
        line: null,
        groups: { rows: rowGroups.map(group => group.length), columns: columnGroups.map(group => group.length) },
        cells: consensus.forcedCells,
        forcedCells: consensus.forcedCells.length,
        removedPatterns: totalRemoved,
        completedBandPairs: completedThisPass,
        skippedBandPairsForBudget: skippedThisPass,
        groupedLineChecks: groupedLineChecks - groupedLineChecksAtStart,
        propagationCycles: cycles,
        technique: 'grouped-band-consistency',
        explanation: `Complete assignments across pairs of line bands were checked together against every crossing clue. ${totalRemoved} candidate arrangement(s) were eliminated${consensus.forcedCells.length ? `, forcing ${consensus.forcedCells.length} cell(s)` : '; no additional cell is forced yet'}.`
      });
      if (consensus.forcedCells.length) {
        deductions += consensus.forcedCells.length;
        continue;
      }
    }

    // Two-cell forcing is a bounded, deterministic proof. We examine four
    // complete cases (00, 01, 10, 11), using only ordinary line propagation
    // in each case. A value is committed only when every non-contradictory
    // case agrees on it. No single case is treated as a guess.
    if (maxForcingPairProbes > forcingPairProbes) {
      const unresolved = [];
      for (let r = 0; r < height; r++) {
        for (let c = 0; c < width; c++) {
          if (board[r][c] !== -1) continue;
          const rowCount = Math.max(1, rowCandidateCounts[r]);
          const columnCount = Math.max(1, columnCandidateCounts[c]);
          unresolved.push({ row: r, col: c, pressure: 1 / rowCount + 1 / columnCount });
        }
      }
      unresolved.sort((a, b) => b.pressure - a.pressure || a.row - b.row || a.col - b.col);
      const shortlist = unresolved.slice(0, 14);
      const pairs = [];
      for (let i = 0; i < shortlist.length; i++) {
        for (let j = i + 1; j < shortlist.length; j++) {
          const a = shortlist[i], b = shortlist[j];
          if (a.row !== b.row && a.col !== b.col) continue;
          pairs.push({ a, b, pressure: a.pressure + b.pressure + (a.row === b.row ? 0.2 : 0.1) });
        }
      }
      pairs.sort((a, b) => b.pressure - a.pressure || a.a.row - b.a.row || a.a.col - b.a.col || a.b.row - b.b.row || a.b.col - b.b.col);

      let pairForced = false;
      for (const pair of pairs) {
        if (forcingPairProbes >= maxForcingPairProbes) break;
        forcingPairProbes++;
        const viable = [];
        const rejected = [];
        for (const first of [0, 1]) {
          for (const second of [0, 1]) {
            const hypothetical = board.map(row => [...row]);
            hypothetical[pair.a.row][pair.a.col] = first;
            hypothetical[pair.b.row][pair.b.col] = second;
            const probe = solveLogically(clues, height, width, {
              initialBoard: hypothetical, includeTrace: includeProofTrails,
              allowContradictionProof: false, maxContradictionProbes: 0,
              maxForcingPairProbes: 0
            });
            const combination = { first, second };
            if (probe.status === 'contradiction') rejected.push({
              ...combination,
              conflict: probe.conflict,
              ...(includeProofTrails ? { proof: captureProofTrail(probe) } : {})
            });
            else viable.push({ ...combination, propagationSteps: probe.trace?.length || 0 });
          }
        }
        if (!viable.length) {
          lastConflict = { axis: 'pair', cells: [pair.a, pair.b], kind: 'all-forcing-pair-cases-contradict' };
          return finish('contradiction');
        }
        const firstValues = new Set(viable.map(item => item.first));
        const secondValues = new Set(viable.map(item => item.second));
        const forcedCells = [];
        if (firstValues.size === 1 && board[pair.a.row][pair.a.col] === -1) {
          const value = viable[0].first;
          board[pair.a.row][pair.a.col] = value;
          forcedCells.push({ row: pair.a.row, col: pair.a.col, value });
        }
        if (secondValues.size === 1 && board[pair.b.row][pair.b.col] === -1) {
          const value = viable[0].second;
          board[pair.b.row][pair.b.col] = value;
          forcedCells.push({ row: pair.b.row, col: pair.b.col, value });
        }
        if (forcedCells.length) {
          deductions += forcedCells.length;
          if (includeTrace) trace.push({
            pass: iterations, axis: pair.a.row === pair.b.row ? 'row-pair' : 'column-pair',
            line: pair.a.row === pair.b.row ? pair.a.row : pair.a.col,
            cells: forcedCells, forcedCells: forcedCells.length,
            pair: [pair.a, pair.b], viableCases: viable.length, rejectedCases: rejected.length,
            caseSummary: {
              tested: 4,
              viable: viable.map(item => ({ first: item.first, second: item.second, propagationSteps: item.propagationSteps })),
              rejected: rejected.map(item => ({
                first: item.first, second: item.second, conflict: item.conflict,
                ...(includeProofTrails ? { proof: item.proof } : {})
              }))
            },
            technique: 'forcing-pair-proof',
            explanation: `All four combinations of these two cells were tested. ${rejected.length} combination${rejected.length === 1 ? '' : 's'} produced a contradiction after ordinary line deductions; every remaining case agrees on the forced cell${forcedCells.length === 1 ? '' : 's'}.`
          });
          pairForced = true;
          break;
        }
      }
      if (pairForced) continue;
    }

    if (sharedLineDomains) {
      const consensus = commitSharedDomainConsensus();
      if (consensus.contradiction) return finish('contradiction');
      if (consensus.forcedCells.length) {
        deductions += consensus.forcedCells.length;
        if (includeTrace) trace.push({
          pass: iterations,
          axis: 'shared-row-and-column-domains',
          line: null,
          cells: consensus.forcedCells,
          forcedCells: consensus.forcedCells.length,
          technique: 'hybrid-domain-propagation',
          explanation: `Previously proven candidate eliminations from multiple reasoning stages combine to force ${consensus.forcedCells.length} additional cell(s).`
        });
        continue;
      }
    }
    if (advancedDomainChangedThisIteration) {
      hybridPropagationRounds++;
      // Re-run the ordered reasoning ladder against the same reduced domains.
      // Since domains only shrink, this restart is monotonic and finite.
      continue;
    }
    if (changed === 0) return finish('stalled');
  }
}

export function isLogicallySolvable(clues, height, width, options = {}) {
  return solveLogically(clues, height, width, options).solved;
}

export function countSolutions(clues, height, width, limit = 2) {
  const validClueLine = (line, lineLength) => Array.isArray(line) && line.length > 0 &&
    line.every(n => Number.isInteger(n) && n >= 0 && n <= lineLength) &&
    (line.length === 1 ? true : line.every(n => n > 0));
  if (!Number.isInteger(height) || height < 1 || height > 15 ||
      !Number.isInteger(width) || width < 1 || width > 15 ||
      !Number.isSafeInteger(limit) || limit < 1 ||
      !clues || !Array.isArray(clues.rows) || !Array.isArray(clues.columns) ||
      clues.rows.length !== height || clues.columns.length !== width ||
      !clues.rows.every(line => validClueLine(line, width)) ||
      !clues.columns.every(line => validClueLine(line, height))) return 0;

  const rowCandidates = clues.rows.map(line => lineMasks(width, line));
  if (rowCandidates.some(rows => rows.length === 0)) return 0;
  const columnPrefixes = clues.columns.map(line => {
    const masks = lineMasks(height, line);
    if (!masks.length) return null;
    return Array.from({ length: height + 1 }, (_, depth) => {
      const prefixMask = (1 << depth) - 1;
      return new Set(masks.map(mask => mask & prefixMask));
    });
  });
  if (columnPrefixes.some(prefixes => prefixes === null)) return 0;

  const activeColumnBits = Array(width).fill(0);
  let count = 0;
  function visit(row) {
    if (count >= limit) return;
    if (row === height) { count++; return; }
    const nextDepth = row + 1;
    for (const candidate of rowCandidates[row]) {
      for (let col = 0; col < width; col++) {
        if (candidate & (1 << col)) activeColumnBits[col] |= 1 << row;
      }
      let valid = true;
      for (let col = 0; col < width; col++) {
        if (!columnPrefixes[col][nextDepth].has(activeColumnBits[col])) { valid = false; break; }
      }
      if (valid) visit(nextDepth);
      for (let col = 0; col < width; col++) activeColumnBits[col] &= ~(1 << row);
      if (count >= limit) return;
    }
  }
  visit(0);
  return count;
}

export function puzzleFingerprint(solution) {
  if (!validateSolution(solution)) throw new TypeError('A valid solution is required.');
  let hash = 0xcbf29ce484222325n;
  const prime = 0x100000001b3n;
  const mask = 0xffffffffffffffffn;
  for (const row of solution) for (const value of row) {
    hash ^= BigInt(value ? 49 : 48);
    hash = (hash * prime) & mask;
  }
  return hash.toString(16).padStart(16, '0');
}

/** Deterministic size bag: each configured size appears once before a refill. */
function makeSizeSchedule(level, sizes, modeSalt = 0, journeySeed = null) {
  if (!Number.isSafeInteger(level) || level < 1 || level > 1_000_000) {
    throw new RangeError('Level must be a positive safe integer within the supported range.');
  }
  const batchIndex = Math.floor((level - 1) / EASY_LEVEL_BATCH_SIZE);
  const slot = (level - 1) % EASY_LEVEL_BATCH_SIZE;
  const batchSeed = (0x6a09e667 ^ modeSalt ^ Math.imul(batchIndex + 1, 0x9e3779b1)) >>> 0;
  const rng = typeof journeySeed === 'string'
    ? createRng(`${journeySeed}:size-bag:${modeSalt}:${batchIndex}`)
    : createRng(batchSeed);
  const schedule = [];
  while (schedule.length < EASY_LEVEL_BATCH_SIZE) {
    const bag = [...sizes];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    schedule.push(...bag.slice(0, EASY_LEVEL_BATCH_SIZE - schedule.length));
  }
  return schedule[slot];
}

const MODE_SALTS = Object.freeze({ easy: 0x13579bdf, normal: 0x2468ace0, hard: 0x10293847 });

export function getGridSizeForLevel(level, difficulty = 'easy', journeySeed = null) {
  if (!DIFFICULTIES.includes(difficulty)) throw new RangeError('Difficulty must be easy, normal, or hard.');
  if (journeySeed !== null && !isValidSeed(journeySeed)) throw new TypeError('journeySeed must be a valid saved seed.');
  return makeSizeSchedule(level, DIFFICULTY_GRID_SIZES[difficulty], MODE_SALTS[difficulty], journeySeed);
}

/** Reproduces the pre-v40 Easy schedule only to resume existing unfinished saves safely. */
export function getLegacyEasyGridSizeForLevel(level) {
  return makeSizeSchedule(level, LEGACY_EASY_GRID_SIZES, 0);
}

export function getPointsForGridSize(size) {
  if (!Number.isInteger(size) || size < 1 || size > 15) {
    throw new RangeError('Grid size must be an integer from 1 to 15.');
  }
  return size * 30;
}


function inspectSolutionShape(solution, minimumRunCount = 12) {
  const clues = calculateClues(solution);
  if (!clues.rows.every(clue => clue[0] !== 0) ||
      !clues.columns.every(clue => clue[0] !== 0)) return null;
  const totalCells = solution.length * solution[0].length;
  let filledCells = 0;
  const rowPatterns = new Set();
  for (const row of solution) {
    let pattern = '';
    for (const filled of row) {
      if (filled) filledCells++;
      pattern += filled ? '1' : '0';
    }
    rowPatterns.add(pattern);
  }
  const columnPatterns = new Set(clues.columns.map(clue => clue.join(',')));
  const runCount = [...clues.rows, ...clues.columns].reduce(
    (sum, clue) => sum + (clue[0] === 0 ? 0 : clue.length), 0
  );
  const density = filledCells / totalCells;
  const valid = density >= 0.28 && density <= 0.60 &&
    rowPatterns.size >= 3 && columnPatterns.size >= 3 && runCount >= minimumRunCount;
  return valid ? clues : null;
}

function generatePuzzleAtSize({ level, seed, size, difficulty, maxAttempts, avoidFingerprints, avoidVisualPatterns = [], exactAttempt = null, allowLegacyRestore = false, diagnostics = null, minimumRunCount = Math.min(12, size * 2), maxContradictionProbes = 16, maxForcingPairProbes = 0, maxLinePatternProbes = 0, maxLinePatternDepth = 0, maxPairedLineChecks = 0, maxThreeLineChecks = 0, maxFourLineChecks = 0, maxFiveLineChecks = 0, maxGroupedLineChecks = 0, includeSolverTrace = false }) {
  if (!Number.isSafeInteger(level) || level < 1 || level > 1_000_000) {
    throw new RangeError('Level must be a positive safe integer within the supported range.');
  }
  if (!isValidSeed(seed)) throw new TypeError('Seed must be a safe integer or a valid string.');
  if (!Number.isSafeInteger(maxAttempts) || maxAttempts < 1 || maxAttempts > 10_000) {
    throw new RangeError('maxAttempts must be an integer from 1 to 10000.');
  }
  if (!Number.isInteger(size) || size < 5 || size > 15) throw new RangeError('Grid size must be between 5 and 15.');
  if (!Number.isSafeInteger(maxContradictionProbes) || maxContradictionProbes < 0 || maxContradictionProbes > 64) {
    throw new RangeError('maxContradictionProbes must be an integer from 0 to 64.');
  }
  if (!Number.isSafeInteger(maxForcingPairProbes) || maxForcingPairProbes < 0 || maxForcingPairProbes > 12) {
    throw new RangeError('maxForcingPairProbes must be an integer from 0 to 12.');
  }
  if (!Number.isSafeInteger(maxLinePatternProbes) || maxLinePatternProbes < 0 || maxLinePatternProbes > 48) {
    throw new RangeError('maxLinePatternProbes must be an integer from 0 to 48.');
  }
  if (!Number.isSafeInteger(maxLinePatternDepth) || maxLinePatternDepth < 0 || maxLinePatternDepth > 2) {
    throw new RangeError('maxLinePatternDepth must be an integer from 0 to 2.');
  }
  if (!Number.isSafeInteger(maxThreeLineChecks) || maxThreeLineChecks < 0 || maxThreeLineChecks > 50000) {
    throw new RangeError('maxThreeLineChecks must be an integer from 0 to 50000.');
  }
  if (!Number.isSafeInteger(maxFourLineChecks) || maxFourLineChecks < 0 || maxFourLineChecks > 50000) {
    throw new RangeError('maxFourLineChecks must be an integer from 0 to 50000.');
  }
  if (!Number.isSafeInteger(maxFiveLineChecks) || maxFiveLineChecks < 0 || maxFiveLineChecks > 50000) {
    throw new RangeError('maxFiveLineChecks must be an integer from 0 to 50000.');
  }
  if (!Number.isSafeInteger(maxGroupedLineChecks) || maxGroupedLineChecks < 0 || maxGroupedLineChecks > 50000) {
    throw new RangeError('maxGroupedLineChecks must be an integer from 0 to 50000.');
  }
  if (!Array.isArray(avoidFingerprints) || avoidFingerprints.some(value => typeof value !== 'string')) {
    throw new TypeError('avoidFingerprints must be an array of strings.');
  }
  if (!Array.isArray(avoidVisualPatterns) || avoidVisualPatterns.some(value => typeof value !== 'string')) {
    throw new TypeError('avoidVisualPatterns must be an array of strings.');
  }
  if (exactAttempt !== null && (!Number.isSafeInteger(exactAttempt) || exactAttempt < 0 || exactAttempt >= maxAttempts)) {
    throw new RangeError('exactAttempt must be a zero-based attempt index within maxAttempts.');
  }
  const recent = new Set(avoidFingerprints);
  const rng = createRng(seed);
  const minDensity = 0.28;
  const maxDensity = 0.60;
  const now = () => globalThis.performance?.now?.() ?? Date.now();
  const validationMetrics = {
    prefilterRejects: 0, visualRepeatRejects: 0, logicalChecks: 0, logicalRejects: 0,
    uniquenessChecks: 0, uniquenessRejects: 0,
    totalLogicalMs: 0, totalUniquenessMs: 0, maxCandidateValidationMs: 0, totalContradictionProbes: 0, totalThreeLineChecks: 0, totalThreeLinePatternRemovals: 0, totalFourLineChecks: 0, totalFourLinePatternRemovals: 0, totalFiveLineChecks: 0, totalFiveLinePatternRemovals: 0, totalGroupedLineChecks: 0, totalGroupedLinePatternRemovals: 0, totalGroupedBandPairsCompleted: 0, totalGroupedBandPairsSkippedForBudget: 0, totalPairedLineChecks: 0, totalPairedLinePatternRemovals: 0
  };

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const density = minDensity + rng() * (maxDensity - minDensity);
    const solution = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => rng() < density)
    );
    // Replay/resume pins the exact accepted PRNG attempt. Earlier attempts are
    // still consumed so the stream is identical, but they are not candidates.
    if (exactAttempt !== null && attempt !== exactAttempt) continue;
    const clues = inspectSolutionShape(solution, minimumRunCount);
    if (!clues) {
      validationMetrics.prefilterRejects++;
      continue;
    }
    const fingerprint = puzzleFingerprint(solution);
    if (recent.has(fingerprint)) {
      validationMetrics.prefilterRejects++;
      continue;
    }
    const visualSignature = createVisualSignature(solution);
    if (exactAttempt === null && isVisualNearDuplicate(solution, avoidVisualPatterns)) {
      validationMetrics.prefilterRejects++;
      validationMetrics.visualRepeatRejects++;
      continue;
    }
    // Run deterministic propagation first: it is cheap and rejects candidates
    // that would require guessing before the more expensive uniqueness search.
    // The opt-in exact-attempt fallback exists only to resume a puzzle already
    // saved by older releases; it never applies to fresh puzzle generation.
    const logicalStarted = now();
    const logicalResult = solveLogically(clues, size, size, {
      allowContradictionProof: true,
      maxContradictionProbes,
      maxForcingPairProbes,
      maxLinePatternProbes,
      maxLinePatternDepth,
      maxPairedLineChecks,
      maxThreeLineChecks,
      maxFourLineChecks,
      maxFiveLineChecks,
      maxGroupedLineChecks,
      includeTrace: includeSolverTrace
    });
    const logicallySolvable = logicalResult.solved;
    const logicalMs = now() - logicalStarted;
    validationMetrics.totalContradictionProbes += logicalResult.contradictionProbes || 0;
    validationMetrics.totalThreeLineChecks += logicalResult.threeLineChecks || 0;
    validationMetrics.totalThreeLinePatternRemovals += logicalResult.threeLinePatternRemovals || 0;
    validationMetrics.totalFourLineChecks += logicalResult.fourLineChecks || 0;
    validationMetrics.totalFourLinePatternRemovals += logicalResult.fourLinePatternRemovals || 0;
    validationMetrics.totalFiveLineChecks += logicalResult.fiveLineChecks || 0;
    validationMetrics.totalFiveLinePatternRemovals += logicalResult.fiveLinePatternRemovals || 0;
    validationMetrics.totalGroupedLineChecks += logicalResult.groupedLineChecks || 0;
    validationMetrics.totalGroupedLinePatternRemovals += logicalResult.groupedLinePatternRemovals || 0;
    validationMetrics.totalGroupedBandPairsCompleted += logicalResult.groupedBandPairsCompleted || 0;
    validationMetrics.totalGroupedBandPairsSkippedForBudget += logicalResult.groupedBandPairsSkippedForBudget || 0;
    validationMetrics.totalPairedLineChecks += logicalResult.pairedLineChecks || 0;
    validationMetrics.totalPairedLinePatternRemovals += logicalResult.pairedLinePatternRemovals || 0;
    validationMetrics.logicalChecks++;
    validationMetrics.totalLogicalMs += logicalMs;
    validationMetrics.maxCandidateValidationMs = Math.max(validationMetrics.maxCandidateValidationMs, logicalMs);
    if (!logicallySolvable) validationMetrics.logicalRejects++;
    if (!logicallySolvable && !(allowLegacyRestore && exactAttempt !== null)) continue;
    const uniquenessStarted = now();
    const uniqueSolutionCount = countSolutions(clues, size, size, 2);
    const uniquenessMs = now() - uniquenessStarted;
    validationMetrics.uniquenessChecks++;
    validationMetrics.totalUniquenessMs += uniquenessMs;
    validationMetrics.maxCandidateValidationMs = Math.max(validationMetrics.maxCandidateValidationMs, logicalMs + uniquenessMs);
    if (uniqueSolutionCount === 1) {
      // The exact solver result that validated this candidate already includes
      // the trace when the adaptive analyser requested it. Reuse that result
      // rather than running another complete solve for every accepted puzzle.
      if (diagnostics && typeof diagnostics === 'object') Object.assign(diagnostics, {
        ...validationMetrics,
        totalValidationMs: validationMetrics.totalLogicalMs + validationMetrics.totalUniquenessMs,
        ...(includeSolverTrace ? { solverResult: logicalResult } : {})
      });
      return {
        id: `${difficulty}-${level}-${typeof seed === 'string' ? seed : Number(seed) >>> 0}-${attempt}`,
        seed,
        level,
        difficulty,
        width: size,
        height: size,
        points: getPointsForGridSize(size),
        clues,
        solution,
        fingerprint,
        visualSignature,
        attempts: attempt + 1,
        restoredLegacyUnsolvable: !logicallySolvable
      };
    }
    validationMetrics.uniquenessRejects++;
  }
  throw new Error(`Could not generate a fresh unique ${difficulty} puzzle at ${size}x${size} after ${maxAttempts} attempts; try another seed or clear the recent-fingerprint window.`);
}

export function generatePuzzle({ difficulty = 'easy', level = 1, seed = Date.now(), journeySeed = null, size = null, maxAttempts = 500, avoidFingerprints = [], avoidVisualPatterns = [], exactAttempt = null, allowLegacyRestore = false, diagnostics = null, maxContradictionProbes = 16, maxForcingPairProbes = 0, maxLinePatternProbes = 0, maxLinePatternDepth = 0, maxPairedLineChecks = 0, maxThreeLineChecks = 0, maxFourLineChecks = 0, maxFiveLineChecks = 0, maxGroupedLineChecks = 0, includeSolverTrace = false } = {}) {
  if (!DIFFICULTIES.includes(difficulty)) throw new RangeError('Difficulty must be easy, normal, or hard.');
  if (journeySeed !== null && !isValidSeed(journeySeed)) throw new TypeError('journeySeed must be a valid saved seed.');
  const selectedSize = size === null ? getGridSizeForLevel(level, difficulty, journeySeed) : size;
  if (!Number.isInteger(selectedSize) || selectedSize < 5 || selectedSize > 15) {
    throw new RangeError(`Adaptive grid size must be between 5 and 15; received ${selectedSize}.`);
  }
  return generatePuzzleAtSize({ level, seed, size: selectedSize, difficulty, maxAttempts, avoidFingerprints, avoidVisualPatterns, exactAttempt, allowLegacyRestore, diagnostics, maxContradictionProbes, maxForcingPairProbes, maxLinePatternProbes, maxLinePatternDepth, maxPairedLineChecks, maxThreeLineChecks, maxFourLineChecks, maxFiveLineChecks, maxGroupedLineChecks, includeSolverTrace });
}


/** Compatibility entry point retained for older imports and tests. */
export function generateEasyPuzzle(options = {}) {
  return generatePuzzle({ ...options, difficulty: 'easy' });
}

/** Legacy generation is used only to resume a v4 Easy save's unfinished puzzle. */
export function generateLegacyEasyPuzzle({ level = 1, seed = Date.now(), size: savedSize = null, maxAttempts = 500, avoidFingerprints = [], avoidVisualPatterns = [], exactAttempt = null, allowLegacyRestore = false, diagnostics = null, maxContradictionProbes = 16 } = {}) {
  const size = savedSize === null ? getLegacyEasyGridSizeForLevel(level) : savedSize;
  return generatePuzzleAtSize({ level, seed, size, difficulty: 'easy', maxAttempts, avoidFingerprints, avoidVisualPatterns, exactAttempt, allowLegacyRestore, diagnostics, minimumRunCount: 12, maxContradictionProbes });
}

export function isSolved(current, solution) {
  return validateSolution(current) && validateSolution(solution) &&
    current.length === solution.length && current.every((row, r) =>
      row.every((value, c) => value === solution[r][c])
    );
}
