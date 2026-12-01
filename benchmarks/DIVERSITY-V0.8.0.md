# NonoDream v0.8.0 · Long-journey solution-pattern diversity benchmark

**Date:** 2026-11-21  
**Runtime:** Node.js v22.16.0, linux/x64  
**Samples:** 12 sequential puzzles per grid size  
**Total:** 132 generated puzzles across 5×5 through 15×15

## What was tested

For each size, the benchmark generated a sequential journey. Each new puzzle received the previous 32 solution-pattern signatures for that same size. Every generated candidate still passed the existing exact-one-solution validation and the currently enabled deterministic human-logic solver.

The diversity guard compares the candidate against all eight rotations and reflections of each remembered image. It rejects exact symmetry-equivalent repeats at every supported size. For grids 8×8 and larger it also rejects extremely close images with a Hamming distance of no more than `max(2, floor(size² × 0.04))` cells. On 5×5, 6×6 and 7×7, it uses exact symmetry-repeat detection only, to avoid over-filtering the small solution space.

The benchmark uses one new-player reasoning profile and one candidate per puzzle to isolate sequential diversity and generation overhead. It is not directly comparable to the v0.7 three-candidate adaptive-batch benchmark.

## Results

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-image novelty | Minimum distance (cells) | Mean generation | Maximum generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 1.223 ms | 3.453 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 1.087 ms | 2.619 ms |
| 7×7 | 12/12 | 0 | 0 | 0.410 | 15 | 1.101 ms | 2.398 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.428 ms | 4.047 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 1.696 ms | 3.055 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 4.228 ms | 8.887 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 7.385 ms | 25.413 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 4.156 ms | 8.355 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 10.252 ms | 22.709 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 14.208 ms | 32.907 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 39.328 ms | 80.077 ms |

**Total: 132/132 puzzles generated, zero generation failures, zero exact repeats and zero near-repeat violations.**

## Interpretation and limits

- This validates the implementation against exact repeats and near-identical binary images over a 12-puzzle journey at each size.
- It does not prove object/theme recognition. Different binary pictures can still share a visual theme, object-like silhouette or clue rhythm. The engine currently has no image-understanding or human motif classifier.
- The near-repeat threshold is intentionally conservative. It prevents almost-identical images, not all patterns that a human might consider similar.
- The remembered window is 32 signatures in local progress. It is not a permanent catalogue of every past puzzle.
- Timings are Node.js desktop diagnostics, not browser, Android or iOS performance claims.
- Small grids rely on exact rotational/reflection duplicate prevention rather than near-duplicate rejection, because a broad distance threshold could over-filter the limited 5×5 to 7×7 pattern space.

## Reproduction

```bash
npm run bench:diversity
```

Change the sample count with `SAMPLES=30 npm run bench:diversity` (3–100 samples per grid size).
