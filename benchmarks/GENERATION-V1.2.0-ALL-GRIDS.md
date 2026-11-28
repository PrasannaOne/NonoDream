# NonoDream v1.2.0 all-grid adaptive generation benchmark

Latest clean-source diagnostic snapshot. Three samples per synthetic profile and grid size; three candidates are generated and validated for each selection. Timings are environment-specific.

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.84 ms | 1.59 ms | 2.63 ms | 2.63 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.61 ms | 1.62 ms | 1.73 ms | 1.73 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.02 ms | 2.92 ms | 3.43 ms | 3.43 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.81 ms | 2.85 ms | 3.56 ms | 3.56 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.54 ms | 2.58 ms | 2.67 ms | 2.67 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.71 ms | 3.66 ms | 4.16 ms | 4.16 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.6 ms | 4.5 ms | 5.91 ms | 5.91 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.97 ms | 5.85 ms | 6.61 ms | 6.61 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 13.86 ms | 12.85 ms | 21.07 ms | 21.07 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 20.31 ms | 15.78 ms | 32.48 ms | 32.48 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 35.78 ms | 33.58 ms | 54.5 ms | 54.5 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 1.38 ms | 1.62 ms | 1.89 ms | 1.89 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.93 ms | 3.13 ms | 3.79 ms | 3.79 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.42 ms | 1.85 ms | 4.25 ms | 4.25 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.41 ms | 2.57 ms | 3.33 ms | 3.33 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 5.25 ms | 2.41 ms | 11.01 ms | 11.01 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 7.37 ms | 5.41 ms | 13.68 ms | 13.68 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 10.34 ms | 7.85 ms | 16.06 ms | 16.06 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 19.75 ms | 22.3 ms | 24.47 ms | 24.47 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 29.01 ms | 35.6 ms | 38.62 ms | 38.62 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 45.42 ms | 41.09 ms | 69.84 ms | 69.84 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 42.2 ms | 36.26 ms | 63.58 ms | 63.58 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 3.38 ms | 3.25 ms | 4.27 ms | 4.27 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 1.81 ms | 1.13 ms | 3.27 ms | 3.27 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 7.05 ms | 3.94 ms | 16.3 ms | 16.3 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 17.68 ms | 11.17 ms | 36.05 ms | 36.05 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 25.22 ms | 18.04 ms | 48.09 ms | 48.09 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 57.62 ms | 40.07 ms | 95.1 ms | 95.1 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 84.29 ms | 86.29 ms | 105.05 ms | 105.05 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 96.41 ms | 94.03 ms | 127.23 ms | 127.23 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 98.98 ms | 124.81 ms | 150.55 ms | 150.55 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 237.32 ms | 201.93 ms | 358.7 ms | 358.7 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 243.1 ms | 217.98 ms | 396.65 ms | 396.65 ms |
