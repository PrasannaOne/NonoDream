# NonoDream v1.17.0 release notes

**Release:** Complementary Five-Line Axis Assurance & Worker Proof Observability  
**Date:** 2026-11-23

## What changed

### Complementary row-primary five-line proof

The v1.16.0 five-line solver was covered by an independently unique column-primary 8×8 fixture. This release adds its transposed counterpart so the row-primary implementation is independently exercised as well. The transposed clues are derived from the transposed solution and independently checked by the row-mask oracle.

- Exact unique solutions: 1 (2,449 oracle DFS nodes).
- Four-line baseline: stalls after 49,708 checks.
- Row-only five-line: 11,303 checks, four candidate-pattern removals, two forced cells and two propagation cycles.
- Independent opposite-value searches: zero completions for both forced cells (161 DFS nodes each).
- Row-only five-line at a 25,000-check budget solves the whole 8×8 puzzle in 21,934 checks.
- Column-only five-line does not claim the row-primary proof.

This is the transpose of the original column fixture, not an unrelated puzzle family. It provides complementary axis coverage, not broad evidence that natural puzzles routinely require five-line logic.

### Candidate-level Worker proof accounting

`generateAdaptivePuzzle` now reports a frozen record for every evaluated candidate: seed, five-line checks, pattern removals, engine score, engine-relative percentile and selected flag. The selection summary also reports active-candidate count, batch checks, maximum per-candidate checks and batch budget. Existing selected-candidate metrics remain available.

The counters expose hidden work spent on candidates that are later discarded. They do not change ranking, puzzle selection, player model, saved state or UI.

### Worker-preload shared-core stress

The new `bench:five-line-worker` benchmark uses a synthetic fully-ready Bayesian profile and calls `generatePreloadedPuzzle`, the shared core invoked by the Worker message handler. It validates each generated puzzle and reconciles candidate-level counters.

**12×12, eight batches, 40 candidates:**

| Measure | Result |
|---|---:|
| Successful batches / failures | 8 / 0 |
| Candidates with actual five-line work | 1 |
| Maximum candidate work | 49,912 / 50,000 checks |
| Pattern removals in active candidate | 2 |
| Batch latency median / P90 / maximum | 314.02 / 378.01 / 378.01 ms |
| Maximum transient heap increase | 13,649.13 KiB |
| Maximum post-GC retained heap delta | 168.97 KiB |
| Maximum RSS delta | 31,016 KiB |

**15×15, eight batches, 40 candidates:**

| Measure | Result |
|---|---:|
| Successful batches / failures | 8 / 0 |
| Candidates with actual five-line work | 0 |
| Five-line checks / pattern removals | 0 / 0 |
| Batch latency median / maximum | 568.70 / 1,798.20 ms |
| Maximum transient heap increase | 22,067.52 KiB |
| Maximum post-GC retained heap delta | 342.34 KiB |
| Maximum RSS delta | 24,820 KiB |

The active 12×12 candidate was independently checked as unique: one exact solution after 946,352 DFS nodes. The production solver also solves that candidate without the five-line pass, so the profile demonstrates actual five-line work, not that five-line reasoning is necessary to solve it. The two targeted 8×8 fixtures remain the evidence for additional forced deductions beyond the four-line baseline.

The stress benchmark measures the shared preload core on Node v22.16.0 Linux/x64 with explicit GC. It does not measure a browser Worker thread, browser memory accounting, Android thermal throttling or a physical device.

## Compatibility

- Player-model schema remains 12.
- Progress key remains `prasannaone.nonodream.progress.v6`.
- Service-worker shell advances from v24 to v25 to refresh the adaptive generator.
- No save migration, new reasoning technique, user-facing toggle, onboarding step or mode was added.
- Five-line reasoning remains evidence-gated and Worker-only; the synchronous foreground fallback and standalone difficulty analysis retain zero five-line budget.

## Verification scope

The 220-case five-line random known-solution benchmark, 126-case independent uniqueness corpus and 300-case proof-soundness corpus are bounded samples. They do not constitute a formal proof for all Nonograms. Engine scores and technique traces are not calibrated human difficulty. Real-player study, Android profiling and actual browser Worker validation remain outstanding.
