/**
 * NonoDream v1.6 engine-relative difficulty reference.
 *
 * Quantiles come from 40 deterministic, unique, logic-solvable generated puzzles
 * per square size (5x5..15x15). This normalises reasoning work within a size;
 * it is NOT a human difficulty calibration and must not be described as one.
 */
export const DIFFICULTY_CALIBRATION_VERSION = 'engine-reference-40-per-size-v1.21.0';
const QUANTILE_POINTS = Object.freeze([0.05, 0.10, 0.20, 0.30, 0.40, 0.50, 0.60, 0.70, 0.80, 0.90, 0.95]);
const REFERENCES = Object.freeze({
  5: [7.840, 8.103, 8.150, 8.283, 8.449, 8.497, 8.625, 8.878, 9.853, 10.138, 12.526],
  6: [8.465, 8.692, 9.000, 9.142, 9.712, 9.948, 10.669, 10.950, 11.345, 12.659, 13.754],
  7: [9.963, 10.218, 11.115, 11.573, 12.090, 12.351, 12.564, 12.970, 13.700, 14.197, 14.563],
  8: [11.574, 12.065, 12.833, 13.119, 13.635, 13.914, 14.083, 14.808, 15.492, 16.178, 16.425],
  9: [13.265, 13.536, 13.859, 14.521, 15.286, 15.847, 16.353, 17.254, 18.768, 19.981, 25.076],
  10: [13.877, 15.022, 15.771, 16.172, 16.499, 17.195, 18.179, 19.407, 21.144, 32.347, 43.242],
  11: [16.815, 17.173, 17.786, 18.146, 18.442, 18.984, 19.531, 20.248, 21.017, 22.693, 33.775],
  12: [17.890, 18.699, 19.797, 20.408, 21.339, 21.853, 22.713, 23.751, 26.124, 29.442, 40.641],
  13: [19.403, 19.823, 20.929, 21.252, 22.150, 22.746, 23.204, 24.026, 25.800, 26.704, 38.623],
  14: [20.672, 21.126, 22.126, 23.221, 25.010, 26.393, 26.994, 29.877, 40.707, 54.924, 70.660],
  15: [21.663, 24.343, 24.799, 25.695, 26.815, 27.231, 28.588, 29.115, 30.845, 43.514, 51.783],
});

export function getEngineRelativeDifficultyPercentile(size, reasoningScore) {
  const reference = REFERENCES[size];
  if (!reference || !Number.isFinite(reasoningScore)) return null;
  if (reasoningScore < reference[0]) return 0.025;
  if (reasoningScore > reference.at(-1)) return 0.975;
  for (let index = 1; index < reference.length; index++) {
    const upper = reference[index];
    if (reasoningScore <= upper) {
      const lower = reference[index - 1];
      const lowP = QUANTILE_POINTS[index - 1];
      const highP = QUANTILE_POINTS[index];
      if (upper <= lower) return Number(((lowP + highP) / 2).toFixed(4));
      const ratio = (reasoningScore - lower) / (upper - lower);
      return Number((lowP + ratio * (highP - lowP)).toFixed(4));
    }
  }
  return 0.975;
}

export function getDifficultyCalibrationSummary() {
  return Object.freeze({
    version: DIFFICULTY_CALIBRATION_VERSION,
    sampleCountPerSize: 40,
    sizes: Object.freeze(Object.keys(REFERENCES).map(Number)),
    humanCalibrated: false
  });
}
