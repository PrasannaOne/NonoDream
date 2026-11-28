# NonoDream v1.13.0 fresh-archive retest

**Source:** `NonoDream-v1.13.0-Development.zip`  
**Host:** Node v22.16.0, linux/x64  
**Extracted into:** a new empty directory, separate from the development working tree.

## Results

| Check | Fresh extracted archive |
|---|---:|
| ZIP integrity | Passed |
| Internal SHA-256 manifest | 205/205 files verified |
| `npm run check` | Passed |
| `npm test` | 144/144 passed; 0 failures |
| `npm run bench:three-line` | 220 known-solution partial-board cases passed; 0 false contradictions; 0 wrong deductions |
| `npm run bench:all` | Aggregate timed out at stress stage in the final re-export; all preceding stages completed |
| Human-reasoning fixtures | 7/7 passed |
| Independent exact oracle | 126 cases; 0 failures |
| Existing proof-soundness benchmark | 300/300 passed |
| New three-line benchmark | 220/220 passed |
| Reference corpus | 55/55 passed |
| Solution diversity | 132/132 generated; 0 failures |
| Clue diversity | 99/99 generated; 0 failures |
| Difficulty calibration | 440 samples; 0 failures |
| Expert candidate-pool smoke | 4 paired seeds; six unique selected fingerprints independently confirmed; 0 incomplete oracle cases |
| 15×15 stress | 8/8 generation runs; 24 candidates; 0 failures |
| Synthetic persona assertions | 7/7 passed |

The full `npm run bench:all` chain completed successfully in the development directory and in an earlier clean extraction of the same runtime source. On the final 205-file re-export, the aggregate command again exceeded the execution window after reaching the stress stage. The stress benchmark then passed independently (8/8). The final archive therefore has a complete test/check/focused-benchmark retest and isolated stress retest, while the aggregate timeout remains explicitly disclosed.

The fresh-copy three-line benchmark completed in 79.68 ms. In the final fresh-copy standalone stress run, the 15×15 experienced profile recorded 388.88 ms mean latency, 249.09 ms median, 887.94 ms P90/maximum, 12,932.6 KiB maximum heap-used increase before GC, 234.2 KiB maximum retained heap delta after forced GC and 35,456 KiB maximum RSS delta. These are Node host observations, not Android/browser measurements.

## Scope

The 220-case property benchmark and targeted unique fixture provide sampled evidence only. They do not formally prove every solver path and do not establish human difficulty. Physical Android/browser performance, memory and lifecycle testing remain outstanding.

Raw fresh-copy test, aggregate-attempt, standalone stress and focused three-line transcripts are packaged beside this report.
