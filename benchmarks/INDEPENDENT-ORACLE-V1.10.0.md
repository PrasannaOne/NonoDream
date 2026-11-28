> nonodream@1.10.0 bench:oracle
> node benchmarks/independent-oracle-benchmark.js

# Independent Nonogram differential benchmark
Oracle: separate row-mask enumeration with incremental column-prefix pruning; it does not call production solver or uniqueness helpers.
Compared: exact uniqueness and production logical-solver board against generated solution.

| Grid | Cases | Oracle cap / case | DFS nodes | Oracle total | Oracle max | Max nodes |
|---|---:|---:|---:|---:|---:|---:|
| 5×5 | 20 | 2,000,000 | 1,110 | 27.48 ms | 11.39 ms | 129 |
| 6×6 | 20 | 2,000,000 | 2,404 | 13.29 ms | 2.50 ms | 657 |
| 7×7 | 20 | 2,000,000 | 4,866 | 21.24 ms | 1.93 ms | 810 |
| 8×8 | 12 | 2,000,000 | 5,932 | 25.62 ms | 3.12 ms | 2,391 |
| 9×9 | 12 | 2,000,000 | 20,631 | 65.62 ms | 6.97 ms | 5,208 |
| 10×10 | 12 | 2,000,000 | 12,264 | 145.72 ms | 16.56 ms | 3,337 |
| 11×11 | 6 | 5,000,000 | 20,709 | 174.80 ms | 43.70 ms | 7,264 |
| 12×12 | 6 | 5,000,000 | 27,227 | 350.25 ms | 63.67 ms | 12,250 |
| 13×13 | 6 | 5,000,000 | 121,491 | 863.48 ms | 191.96 ms | 91,159 |
| 14×14 | 6 | 5,000,000 | 90,802 | 1903.18 ms | 368.12 ms | 30,428 |
| 15×15 | 6 | 5,000,000 | 507,829 | 4830.73 ms | 1107.29 ms | 315,063 |

Cases: 126; sizes: 5×5–15×15; failures: 0
Independent oracle time: 8421.41 ms; maximum case: 1107.29 ms
Independent oracle DFS nodes: 815,265; maximum nodes in a case: 315,063
Production solver time: 26.95 ms
Total wall time: 9770.41 ms
Scope: exact independent differential check for a deterministic bounded sample, not a proof for every puzzle or human-difficulty calibration.
