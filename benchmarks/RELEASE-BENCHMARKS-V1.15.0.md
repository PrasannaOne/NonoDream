# NonoDream v1.15.0 · release benchmark report

**Release:** Four-Line Solver Assurance & Axis Verification  
**Date:** 2026-11-23  
**Host:** Node v22.16.0 · linux/x64

## Release gate

- Automated tests: **158/158 passed**.
- JavaScript syntax check: **passed**.
- Focused four-line benchmark: **220/220** deterministic known-solution partial boards; zero false contradictions and zero wrong deductions.
- Independent exact uniqueness oracle: **126/126** completed; zero failures and zero node-budget exhaustion.
- Proof-soundness benchmark: **300/300** known-valid partial boards; zero false contradictions and zero wrong commitments.
- Expert candidate-pool smoke: **4/4** selected puzzles in each candidate-pool arm; independent checks completed for all six distinct selected fingerprints.
- 15×15 generation/memory stress: **8/8** successful runs and 24 candidate validations; zero candidate failures.
- Synthetic persona simulation: completed; model behavior only, not player research.

## Four-line axis isolation

The 11×11 partial-state fixture is independently verified by an exact row-mask oracle. Its expected forced values remain `(row 0, column 4) = empty` and `(row 4, column 4) = filled`.

| Run | Checks | Patterns removed | Forced cells | Propagation cycles |
|---|---:|---:|---:|---:|
| Row-primary only | 8,883 | 0 | 0 | No four-line trace |
| Column-primary only | 49,994 | 5 | 2 | 2 |
| Both axes | 49,996 | 6 | 2 | 3 |

The isolated column run independently rejected both opposite values by completed exact searches. The row-only run did not create four-line removals, which establishes that this particular fixture exercises the column-primary path.

### Budget sweep

| Budget | Checks used | Pattern removals | Target cells forced |
|---:|---:|---:|---:|
| 1 | 0 | 0 | 0 |
| 100 | 99 | 0 | 0 |
| 1,000 | 995 | 0 | 0 |
| 12,000 | 11,981 | 0 | 0 |
| 25,000 | 24,991 | 4 | 2 |
| 49,984 | 49,974 | 6 | 2 |
| 50,000 | 49,996 | 6 | 2 |

Every run remained within its cap. Four-line tuples continue to use an all-or-nothing rule: a tuple group is only processed when its complete worst-case crossing-check count fits the remaining budget.

## Solver and puzzle validation

### Four-line benchmark

- Randomized known-solution partial boards: 220.
- Grid sizes: 5×5 through 15×15.
- Budgets: 1, 1,000, 12,000 and 50,000.
- False contradictions: 0.
- Wrong deductions: 0.
- Committed cells checked against known solutions: 23,701.
- Four-line activation among randomized partial boards: 11/220.
- Named generated 15×15 fixture: four-line disabled => stalled; enabled => solved, eight patterns removed and three cells forced.
- Independent exact uniqueness result for named 15×15 puzzle: one solution, 492,954 DFS nodes, completed column-first search.
- Separate 60-seed 15×15 activation sweep: 60 generated, zero failures, one four-line activation; maximum observed generation time 678.02 ms. Only the named 15×15 puzzle above received an independent exact uniqueness check in this run.

### Independent oracle

126 deterministic cases across 5×5–15×15 completed. No search hit its node cap. Total independent-oracle time was 5,545.76 ms; maximum per-case time was 663.07 ms. The largest individual case visited 315,063 nodes. The oracle uses a separate row-mask search implementation and is not part of runtime assets.

### Existing proof-soundness corpus

300 known-valid partial boards across 5×5, 7×7, 10×10, 12×12 and 15×15 passed. There were zero contradictions and zero wrong commitments; 239 cases solved and 61 safely stalled. These are randomized property checks, not a formal proof for all clue sets.

### Expert candidate-pool smoke

Four deterministic paired 15×15 seeds were run in each arm. Selected advanced-technique trace presence was 1/4 (25%) with three candidates and 3/4 (75%) with five candidates. Mean engine score was 48.383 versus 84.71. Mean generation time was 360.53 ms versus 570.28 ms. Six unique selected fingerprints received completed independent-oracle checks. This is a small engine-relative synthetic comparison, not evidence of perceived human difficulty.

## Performance and memory

### Full-grid generation benchmark

Three samples per profile and grid size; all 9/9 requested candidates were validated for each profile/size. For the experienced 15×15 profile: mean 256.29 ms, median 192.14 ms, P90 446.46 ms, maximum 446.46 ms.

### 15×15 stress benchmark

Eight measured experienced-profile runs; three candidates per run; 24 candidates validated with zero failures.

| Measure | Result |
|---|---:|
| Median latency | 246.27 ms |
| P90 latency | 865.33 ms |
| Maximum latency | 865.33 ms |
| Maximum heap-used increase before GC | 9,760.5 KiB |
| Maximum retained heap delta after forced GC | 261.9 KiB |
| Maximum retained external-memory delta after forced GC | 0.0 KiB |
| Maximum RSS delta | 19,280.0 KiB |

The measured selected candidates did not activate four-line pruning, despite a configured 50,000-check budget. The stress run therefore measures the existing advanced-profile generation pipeline but is not a direct worst-case measurement of an activated four-line proof. These are Node process measurements, not Android/browser heap or RSS guarantees.

## Synthetic persona simulation

The newcomer, patient-accurate, fast-experienced, hint-dependent and fast-inaccurate model paths completed. The output shows controller behavior under deterministic synthetic outcomes. It does not demonstrate real-world novice/expert recognition or human enjoyment.

## Compatibility

- Player-model schema: 11 (unchanged).
- Progress key: `prasannaone.nonodream.progress.v6` (unchanged).
- Service-worker shell: v23.
- Four-line reasoning remains Worker-only; synchronous fallback four-line budget remains zero.
- No user-facing controls, onboarding, modes or save migration were added.

## Verification limits

The aggregate `npm run bench:all` was not used as a release claim in this run; component benchmarks were run individually. The clean-extraction report records which components were rerun from the packaged ZIP. No physical Android/browser QA or real-player calibration was performed. Engine trace scores remain engine-relative, not human difficulty ratings.

## Raw output

Captured command output is stored under `benchmarks/run-logs/v1.15.0/`.
