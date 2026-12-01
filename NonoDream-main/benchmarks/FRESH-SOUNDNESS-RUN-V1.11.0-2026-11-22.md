
> nonodream@1.11.0 bench:soundness
> node benchmarks/proof-soundness-property-benchmark.js

# NonoDream randomized proof-soundness property benchmark
Runtime: v22.16.0; linux/x64
Method: deterministic random valid solution grids -> exact row/column clues -> randomly revealed correct partial boards -> production solver with bounded proof techniques.
Invariant: solver must not contradict a known-valid partial board, alter a revealed cell, or commit any value that differs from the known completion.
This checks soundness against known completions; it does not prove completeness, uniqueness or human difficulty.

| Grid | Cases | Average solver time |
|---|---:|---:|
| 5×5 | 60 | 0.391 ms |
| 7×7 | 60 | 0.444 ms |
| 10×10 | 60 | 2.024 ms |
| 12×12 | 60 | 3.208 ms |
| 15×15 | 60 | 8.706 ms |

Total cases: 300; contradictions: 0; wrong commitments: 0; solved: 239; safely stalled: 61
Solver CPU time total: 886.36 ms; maximum case: 99.07 ms; benchmark wall time: 913.01 ms
Technique trace steps:
- line-overlap: 1235
- line-pattern-contradiction-proof: 11
- paired-line-consistency: 18
- single-cell-contradiction-proof: 22
- single-line-pattern: 2895
PASS: 300/300 known-valid partial-board cases preserved all soundness invariants.
