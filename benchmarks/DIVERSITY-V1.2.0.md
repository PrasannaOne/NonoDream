# NonoDream v1.2.0 solution-pattern diversity benchmark

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-image novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 1.89 ms | 10.984 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 0.74 ms | 1.066 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.166 ms | 2.709 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.422 ms | 4.016 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 1.57 ms | 3.005 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 3.92 ms | 7.778 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 5.014 ms | 12.674 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 4.561 ms | 9.527 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 9.402 ms | 21.088 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 13.497 ms | 40.415 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 39.18 ms | 77.923 ms |

Total: 132/132 puzzles generated; 0 generation failures.
