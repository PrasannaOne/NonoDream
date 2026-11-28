# NonoDream v0.7.0 · Full supported-grid adaptive generation benchmark

**Run:** 2026-11-21
**Environment:** Node.js v22.16.0 · Linux x64
**Command:** `SAMPLES=3 node benchmarks/generation-benchmark.js`
**Coverage:** 11 grid sizes (5×5–15×15) × 3 synthetic profiles × 3 seeded batches = 99 adaptive batches.

Each adaptive batch requested three candidates. All 99 batches completed, all 297 candidates passed generation, exact uniqueness and enabled human-logic validation, and no candidate was rejected. Timings include generation, uniqueness and logical validation, solver trace collection, difficulty analysis and candidate ranking.

## Summary

| Synthetic profile | Mean of the 11 grid-size averages | 15×15 average | 15×15 maximum sample |
|---|---:|---:|---:|
| New player | 6.53 ms | 30.44 ms | 53.84 ms |
| Careful learner | 13.18 ms | 36.10 ms | 53.03 ms |
| Experienced | 59.99 ms | 189.69 ms | 301.02 ms |

These are diagnostic measurements on one desktop Node.js environment, not Android/iOS performance guarantees. Only three samples were collected per profile/size combination, so P90 and maximum values are noisy. Generation cost is not guaranteed to grow smoothly with grid size: seed acceptance attempts and enabled proof budgets also affect time.

## Full results

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.11 ms | 0.84 ms | 1.91 ms | 1.91 ms |
| new-player | 6×6 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.1 ms | 1.12 ms | 1.29 ms | 1.29 ms |
| new-player | 7×7 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2 ms | 2.09 ms | 2.33 ms | 2.33 ms |
| new-player | 8×8 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.48 ms | 1.61 ms | 2 ms | 2 ms |
| new-player | 9×9 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.86 ms | 1.49 ms | 2.69 ms | 2.69 ms |
| new-player | 10×10 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.79 ms | 2.8 ms | 2.81 ms | 2.81 ms |
| new-player | 11×11 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.95 ms | 1.91 ms | 2.63 ms | 2.63 ms |
| new-player | 12×12 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.69 ms | 3.52 ms | 4.22 ms | 4.22 ms |
| new-player | 13×13 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 8.66 ms | 9.36 ms | 12.15 ms | 12.15 ms |
| new-player | 14×14 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 16.72 ms | 14.09 ms | 24.37 ms | 24.37 ms |
| new-player | 15×15 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 30.44 ms | 24.25 ms | 53.84 ms | 53.84 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 0.8 ms | 1 ms | 1.15 ms | 1.15 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 2.01 ms | 2.15 ms | 2.94 ms | 2.94 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 2.05 ms | 1.2 ms | 4.59 ms | 4.59 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 2.69 ms | 1.33 ms | 5.92 ms | 5.92 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 3.57 ms | 1.22 ms | 8.29 ms | 8.29 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 5.4 ms | 3.85 ms | 10.51 ms | 10.51 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 7.29 ms | 6.62 ms | 10.31 ms | 10.31 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 13.01 ms | 13.71 ms | 15.79 ms | 15.79 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 29.74 ms | 35.29 ms | 43.25 ms | 43.25 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 42.34 ms | 31.83 ms | 68.13 ms | 68.13 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 3/3 | 9/9 | 0 | 36.1 ms | 34.42 ms | 53.03 ms | 53.03 ms |
| experienced | 5×5 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 2.79 ms | 1.81 ms | 4.79 ms | 4.79 ms |
| experienced | 6×6 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 2.46 ms | 1.62 ms | 5.16 ms | 5.16 ms |
| experienced | 7×7 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 8.02 ms | 5.82 ms | 17.02 ms | 17.02 ms |
| experienced | 8×8 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 14.08 ms | 9.66 ms | 28.8 ms | 28.8 ms |
| experienced | 9×9 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 18.85 ms | 15.28 ms | 32.65 ms | 32.65 ms |
| experienced | 10×10 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 44.7 ms | 43.09 ms | 58.45 ms | 58.45 ms |
| experienced | 11×11 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 58.04 ms | 61.5 ms | 70.7 ms | 70.7 ms |
| experienced | 12×12 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 66.69 ms | 67.77 ms | 87.71 ms | 87.71 ms |
| experienced | 13×13 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 73.34 ms | 91.93 ms | 112.34 ms | 112.34 ms |
| experienced | 14×14 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 181.27 ms | 172.66 ms | 258.34 ms | 258.34 ms |
| experienced | 15×15 | 14 | 2 | 8 | 3/3 | 9/9 | 0 | 189.69 ms | 156.39 ms | 301.02 ms | 301.02 ms |
