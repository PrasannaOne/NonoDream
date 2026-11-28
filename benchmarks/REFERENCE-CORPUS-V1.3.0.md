# NonoDream v1.3.0 · Reference corpus report

## Corpus contents

`benchmarks/corpus/reference-corpus-v1.3.0.json` contains **55 fixed-seed puzzles**, five each for every supported size from 5×5 through 15×15. Records preserve the binary solution, derived row and column clues, seed, accepted generation-attempt index, reasoning profile and validation budgets.

## Independent checks

The corpus test re-derives every clue set from the stored solution, confirms exactly one solution, and reconstructs the same solution with the recorded solver options. All **55/55** records passed. The corpus is machine-validated regression material, not manually human-calibrated difficulty data. The paired-line teaching example is a separate hand-authored fixture.

## Diagnostic solve times

A recorded run on Node.js v22.16.0, Linux x64 completed all 55 revalidations in 237.22 ms total in the final release run. The per-size averages below are diagnostic measurements, not device promises.

| Grid | Records | Mean validation | Maximum validation |
|---|---:|---:|---:|
| 5×5 | 5 | 2.27 ms | 5.89 ms |
| 6×6 | 5 | 0.61 ms | 1.91 ms |
| 7×7 | 5 | 1.13 ms | 2.53 ms |
| 8×8 | 5 | 3.47 ms | 7.89 ms |
| 9×9 | 5 | 1.92 ms | 6.10 ms |
| 10×10 | 5 | 2.40 ms | 9.00 ms |
| 11×11 | 5 | 1.55 ms | 3.49 ms |
| 12×12 | 5 | 4.77 ms | 9.96 ms |
| 13×13 | 5 | 6.27 ms | 19.03 ms |
| 14×14 | 5 | 13.45 ms | 41.09 ms |
| 15×15 | 5 | 6.98 ms | 13.63 ms |

Run `npm run bench:corpus` or `npm test` to repeat the checks.
