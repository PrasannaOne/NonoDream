# Independent Nonogram differential benchmark
Oracle: separate row-mask enumeration with incremental column-prefix pruning; it does not call production solver or uniqueness helpers.
Compared: exact uniqueness and production logical-solver board against generated solution.

| Grid | Cases | Oracle cap / case | DFS nodes | Oracle total | Oracle max | Max nodes |
|---|---:|---:|---:|---:|---:|---:|
| 5×5 | 20 | 2,000,000 | 1,110 | 14.45 ms | 3.57 ms | 129 |
| 6×6 | 20 | 2,000,000 | 2,404 | 15.01 ms | 2.37 ms | 657 |
| 7×7 | 20 | 2,000,000 | 4,866 | 18.93 ms | 2.19 ms | 810 |
| 8×8 | 12 | 2,000,000 | 5,932 | 24.51 ms | 3.09 ms | 2,391 |
| 9×9 | 12 | 2,000,000 | 20,631 | 67.68 ms | 7.35 ms | 5,208 |
| 10×10 | 12 | 2,000,000 | 12,264 | 136.12 ms | 13.06 ms | 3,337 |
| 11×11 | 6 | 5,000,000 | 20,709 | 161.19 ms | 29.66 ms | 7,264 |
| 12×12 | 6 | 5,000,000 | 27,227 | 347.11 ms | 62.05 ms | 12,250 |
| 13×13 | 6 | 5,000,000 | 121,491 | 864.28 ms | 196.92 ms | 91,159 |
| 14×14 | 6 | 5,000,000 | 90,802 | 1910.29 ms | 396.30 ms | 30,428 |
| 15×15 | 6 | 5,000,000 | 507,829 | 4342.55 ms | 953.56 ms | 315,063 |

Cases: 126; sizes: 5×5–15×15; failures: 0
Independent oracle time: 7902.13 ms; maximum case: 953.56 ms
Independent oracle DFS nodes: 815,265; maximum nodes in a case: 315,063
Production solver time: 27.86 ms
Total wall time: 9218.39 ms
Scope: exact independent differential check for a deterministic bounded sample, not a proof for every puzzle or human-difficulty calibration.
