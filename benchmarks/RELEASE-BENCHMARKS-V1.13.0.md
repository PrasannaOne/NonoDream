# NonoDream v1.13.0 release benchmark report

**Date:** 2026-11-23  
**Host:** Node v22.16.0, linux/x64  
**Release:** Three-Line Reasoning & Solver Hardening

## Release gates

| Check | Result |
|---|---:|
| `npm run check` | Passed |
| `npm test` | 144/144 passed |
| `npm run bench:all` | Exit 0; all chained components completed |
| Hand-reviewed human-reasoning fixtures | 7/7 passed |
| New three-line randomized soundness corpus | 220/220 passed |
| Independent exact uniqueness oracle | 126 cases; 0 failures |
| Existing randomized proof-soundness corpus | 300/300 passed |
| Reference corpus | 55/55 passed |
| Solution diversity | 132/132 generated; 0 failures |
| Clue diversity | 99/99 generated; 0 failures |
| Synthetic persona assertions | 7/7 passed |
| Expert candidate-pool smoke | 4 paired seeds; 6 unique fingerprints independently confirmed; 0 incomplete oracle cases |
| 15×15 stress profile | 8/8 generation runs; 24 candidates validated; 0 candidate failures |

## New three-line reasoning evidence

The solver evaluates complete triples of row or column candidate patterns. A triple can prune its participating domains only after its entire Cartesian product has been examined. The benchmark uses deterministic known-solution partial boards at every supported size from 5×5 through 15×15 and five budgets: 1, 250, 2,000, 12,000 and 50,000.

| Measure | Result |
|---|---:|
| Known-solution partial boards | 220 |
| False contradictions | 0 |
| Incorrect deductions | 0 |
| Cases where three-line pruning activated | 3 |
| Total three-line checks | 209,364 |
| Total line patterns removed | 15 |
| Maximum checks in one case | 49,934 |
| Cases completely solved by the combined solver | 167 |
| Benchmark elapsed time | 82.09 ms |

The separate hand-reviewed unique 5×5 fixture stalls under ordinary line logic and is solved with three-line consistency. The technique removes 15 candidate patterns and forces 13 cells; the resulting board exactly matches the unique solution. The benchmark passed 220/220 cases. It is sampled soundness evidence; it does not prove solver soundness for every possible input or every path.

## Adaptive generation and performance

The generation benchmark covers all 11 grid sizes from 5×5 through 15×15 with new-player, careful-learner and experienced synthetic profiles. At 15×15, the experienced profile requested a 10,312-check three-line budget and generated all three candidates successfully; mean candidate-batch time was 265.16 ms, median 226.48 ms and maximum 440.35 ms in this three-sample run. No three-line pruning activated in those selected generation samples, so the new technique's demonstrated deduction evidence comes from the hand-reviewed fixture and the 220-case partial-board benchmark, not from this generation timing table.

The 15×15 experienced-profile stress benchmark completed 8/8 runs with 24 candidates validated and zero failures. Mean latency was 396.76 ms, median 248.50 ms, P90 and maximum 855.85 ms. Maximum observed heap-used increase before GC was 13,008.6 KiB; maximum retained heap delta after forced GC was 234.5 KiB; maximum RSS delta during measured generation was 17,296 KiB. These are Node process measurements, not browser heap peaks or Android device measurements.

## Retained verification rerun in this release

- The 126-case exact oracle completed with zero failures. A completed oracle case must find exactly one solution; a node-budget-exhausted case is never treated as unique.
- The 300-case randomized known-solution proof-soundness benchmark passed with zero false contradictions and zero incorrect commitments; 239 cases solved and 61 safely stalled.
- The 55-puzzle reference corpus passed.
- Solution-pattern diversity generated 132/132 puzzles and clue diversity generated 99/99, with zero generation failures.
- The 440-sample engine-relative difficulty calibration validator passed with zero failures. It is not human-calibrated.

## Compatibility and product scope

- Progress storage key remains v6.
- Player-model schema advances 9→10. Existing global posterior, existing technique posteriors, outcomes and challenge ratings are preserved; `three-line-consistency` starts with a neutral prior and zero observations.
- Service-worker shell advances v20→v21.
- New three-line reasoning is available only in background Worker generation after the evidence gate. The synchronous foreground fallback explicitly sets `maxThreeLineChecks: 0`.
- No player-facing screens, modes, questionnaires or toggles were added.

## Limitations

The 220-case benchmark and hand-reviewed fixture are finite sampled evidence, not a formal proof of all solver paths. Engine scores and technique traces are not human difficulty labels. Synthetic personas are not human research. No physical Android/browser performance or memory test was run in this release.

Full reproducible benchmark output is stored in `benchmarks/RAW-RUN-V1.13.0-2026-11-23.md`.

## Fresh-archive retest

The final ZIP was extracted into a new empty directory. Its 205-file internal SHA-256 manifest verified; `npm run check` passed; `npm test` passed 144/144; the focused 220-case three-line benchmark passed; and the standalone 15×15 stress benchmark passed 8/8. The complete `npm run bench:all` chain passed in the development directory and in an earlier clean extraction of identical runtime source. The final 205-file re-export aggregate command timed out at the stress stage, so it is not reported as a fresh-archive aggregate pass. Detailed results and fresh-copy transcripts are in `benchmarks/FRESH-ARCHIVE-RETEST-V1.13.0.md`.
