/**
 * NonoDream clue-rhythm diversity.
 *
 * This module compares only the abstract row/column clue structure. It does
 * not inspect or classify pictures, objects, themes or external artwork.
 * Features are normalised by line length and aggregated over rows + columns,
 * so the comparison is rotation/transpose invariant and can compare sizes.
 * The score is descriptive and is used only as a late candidate tie-breaker;
 * it never rejects a valid puzzle or changes its logical difficulty.
 */

const MIN_SIZE = 5;
const MAX_SIZE = 15;
const FEATURE_COUNT = 34;
const SCALE = 1000;

function validClues(clues, height, width) {
  if (!Number.isInteger(height) || !Number.isInteger(width) ||
      height < MIN_SIZE || height > MAX_SIZE || width !== height ||
      !clues || !Array.isArray(clues.rows) || !Array.isArray(clues.columns) ||
      clues.rows.length !== height || clues.columns.length !== width) return false;
  const validLine = (line, length) => Array.isArray(line) && line.length > 0 &&
    line.every(value => Number.isInteger(value) && value >= 0 && value <= length) &&
    (line.length === 1 ? true : line.every(value => value > 0));
  return clues.rows.every(line => validLine(line, width)) &&
    clues.columns.every(line => validLine(line, height));
}

const ratio = (numerator, denominator) => denominator ? numerator / denominator : 0;
const quantise = value => Math.max(0, Math.min(SCALE, Math.round(value * SCALE)));

function buildFeatureVector(clues, height, width) {
  const lines = [
    ...clues.rows.map(runs => ({ runs, length: width })),
    ...clues.columns.map(runs => ({ runs, length: height }))
  ];
  const lineCount = lines.length;
  let emptyLines = 0, oneRunLines = 0, twoRunLines = 0, threeRunLines = 0, fourPlusRunLines = 0;
  let fillRatioTotal = 0, longestRatioTotal = 0, shortestRatioTotal = 0, runCountRatioTotal = 0;
  let nonEmptyLines = 0, totalRuns = 0, singletonRuns = 0, twoCellRuns = 0;
  let shortRuns = 0, mediumRuns = 0, longRuns = 0, runLengthVarianceTotal = 0;
  const lineFillBins = Array(6).fill(0);
  const runLengthBins = Array(8).fill(0);
  let smallerEndRunRatioTotal = 0, largerEndRunRatioTotal = 0, adjacentRunDeltaTotal = 0;
  let sequenceLines = 0, monotonicSequenceLines = 0;

  for (const { runs, length } of lines) {
    const empty = runs.length === 1 && runs[0] === 0;
    if (empty) { emptyLines++; lineFillBins[0]++; continue; }
    nonEmptyLines++;
    const sum = runs.reduce((total, value) => total + value, 0);
    const min = Math.min(...runs);
    const max = Math.max(...runs);
    const count = runs.length;
    if (count === 1) oneRunLines++;
    else if (count === 2) twoRunLines++;
    else if (count === 3) threeRunLines++;
    else fourPlusRunLines++;
    const lineFillRatio = ratio(sum, length);
    fillRatioTotal += lineFillRatio;
    lineFillBins[Math.min(5, Math.max(1, Math.ceil(lineFillRatio * 5)))]++;
    longestRatioTotal += ratio(max, length);
    shortestRatioTotal += ratio(min, length);
    runCountRatioTotal += ratio(count, Math.ceil(length / 2));
    totalRuns += count;
    const firstEndRatio = ratio(runs[0], length);
    const lastEndRatio = ratio(runs[runs.length - 1], length);
    smallerEndRunRatioTotal += Math.min(firstEndRatio, lastEndRatio);
    largerEndRunRatioTotal += Math.max(firstEndRatio, lastEndRatio);
    if (runs.length > 1) {
      sequenceLines++;
      let ascending = true, descending = true;
      for (let index = 1; index < runs.length; index++) {
        adjacentRunDeltaTotal += ratio(Math.abs(runs[index] - runs[index - 1]), length);
        if (runs[index] < runs[index - 1]) ascending = false;
        if (runs[index] > runs[index - 1]) descending = false;
      }
      if (ascending || descending) monotonicSequenceLines++;
    }
    for (const run of runs) {
      const runRatioForBin = ratio(run, length);
      runLengthBins[Math.min(7, Math.floor(runRatioForBin * 8))]++;
      if (run === 1) singletonRuns++;
      if (run === 2) twoCellRuns++;
      const runRatio = ratio(run, length);
      if (runRatio < 0.2) shortRuns++;
      else if (runRatio < 0.5) mediumRuns++;
      else longRuns++;
    }
    const mean = ratio(sum, count);
    const variance = runs.reduce((total, run) => total + ((run - mean) / length) ** 2, 0) / count;
    runLengthVarianceTotal += variance;
  }

  const features = [
    ratio(emptyLines, lineCount),
    ratio(oneRunLines, lineCount),
    ratio(twoRunLines, lineCount),
    ratio(threeRunLines, lineCount),
    ratio(fourPlusRunLines, lineCount),
    ratio(fillRatioTotal, nonEmptyLines),
    ratio(longestRatioTotal, nonEmptyLines),
    ratio(shortestRatioTotal, nonEmptyLines),
    ratio(runCountRatioTotal, nonEmptyLines),
    ratio(singletonRuns, totalRuns),
    ratio(twoCellRuns, totalRuns),
    ratio(shortRuns, totalRuns),
    ratio(mediumRuns, totalRuns),
    ratio(longRuns, totalRuns),
    ratio(runLengthVarianceTotal, nonEmptyLines) * 4,
    ratio(totalRuns, lineCount * 4),
    ...lineFillBins.map(count => ratio(count, lineCount)),
    ...runLengthBins.map(count => ratio(count, totalRuns)),
    ratio(smallerEndRunRatioTotal, nonEmptyLines),
    ratio(largerEndRunRatioTotal, nonEmptyLines),
    ratio(adjacentRunDeltaTotal, Math.max(1, totalRuns - nonEmptyLines)),
    ratio(monotonicSequenceLines, sequenceLines)
  ];
  return features.map(quantise);
}

function buildLinePatternTokens(clues, height, width) {
  const tokens = [];
  const allLines = [
    ...clues.rows.map(runs => ({ runs, length: width })),
    ...clues.columns.map(runs => ({ runs, length: height }))
  ];
  for (const { runs, length } of allLines) {
    if (runs.length === 1 && runs[0] === 0) {
      tokens.push('0');
      continue;
    }
    // Quantise each run as a fraction of its line length. Canonicalising each
    // clue sequence against its reversal makes the multiset orientation-safe.
    const values = runs.map(run => Math.max(1, Math.min(20, Math.round((run / length) * 20))));
    const forward = values.join('-');
    const reverse = [...values].reverse().join('-');
    tokens.push(`${values.length}:${forward < reverse ? forward : reverse}`);
  }
  return tokens.sort();
}

export function createCluePatternSignature(clues, height, width) {
  if (!validClues(clues, height, width)) throw new TypeError('Valid square Nonogram clues from 5x5 through 15x15 are required.');
  const features = buildFeatureVector(clues, height, width).join('.');
  const tokens = buildLinePatternTokens(clues, height, width);
  const counts = new Map();
  for (const token of tokens) counts.set(token, (counts.get(token) || 0) + 1);
  const encodedTokens = [...counts.entries()].sort(([a], [b]) => a.localeCompare(b))
    .map(([token, count]) => `${token}=${count}`).join(',');
  return `c2:${features}:${encodedTokens}`;
}

export function parseCluePatternSignature(signature) {
  if (typeof signature !== 'string') return null;
  const version = signature.startsWith('c2:') ? 2 : signature.startsWith('c1:') ? 1 : 0;
  if (!version) return null;
  const body = signature.slice(3);
  const separator = body.indexOf(':');
  const featureText = separator < 0 ? body : body.slice(0, separator);
  const tokenText = separator < 0 ? '' : body.slice(separator + 1);
  const raw = featureText.split('.');
  if (raw.length !== FEATURE_COUNT || raw.some(value => !/^\d{1,4}$/.test(value))) return null;
  const features = raw.map(Number);
  if (features.some(value => value < 0 || value > SCALE)) return null;
  const tokens = new Map();
  if (version === 2 && tokenText) {
    for (const item of tokenText.split(',')) {
      const match = item.match(/^(0|[1-8]:(?:[1-9]|1\d|20)(?:-(?:[1-9]|1\d|20)){0,7})=(\d{1,2})$/);
      if (!match || Number(match[2]) < 1 || Number(match[2]) > 30 || tokens.has(match[1])) return null;
      tokens.set(match[1], Number(match[2]));
    }
  } else if (version === 2 && !tokenText) {
    return null;
  }
  return { version, features, tokens };
}

function featureDistance(left, right) {
  let sum = 0;
  for (let index = 0; index < FEATURE_COUNT; index++) sum += Math.abs(left[index] - right[index]);
  return sum / (FEATURE_COUNT * SCALE);
}

function tokenNovelty(leftTokens, rightTokens) {
  let intersection = 0, union = 0;
  const allKeys = new Set([...leftTokens.keys(), ...rightTokens.keys()]);
  for (const key of allKeys) {
    const left = leftTokens.get(key) || 0;
    const right = rightTokens.get(key) || 0;
    intersection += Math.min(left, right);
    union += Math.max(left, right);
  }
  return union ? 1 - intersection / union : 0;
}

export function getCluePatternNovelty(clues, height, width, recentSignatures = []) {
  if (!Array.isArray(recentSignatures) || recentSignatures.some(value => typeof value !== 'string')) {
    throw new TypeError('Recent clue-pattern history must be an array of strings.');
  }
  const signature = createCluePatternSignature(clues, height, width);
  const current = parseCluePatternSignature(signature);
  let minimumDistance = 1;
  let comparisons = 0;
  for (const raw of recentSignatures) {
    const prior = parseCluePatternSignature(raw);
    if (!prior) continue;
    comparisons++;
    const features = featureDistance(current.features, prior.features);
    const tokens = prior.version === 2
      ? tokenNovelty(current.tokens, prior.tokens)
      : features;
    // Aggregate clue statistics provide smooth cross-size comparison; the
    // line-pattern multiset contributes order-aware structural detail.
    const distance = prior.version === 2 ? (features * 0.55 + tokens * 0.45) : features;
    minimumDistance = Math.min(minimumDistance, distance);
  }
  return Object.freeze({
    signature,
    novelty: comparisons ? Number(minimumDistance.toFixed(4)) : 1,
    minimumDistance: comparisons ? Number(minimumDistance.toFixed(4)) : null,
    comparisons
  });
}

export function normaliseCluePatternHistory(signatures, limit = 32) {
  if (!Array.isArray(signatures) || !Number.isSafeInteger(limit) || limit < 1) return [];
  const seen = new Set();
  const valid = [];
  for (const signature of signatures) {
    if (!parseCluePatternSignature(signature) || seen.has(signature)) continue;
    seen.add(signature);
    valid.push(signature);
  }
  return valid.slice(-limit);
}
