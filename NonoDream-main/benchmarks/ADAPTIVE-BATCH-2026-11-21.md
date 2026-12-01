# Adaptive three-candidate generation smoke benchmark

Date: 2026-11-21

Environment: Node.js 22.16.0 in the development container. These are desktop-like local timings, not Android measurements.

Each sample generated three separately seeded candidates at one grid size, ran the current difficulty analyser on each, ranked them for a Bayesian mastery of 0.72, and selected the target percentile. The generator now includes a bounded single-cell contradiction proof in addition to line-consensus deductions. Six deterministic seed samples were run per size, using up to 1,500 generator attempts per candidate.

| Grid | Successful samples | Failures | Mean batch time | Median | Slowest | Mean score spread |
|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 6 | 0 | 2.71 ms | 3.13 ms | 5.27 ms | 1.070 |
| 8×8 | 6 | 0 | 4.08 ms | 5.10 ms | 6.59 ms | 10.157 |
| 11×11 | 6 | 0 | 25.74 ms | 26.89 ms | 49.62 ms | 4.505 |
| 13×13 | 6 | 0 | 87.60 ms | 88.15 ms | 121.24 ms | 20.908 |
| 14×14 | 6 | 0 | 181.21 ms | 173.88 ms | 291.48 ms | 7.404 |
| 15×15 | 6 | 0 | 511.07 ms | 555.13 ms | 820.39 ms | 8.273 |

## Interpretation

- All 36 adaptive candidate batches completed without generation failure in this run.
- The observed 15×15 mean was about 511 ms for a three-candidate batch in this environment. A high 15×15 variance is expected because both proof attempts and exact uniqueness validation depend on each candidate's clue structure.
- Background generation through the Web Worker is therefore important, especially at the largest sizes. The app retains a synchronous fallback, which still needs mobile profiling and may take noticeably longer on slower devices.
- The candidate score spread was non-zero in all sampled cases, giving the percentile selector something to rank in this sample set.
- A non-zero engineering-score spread does **not** prove that humans perceive the selected candidates as meaningfully different in difficulty.
- These measurements do not establish worst-case latency, mobile performance, memory use, or difficulty calibration.

## Next benchmark requirements

- Repeat with a larger seed set and include difficult/rejected seeds.
- Profile on a mid-range Android phone and a lower-end Android device.
- Measure main-thread work when the Worker API is unavailable.
- Compare predicted candidate ordering with completion time, hints, mistakes and optional player ratings.
