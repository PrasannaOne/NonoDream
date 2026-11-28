# NonoDream v1.17.0 release benchmark report

**Release:** Complementary Five-Line Axis Assurance & Worker Proof Observability  
**Runtime:** Node v22.16.0 · Linux x64  
**Date:** 2026-11-23

## Automated tests and syntax

- Automated test suite: **174/174** expected after final release-file integration.
- Syntax check covers `.js` and `.mjs` files in `web-port/`, `tests/`, `benchmarks/` and `simulations/`, plus `service-worker.js`.
- Exact transcripts: `benchmarks/run-logs/v1.17.0/test-run.txt` and `check-run.txt`.

## Five-line axis fixtures

### Existing column-primary fixture

- Grid: 8×8; independent exact solution count: 1; oracle DFS nodes: 2,449.
- Three-/four-line baseline stalls after 49,823 four-line checks.
- Five-line column-primary path uses 5,647 checks, removes four candidate patterns and forces two cells.
- Independent opposite-value searches for both forced cells return zero exact completions.

### Complementary row-primary transposed fixture

- Grid: 8×8; derived by transposing the existing unique fixture; independent exact solution count: 1; oracle DFS nodes: 2,449.
- Four-line baseline stalls after 49,708 checks.
- Row-only five-line path uses 11,303 checks, removes four patterns, forces two cells and reaches two propagation cycles.
- Both opposite-value searches return zero exact completions (161 nodes each).
- A 25,000-check row-only pass solves the full fixture in 21,934 checks; column-only mode makes zero five-line checks and does not claim this proof.

### Randomized five-line known-solution checks

- Total: **220 cases** across 5×5–15×15 and bounded budgets.
- False contradictions: **0**.
- Wrong deductions: **0**.
- Five-line activation in the random partial-board corpus: **8/220**.
- Total five-line checks across the corpus: 688,115; maximum for a case: 49,999.
- Pattern removals were observed in eight cases; activations by grid are recorded in the captured benchmark transcript.

## Independent exact oracle and proof soundness

- Independent exact uniqueness corpus: **126/126** completed, no node-cap exhaustion, across 5×5–15×15.
- Total independent oracle DFS nodes: 805,865; maximum single case: 315,063.
- Independent oracle total elapsed time: 5,969.76 ms; max case 685.29 ms.
- Known-solution proof-soundness property corpus: **300/300** passed; zero false contradictions and zero wrong commitments. It solved 239 and safely stalled on 61.
- These are bounded samples; they are not a formal proof for all clue sets or all solver paths.

## Candidate-level Worker-preload diagnostics

Each candidate now reports its five-line checks, pattern removals, engine score, engine-relative percentile and selected status. Batch results expose total checks, active candidates and maximum candidate work. This is diagnostic instrumentation only; it does not change selection or player-facing UI.

### Fully-ready synthetic profile, 12×12

- 8 batches; 40 candidates evaluated; 0 candidate failures.
- 1 candidate used five-line work: **49,912 / 50,000 checks**, removing two patterns.
- Batch latency: median 314.02 ms; P90 378.01 ms; maximum 378.01 ms.
- Maximum transient heap increase: 13,649.13 KiB.
- Maximum post-GC retained heap delta: 168.97 KiB.
- Maximum RSS delta: 31,016 KiB.
- The selected active candidate was independently checked as unique: one solution after 946,352 exact-oracle DFS nodes. The ordinary solver also solves it without five-line, so this is an active-work measurement, not evidence that the technique is necessary for this board.

### Fully-ready synthetic profile, 15×15

- 8 batches; 40 candidates evaluated; 0 candidate failures.
- Candidates with five-line work: 0; checks and pattern removals: 0.
- Batch latency: median 568.70 ms; maximum 1,798.20 ms.
- Maximum transient heap increase: 22,067.52 KiB.
- Maximum post-GC retained heap delta: 342.34 KiB.
- Maximum RSS delta: 24,820 KiB.

Both stress profiles invoke `generatePreloadedPuzzle`, the shared core called by the Worker message handler, under a synthetic fully-ready Bayesian profile with a 50,000-check budget for each candidate. These are Node process measurements, not real browser Worker-thread isolation, Android performance, thermal behavior or low-end-device memory results.

## Other focused checks

- Three-line known-solution benchmark: 220 cases, zero false contradictions and zero wrong deductions; three-line consistency activated in three cases.
- Four-line benchmark: 220 randomized known-solution cases, zero false contradictions and zero wrong deductions; the named 11×11 fixture retained six pattern removals, two independently verified forced cells and 49,996 checks.
- Expert candidate-pool smoke (four paired seeds): 4/4 selected puzzles in each arm. Advanced-technique traces appeared in 1/4 (25%) of three-candidate selections and 3/4 (75%) of five-candidate selections. Mean engine score 48.383 vs 84.71; mean latency 380.47 ms vs 576.98 ms. This is a tiny deterministic engine comparison, not a human-difficulty result.

## Aggregate and environment limitation

The complete `npm run bench:all` chain is not used as a release claim in this run. Earlier aggregate chains have exceeded this command environment time limit at the stress stage, so v1.17.0 executes release-critical components individually and packages their exact transcripts. No timed-out command is treated as a pass.

## Difficulty and product claims

The 8×8 fixture proves two specific additional forced cells on each complementary primary axis. The row fixture is a transpose of the column fixture, not a large independent puzzle family. The 12×12 active-work candidate demonstrates budget use but is solvable without five-line. Engine scores, technique traces and synthetic profiles are not human-difficulty data. Human calibration, real-player testing, physical Android profiling and actual browser Worker testing remain outstanding.
