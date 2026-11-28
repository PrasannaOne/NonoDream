
> nonodream@0.6.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Samples | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 3/3 | 0.95 ms | 0.92 ms | 1.15 ms | 1.15 ms |
| new-player | 8×8 | 0 | 0 | 0 | 3/3 | 2.39 ms | 2.35 ms | 2.98 ms | 2.98 ms |
| new-player | 11×11 | 0 | 0 | 0 | 3/3 | 6.07 ms | 5.88 ms | 6.96 ms | 6.96 ms |
| new-player | 13×13 | 0 | 0 | 0 | 3/3 | 9.21 ms | 9.12 ms | 9.57 ms | 9.57 ms |
| new-player | 14×14 | 0 | 0 | 0 | 3/3 | 15.29 ms | 11.72 ms | 26.43 ms | 26.43 ms |
| new-player | 15×15 | 0 | 0 | 0 | 3/3 | 29.09 ms | 27.15 ms | 35.89 ms | 35.89 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 3/3 | 0.6 ms | 0.58 ms | 0.98 ms | 0.98 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 3/3 | 3.59 ms | 3.79 ms | 4.69 ms | 4.69 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 3/3 | 12.16 ms | 11.53 ms | 14.92 ms | 14.92 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 3/3 | 44.77 ms | 34.21 ms | 82.9 ms | 82.9 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 3/3 | 52.95 ms | 40.76 ms | 107.04 ms | 107.04 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 3/3 | 84.26 ms | 76.26 ms | 121.69 ms | 121.69 ms |
| experienced | 5×5 | 14 | 2 | 8 | 3/3 | 4.18 ms | 3.14 ms | 6.37 ms | 6.37 ms |
| experienced | 8×8 | 14 | 2 | 8 | 3/3 | 2.45 ms | 1.72 ms | 5.04 ms | 5.04 ms |
| experienced | 11×11 | 14 | 2 | 8 | 3/3 | 40.38 ms | 55.98 ms | 56.83 ms | 56.83 ms |
| experienced | 13×13 | 14 | 2 | 8 | 3/3 | 143.01 ms | 81.04 ms | 296.6 ms | 296.6 ms |
| experienced | 14×14 | 14 | 2 | 8 | 3/3 | 72.66 ms | 82.75 ms | 106.6 ms | 106.6 ms |
| experienced | 15×15 | 14 | 2 | 8 | 3/3 | 116.53 ms | 106.57 ms | 154.49 ms | 154.49 ms |

## Interpretation

- The three profiles are synthetic readiness inputs, not measured player cohorts. The new-player profile explicitly has zero observations for the advanced techniques.
- Three runs per profile/grid are a quick diagnostic snapshot. Timing is sensitive to JIT warm-up, machine load and random-generation paths; do not treat the mean or P90 as a stable service-level guarantee.
- All measurements were taken in Node.js on the current Linux development environment. They do not represent Android/iOS performance.
- The 15×15 experienced profile uses the technique budgets shown in the table. The careful-learner profile receives small first exposures for advanced techniques that have not yet been observed.
