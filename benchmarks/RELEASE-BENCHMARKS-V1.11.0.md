# NonoDream v1.11.0 release benchmark summary

**Date:** 2026-11-22  
**Runtime:** Node v22.16.0, Linux x64 (development container)  
**Package:** 1.11.0  
**Service-worker shell:** v19 (unchanged)  
**Progress key:** v6 (unchanged)  
**Player-model schema:** 9 (unchanged)

## Release verification

| Check | Result |
|---|---:|
| Automated regression tests | **132/132 passed** |
| JavaScript syntax checks | Passed |
| Complete `npm run bench:all` | Passed |
| Independent exact row-mask oracle | **126/126**; zero cap exhaustion |
| Randomized proof-soundness property benchmark | **300/300**; zero false contradictions; zero wrong commitments |
| Adversarial low-budget solver checks | **72/72** |
| Human-reasoning fixtures | **6/6** |
| Paired-line fixture | Unique solution reconstructed; 79 checks and 16 pattern removals |
| Reference corpus | **55/55** |
| Solution-pattern diversity | **132/132**; zero repeat violations |
| Clue-diversity selections | **99/99**; zero generation failures |
| Synthetic progression | **7/7** persona assertions |
| Engine-relative calibration | **440/440** samples; zero failures |
| Natural cold-start check | Passed; immediate neutral 7×7 start |
| Integrated 15×15 stress smoke | **8/8** successful; 24 candidates; zero candidate failures |
| Extended 15×15 stress | **20/20** successful; 60 candidates; zero candidate failures |

Raw test, syntax and benchmark transcripts are included alongside this report.

## v1.11 randomized proof-soundness property benchmark

The benchmark creates deterministic binary solution grids, derives row and column clues, reveals a subset of correct cells, and runs the production solver with bounded reasoning options. It verifies three invariants:

1. A partial board consistent with a known completion must not be returned as a contradiction.
2. Revealed input cells must not be changed.
3. Every cell committed by the solver must agree with the known completion.

| Grid | Cases | Average solver time |
|---|---:|---:|
| 5×5 | 60 | 0.407 ms |
| 7×7 | 60 | 0.454 ms |
| 10×10 | 60 | 1.685 ms |
| 12×12 | 60 | 2.239 ms |
| 15×15 | 60 | 7.642 ms |
| **Total** | **300** | — |

- False contradictions: **0**
- Incorrect commitments: **0**
- Fully solved cases: **239**
- Safely stalled cases: **61**
- Total solver CPU time: 745.61 ms
- Maximum single-case time: 66.18 ms
- Benchmark wall time: 770.07 ms

Technique trace coverage in this random sample: single-line pattern 2,895; line overlap 1,235; single-cell contradiction proof 22; line-pattern contradiction proof 11; paired-line consistency 18. Forcing-pair proof was not naturally triggered by these random partial boards and remains covered by its separate hand-reviewed fixture and existing test.

**Interpretation:** This is deterministic sampled property evidence against known valid completions. It is not a formal proof for every possible clue set or solver path, does not establish uniqueness or completeness, and says nothing about human-perceived difficulty.

## Independent exact oracle retained from v1.10

The independent row-mask oracle uses its own row-pattern enumeration and incremental column-prefix pruning; it does not call production uniqueness or solver helpers. All 126 bounded deterministic cases found exactly one solution, and the production solver reconstructed the original generated solution. Per-case limits were 2,000,000 DFS nodes through 10×10 and 5,000,000 at 11×11–15×15. No case exhausted its cap.

| Grid | Cases | Total DFS nodes | Max nodes in one case | Oracle time |
|---|---:|---:|---:|---:|
| 5×5 | 20 | 1,110 | 129 | 8.89 ms |
| 6×6 | 20 | 2,404 | 657 | 14.40 ms |
| 7×7 | 20 | 4,866 | 810 | 21.98 ms |
| 8×8 | 12 | 5,932 | 2,391 | 25.56 ms |
| 9×9 | 12 | 20,631 | 5,208 | 68.19 ms |
| 10×10 | 12 | 12,264 | 3,337 | 149.38 ms |
| 11×11 | 6 | 20,709 | 7,264 | 173.10 ms |
| 12×12 | 6 | 27,227 | 12,250 | 375.95 ms |
| 13×13 | 6 | 121,491 | 91,159 | 871.09 ms |
| 14×14 | 6 | 90,802 | 30,428 | 1,807.20 ms |
| 15×15 | 6 | 507,829 | 315,063 | 4,558.78 ms |
| **Total** | **126** | **815,265** | **315,063** | **8,074.54 ms** |

## 15×15 adaptive generation and memory stress

The stress test generates an experienced-profile 15×15 candidate batch with three candidates per run and the production 500-attempt cap.

| Measure | Integrated smoke (8 runs) | Extended (20 runs) |
|---|---:|---:|
| Successful runs | 8/8 | 20/20 |
| Candidates validated | 24 | 60 |
| Candidate failures | 0 | 0 |
| Mean latency | 620.94 ms | 533.67 ms |
| Median latency | 494.76 ms | 345.54 ms |
| P90 latency | 1,491.48 ms | 967.98 ms |
| Maximum latency | 1,491.48 ms | 1,983.66 ms |
| Maximum heap-used increase before GC | 8,892.1 KiB | 13,804.8 KiB |
| Maximum retained heap delta after forced GC | 215.6 KiB | 206.3 KiB |
| Maximum retained external-memory delta | 0.0 KiB | 0.0 KiB |
| Maximum RSS delta | 24,716.0 KiB | 34,076.0 KiB |

These are Node process observations on Linux x64, not browser heap peaks or Android device measurements. The benchmark does not establish real-device responsiveness or memory headroom.

## Compatibility and scope

- No production solver implementation changed because this run found no counterexample requiring a solver patch.
- No gameplay UI, progression policy, progress key, player-model schema or save format changed.
- Service-worker shell remains v19 because no cached runtime asset changed.
- No migration is required.
- Engine difficulty remains engine-relative, not human-calibrated.
- Physical Android/browser/PWA lifecycle testing and consent-based human playtesting remain outstanding.

## Reproduction

```bash
npm test
npm run check
npm run bench:soundness
npm run bench:oracle
npm run bench:stress
SAMPLES=20 npm run bench:stress
npm run bench:all
```

See `TEST-RUN-V1.11.0-2026-11-22.md`, `CHECK-RUN-V1.11.0-2026-11-22.md`, `RAW-RUN-V1.11.0-2026-11-22.md` and `RAW-STRESS-20-RUN-V1.11.0-2026-11-22.md` for captured transcripts.

## Fresh archive retest

The final extracted ZIP verified all 163 manifest entries, passed 132/132 automated tests and passed syntax checks. The full aggregate benchmark command exceeded the environment's 240-second limit at the oracle stage in the fresh copy; the oracle, randomized property, stress smoke and simulation components were then run individually and passed. The complete aggregate benchmark suite passed in the development directory. See `FRESH-ARCHIVE-RETEST-V1.11.0.md` for the exact boundary and transcripts.
