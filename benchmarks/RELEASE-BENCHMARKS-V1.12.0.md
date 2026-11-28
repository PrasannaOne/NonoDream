# NonoDream v1.12.0 release benchmark report

**Run date:** 2026-11-22  
**Runtime:** Node.js v22.16.0, Linux x64  
**Package:** v1.12.0  
**Progress key:** v6 (unchanged)  
**Player-model schema:** 9 (unchanged)  
**Service-worker shell:** v20

## Automated verification

| Check | Result |
|---|---:|
| Automated test suite | 136/136 passed |
| JavaScript syntax checks (`npm run check`) | Passed |
| Independent exact-oracle suite | 126/126 passed |
| Independent oracle chosen primary orientation | rows: 59 cases; columns: 67 cases |
| Independent oracle total DFS nodes in release benchmark | 805,865 |
| Randomized known-solution proof-soundness benchmark | 300/300 passed |
| False contradictions in soundness benchmark | 0 |
| Incorrect commitments in soundness benchmark | 0 |
| Soundness benchmark outcomes | 239 solved; 61 safely stalled |
| 15×15 stress smoke | 8/8 successful; 24 candidate validations; 0 candidate failures |
| Synthetic persona simulation | Completed |

The independent exact oracle uses deterministic samples across 5×5–15×15, with strict per-case budgets. Only a completed search returning exactly one solution is accepted as an exact uniqueness confirmation. Its new orientation selector estimated line-pattern branching for row and column clue sets and chose the lower-cost primary DFS direction. It selected rows in 59 cases and columns in 67 cases in the 126-case benchmark.

The randomized proof-soundness benchmark uses known solutions and derived clues with randomly revealed correct partial boards. It checks that the solver does not contradict a valid board, alter revealed cells or commit an incorrect cell. It is sampled soundness evidence, not a formal proof over every puzzle or path.

## Paired 15×15 expert candidate-pool experiment

A deterministic paired benchmark used the same eight seeds and synthetic expert technique-readiness profile for both candidate-pool widths. Each arm generated and selected one 15×15 puzzle per seed. The benchmark's advanced-technique label means the selected production solver trace contained at least one contradiction, forcing-pair, line-pattern or paired-line technique.

| Measure | Three candidates | Five candidates |
|---|---:|---:|
| Successful selected puzzles | 8/8 | 8/8 |
| Advanced-technique traces | 4/8 (50.0%) | 7/8 (87.5%) |
| Mean engine-relative score | 59.692 | 79.979 |
| Mean generation time | 579.84 ms | 882.88 ms |
| Median generation time | 563.92 ms | 869.74 ms |
| P90 generation time | 845.64 ms | 1,188.65 ms |
| Maximum generation time | 845.64 ms | 1,188.65 ms |
| Mean attempts to first valid puzzle | 4.88 | 6.63 |
| Independent oracle-confirmed results | 8 | 8 |
| Mean DFS nodes in confirmed cases | 377,575 | 418,351 |

Across both arms there were 11 distinct selected puzzle fingerprints. All 11 were confirmed unique by completed bounded independent-oracle searches; there were zero incomplete and zero untested fingerprints in this eight-seed run.

This is evidence that the wider pool increased the rate of advanced techniques in the *engine's own validated reasoning traces* for this synthetic profile and seed sample. It does not establish perceived human difficulty, faster expert recognition, better enjoyment or generalisation to other seeds/profiles. The five-candidate pool also cost more generation time. The experiment should be treated as an engine-selection result requiring human and device validation.

## 15×15 performance and memory smoke

| Measure | Result |
|---|---:|
| Successful runs | 8/8 |
| Candidate validations | 24 |
| Candidate failures | 0 |
| Mean latency | 568.65 ms |
| Median latency | 355.86 ms |
| P90 / maximum latency | 1,376.73 ms |
| Maximum observed heap-used increase before GC | 13,114.7 KiB |
| Maximum retained heap delta after forced GC | 188.1 KiB |
| Maximum retained external-memory delta after forced GC | 0.0 KiB |
| Maximum RSS delta during measured generation | 16,256.0 KiB |

These are Node process measurements from this development host. They are not browser heap peaks, Android memory use, or a guarantee for lower-end devices.

## Aggregate benchmark command limitation

`npm run bench:all` was attempted twice and exceeded the execution environment's 300-second command limit after entering the expert-pool stage. The earlier stages completed and printed passing results, including generation, reasoning fixtures, paired-line, reference corpus, diversity, clue diversity, nested proof, feedback, progression, difficulty calibration, cold-start, 126-case independent oracle and 300-case proof-soundness. The four-seed integrated expert-pool smoke, full eight-seed expert-pool comparison, 8-run stress benchmark and persona simulation were each run separately and completed successfully. The aggregate command itself is therefore **not recorded as a completed pass**.

A separate attempt to run 20 paired seeds with the independent oracle applied to the first eight seeds also exceeded the environment time limit. It is not part of the release result. The release's paired comparison is the completed eight-seed run above.

Raw logs for the 136-test run, syntax check, aggregate attempt, expert pool, stress and persona simulation are stored under `benchmarks/run-logs/v1.12.0/`.


## Fresh-archive retest

The final development ZIP was extracted into a new directory. Its internal manifest verified all listed files; the extracted project passed 136/136 tests and syntax checks. The 126-case oracle and 300-case proof-soundness benchmark also passed. On the final re-export, the four-seed expert-pool smoke passed 4/4 puzzles per arm with six distinct fingerprints independently confirmed unique. A full eight-seed expert-pool comparison had passed in an earlier fresh extraction of identical runtime source files before the final documentation/transcript additions; the final re-export's own full eight-seed attempt timed out, so it is not claimed as a final-copy pass. An eight-run stress attempt in an earlier fresh extraction of the same runtime source timed out; the final re-export passed a separate three-run 15×15 profile with nine candidates validated and zero failures. See `FRESH-ARCHIVE-RETEST-V1.12.0.md` for the exact boundary and raw transcripts.

## Human and device validation still outstanding

- No human participant study was conducted. Engine score and trace classification remain engine-relative.
- No physical Android device, mobile browser or installed-PWA lifecycle test was run in this release.
- Worker scheduling, thermal behavior, background responsiveness and memory on low/mid-range phones require real-device validation.
- Difficulty calibration against human solve time, mistakes, hints, undo and perceived challenge remains future work.
