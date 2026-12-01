# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 2 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 2.1 ms | 2.1 ms | 2.47 ms | 2.47 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 2.4 ms | 2.4 ms | 2.46 ms | 2.46 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 4.91 ms | 4.91 ms | 5.45 ms | 5.45 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 3.92 ms | 3.92 ms | 4.77 ms | 4.77 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 2.56 ms | 2.56 ms | 2.69 ms | 2.69 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 3.25 ms | 3.25 ms | 3.8 ms | 3.8 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 4.95 ms | 4.95 ms | 5.33 ms | 5.33 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 10.54 ms | 10.54 ms | 11.11 ms | 11.11 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 10.65 ms | 10.65 ms | 13.86 ms | 13.86 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 25.04 ms | 25.04 ms | 31.32 ms | 31.32 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 2/2 | 6/6 | 0 | 37 ms | 37 ms | 54.74 ms | 54.74 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 2.2 ms | 2.2 ms | 3.73 ms | 3.73 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 3.39 ms | 3.39 ms | 4.56 ms | 4.56 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 2.51 ms | 2.51 ms | 3.24 ms | 3.24 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 3.26 ms | 3.26 ms | 3.44 ms | 3.44 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 6.83 ms | 6.83 ms | 11.51 ms | 11.51 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 4.98 ms | 4.98 ms | 6 ms | 6 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 6.77 ms | 6.77 ms | 7.05 ms | 7.05 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 18.56 ms | 18.56 ms | 19.4 ms | 19.4 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 23.34 ms | 23.34 ms | 34.02 ms | 34.02 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 50.37 ms | 50.37 ms | 68.6 ms | 68.6 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 2/2 | 6/6 | 0 | 39.3 ms | 39.3 ms | 55.17 ms | 55.17 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 3.95 ms | 3.95 ms | 4.03 ms | 4.03 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 1.97 ms | 1.97 ms | 2.87 ms | 2.87 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 2.56 ms | 2.56 ms | 4.19 ms | 4.19 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 16.65 ms | 16.65 ms | 22.71 ms | 22.71 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 11.69 ms | 11.69 ms | 15.52 ms | 15.52 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 50.19 ms | 50.19 ms | 72.45 ms | 72.45 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 75 ms | 75 ms | 81.32 ms | 81.32 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 99.53 ms | 99.53 ms | 110.24 ms | 110.24 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 138.2 ms | 138.2 ms | 145.76 ms | 145.76 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 257.18 ms | 257.18 ms | 327.46 ms | 327.46 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 2/2 | 6/6 | 0 | 271.08 ms | 271.08 ms | 380.54 ms | 380.54 ms |
