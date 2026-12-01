/**
 * NonoDream solution-pattern-repeat detection.
 *
 * Signatures are compact, deterministic bitmaps canonicalised across the eight
 * rotations/reflections of a square solution grid. This prevents a mirrored or rotated
 * replay from slipping through as a new solution pattern. A conservative Hamming
 * distance guard also rejects extremely close lookalikes on grids >= 8x8.
 * It deliberately does not attempt object or subject recognition.
 */

const MIN_GRID_SIZE = 5;
const MAX_GRID_SIZE = 15;

function validateSquareSolution(solution) {
  if (!Array.isArray(solution) || solution.length < MIN_GRID_SIZE || solution.length > MAX_GRID_SIZE) return false;
  const size = solution.length;
  return solution.every(row => Array.isArray(row) && row.length === size && row.every(cell => typeof cell === 'boolean'));
}

function rotateClockwise(matrix) {
  const size = matrix.length;
  return Array.from({ length: size }, (_, row) =>
    Array.from({ length: size }, (_, col) => matrix[size - 1 - col][row])
  );
}

function matrixBits(matrix) {
  return matrix.map(row => row.map(cell => cell ? '1' : '0').join('')).join('');
}

export function getVisualTransformBits(solution) {
  if (!validateSquareSolution(solution)) throw new TypeError('A valid 5x5 through 15x15 square solution is required.');
  const variants = [];
  for (const mirrored of [false, true]) {
    let matrix = solution.map(row => mirrored ? [...row].reverse() : [...row]);
    for (let rotation = 0; rotation < 4; rotation++) {
      variants.push(matrixBits(matrix));
      matrix = rotateClockwise(matrix);
    }
  }
  return variants;
}

export function createVisualSignature(solution) {
  const variants = getVisualTransformBits(solution);
  const canonical = variants.sort()[0];
  return `${solution.length}:${canonical}`;
}

export function parseVisualSignature(signature) {
  if (typeof signature !== 'string') return null;
  const separator = signature.indexOf(':');
  if (separator < 1) return null;
  const size = Number(signature.slice(0, separator));
  const bits = signature.slice(separator + 1);
  if (!Number.isInteger(size) || size < MIN_GRID_SIZE || size > MAX_GRID_SIZE ||
      bits.length !== size * size || !/^[01]+$/.test(bits)) return null;
  return { size, bits };
}

function hammingDistance(left, right) {
  if (left.length !== right.length) return Number.POSITIVE_INFINITY;
  let distance = 0;
  for (let index = 0; index < left.length; index++) {
    if (left[index] !== right[index]) distance++;
  }
  return distance;
}

/** Minimum normalised bitmap distance from a pattern to recent signatures. */
export function getVisualNovelty(solution, recentSignatures = []) {
  const variants = getVisualTransformBits(solution);
  const size = solution.length;
  const total = size * size;
  let minimumDistance = total;
  let compared = 0;

  for (const rawSignature of recentSignatures) {
    const prior = parseVisualSignature(rawSignature);
    if (!prior || prior.size !== size) continue;
    compared++;
    for (const variant of variants) {
      minimumDistance = Math.min(minimumDistance, hammingDistance(variant, prior.bits));
      if (minimumDistance === 0) break;
    }
    if (minimumDistance === 0) break;
  }

  return Object.freeze({
    novelty: compared ? Number((minimumDistance / total).toFixed(4)) : 1,
    minimumDistance: compared ? minimumDistance : null,
    comparisons: compared,
    comparedGridSize: size
  });
}

/**
 * Reject exact rotational/reflection duplicates at every supported size.
 * For grids >= 8, also reject only extremely close solution-pattern neighbours (within
 * 4% of cells, rounded down with a two-cell minimum). Small grids rely on the
 * eight-way exact symmetry guard to avoid starving the generator's search.
 */
export function isVisualNearDuplicate(solution, recentSignatures = []) {
  if (!Array.isArray(recentSignatures) || recentSignatures.length === 0) return false;
  const result = getVisualNovelty(solution, recentSignatures);
  if (result.minimumDistance === null) return false;
  if (result.minimumDistance === 0) return true;
  if (solution.length < 8) return false;
  const threshold = Math.max(2, Math.floor(solution.length * solution.length * 0.04));
  return result.minimumDistance <= threshold;
}

export function normaliseVisualSignatureHistory(signatures, limit = 32) {
  if (!Array.isArray(signatures) || !Number.isSafeInteger(limit) || limit < 1) return [];
  const seen = new Set();
  const valid = [];
  for (const raw of signatures) {
    if (!parseVisualSignature(raw) || seen.has(raw)) continue;
    seen.add(raw);
    valid.push(raw);
  }
  return valid.slice(-limit);
}
