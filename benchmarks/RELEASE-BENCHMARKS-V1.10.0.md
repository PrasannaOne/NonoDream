# NonoDream v1.10.0 release benchmark summary

**Runtime:** Node v22.16.0, Linux x64 (development container)  
**Date:** 2026-11-22  
**Package:** 1.10.0  
**Service-worker shell:** v19  
**Progress key:** v6  
**Player-model schema:** 9

## Verification results

| Check | Result |
|---|---:|
| Automated regression tests | **130/130 passed** |
| JavaScript syntax checks | Passed |
| Complete `npm run bench:all` in development directory | Passed |
| Fresh archive component retest | All test, syntax and benchmark components passed individually; one aggregate run hit the 300-second environment timeout at the oracle stage, then the oracle/stress/simulation components passed standalone |
| Adaptive generation matrix | 99/99 candidate batches; 0 candidate rejects across 5×5–15×15 and three synthetic profiles |
| Human-reasoning fixtures | 6/6 passed |
| Paired-line consistency fixture | Unique solution retained and reconstructed; 79 checks, 16 pattern removals |
| Reference corpus | 55/55 passed |
| Solution-pattern diversity | 132/132 generated; zero repeat violations |
| Clue-diversity selections | 99/99 generated; zero generation failures |
| Nested-proof fixture | Depth 1 stalled; depth 2 solved, as expected for the targeted 7×7 fixture |
| Synthetic progression | 7/7 assertions passed |
| Engine-relative calibration | 440/440; 11/11 size distributions valid and monotonic |
| Natural cold-start check | Passed; new player starts immediately at 7×7 |
| Independent exact differential oracle | **126/126 cases** across 5×5–15×15; zero oracle budget exhaustions |
| Adversarial low-budget solver checks | **72/72 configurations**; no false contradiction and no incorrect committed cell |
| Integrated 15×15 stress smoke run | 8/8 successful; 24 candidates validated; zero candidate failures |
| Extended 15×15 stress run | **20/20 successful**; 60 candidates validated; zero candidate failures |

## Independent oracle details

The independent row-mask oracle uses row-pattern enumeration and incremental column-prefix pruning. It does not call production solver or uniqueness helpers. Each case must finish within its per-case node cap, return exactly one solution and match the known generated board using the production logical solver.

| Grid | Cases | Per-case DFS cap | Total DFS nodes | Max nodes in one case | Oracle total time |
|---|---:|---:|---:|---:|---:|
| 5×5 | 20 | 2,000,000 | 1,110 | 129 | 27.48 ms |
| 6×6 | 20 | 2,000,000 | 2,404 | 657 | 13.29 ms |
| 7×7 | 20 | 2,000,000 | 4,866 | 810 | 21.24 ms |
| 8×8 | 12 | 2,000,000 | 5,932 | 2,391 | 25.62 ms |
| 9×9 | 12 | 2,000,000 | 20,631 | 5,208 | 65.62 ms |
| 10×10 | 12 | 2,000,000 | 12,264 | 3,337 | 145.72 ms |
| 11×11 | 6 | 5,000,000 | 20,709 | 7,264 | 174.80 ms |
| 12×12 | 6 | 5,000,000 | 27,227 | 12,250 | 350.25 ms |
| 13×13 | 6 | 5,000,000 | 121,491 | 91,159 | 863.48 ms |
| 14×14 | 6 | 5,000,000 | 90,802 | 30,428 | 1,903.18 ms |
| 15×15 | 6 | 5,000,000 | 507,829 | 315,063 | 4,830.73 ms |
| **Total** | **126** | **per size above** | **815,265** | **315,063** | **8,421.41 ms** |

There were zero failures or oracle budget exhaustions. Production solver time was 26.95 ms; complete oracle benchmark wall time was 9,770.41 ms. This is a bounded deterministic sample, not proof for all possible puzzles or every solver path.

## Adversarial proof-budget test

The regression sweep uses 12 generated known-valid puzzles (three each at 5×5, 8×8, 12×12 and 15×15) and six low-budget profiles per puzzle: line logic only, one single-cell contradiction probe, one forcing-pair probe, one line-pattern probe, one paired-line check and all proof techniques combined with tight budgets. **72/72** configurations passed. Every committed cell was compared with the known generated solution; no valid fixture was returned as a contradiction.

These checks cover selected bounded-budget regressions. They are not a formal proof of soundness for every clue set or possible search branch.

## 15×15 generation and memory stress

The stress script now uses the generator's normal `maxAttempts: 500` limit, not an artificial 5,000-attempt allowance. The full suite includes an 8-run smoke profile; an additional standalone 20-run profile was completed for a more informative latency sample.

| Measure | Integrated smoke (8 runs) | Extended profile (20 runs) |
|---|---:|---:|
| Successful runs | 8/8 | 20/20 |
| Candidates validated | 24 | 60 |
| Candidate failures | 0 | 0 |
| Mean latency | 584.71 ms | 558.76 ms |
| Median latency | 345.54 ms | 378.86 ms |
| P90 latency | 1,414.77 ms | 1,030.96 ms |
| Maximum latency | 1,414.77 ms | 1,940.02 ms |
| Maximum observed heap-used increase before GC | 12,464.2 KiB | 13,181.2 KiB |
| Maximum retained heap delta after forced GC | 168.9 KiB | 218.0 KiB |
| Maximum retained external-memory delta after forced GC | 0.0 KiB | 0.0 KiB |
| Maximum RSS delta during measured generation | 19,852.0 KiB | 31,808.0 KiB |

The extended profile ran on Node v22.16.0, Linux x64, with explicit garbage collection between samples. Heap/RSS deltas are process observations, not browser heap peaks or Android measurements. A negative post-GC delta can occur when garbage collection releases pre-existing runtime objects; it is not negative allocation. Twenty runs provide a more useful sample than eight but still do not characterize all device, browser or puzzle-seed tails.

## Interpretation and remaining validation

- The 126-case sample verifies at least six deterministic cases at each of 11×11–15×15, but it is not broad enough to establish correctness for every possible clue set.
- The 72 adversarial low-budget configurations are targeted regressions, not a universal formal soundness proof.
- The 440-puzzle difficulty reference remains engine-relative. Synthetic personas do not establish human skill recognition or perceived challenge.
- `docs/HUMAN-PLAYTEST-PROTOCOL.md` is a proposed privacy-preserving study plan only. It has not been executed; no human research data was collected.
- Physical Android/browser QA, Worker responsiveness under real mobile load, browser memory, offline PWA launch, cache upgrade and active-time lifecycle testing remain outstanding.
- The 15×15 profile demonstrates successful adaptive generation on this Node/Linux host only, not suitability for low-end mobile hardware.

## Included transcripts and records

- `TEST-RUN-V1.10.0-2026-11-22.md`
- `CHECK-RUN-V1.10.0-2026-11-22.md`
- `RAW-RUN-V1.10.0-2026-11-22.md`
- `INDEPENDENT-ORACLE-V1.10.0.md`
- `PERFORMANCE-STRESS-V1.10.0.md`
- `FRESH-ARCHIVE-RETEST-V1.10.0.md` (final extraction retest)
