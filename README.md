# NonoDream

**Current release · v1.23.0 · Worker Runtime Profiling & Stale-Job Cancellation**  
A fully adaptive, offline-first Nonogram game by PrasannaOne.

> **Game scope:** NonoDream is a conventional abstract Nonogram. Puzzles are grids of filled and empty cells with row and column clues. No photographs, imported artwork, image generation or object recognition are part of the game.

## What's new in v1.23.0

The production puzzle Worker now has a reproducible Node Worker-thread profile. It records generation latency, worker-isolate heap use, main-thread timer drift and active-job cancellation. Stale preloads are terminated on invalidation instead of being allowed to waste CPU in the background. See `benchmarks/NODE-WORKER-RUNTIME-PROFILE-V1.23.0.md`.

This release does not add a solving technique or change generator ranking, progress storage or player-model schema. The offline shell advances to v29.

## Retained v1.21.0 · Reasoning-Trace Accuracy

## What's new in v1.21.0

### Reasoning-trace accuracy

Nested line-pattern proofs now report the actual depth used by each rejected candidate, rather than inheriting the configured maximum. Difficulty analysis counts real nested proof branches, and the 440-sample engine-relative percentile reference has been regenerated against the corrected analyser. Advanced-technique trace counters now report per-event work deltas instead of repeating cumulative solver totals.

A deterministic 160-case audit across 8×8–15×15 recorded 7,461 trace steps and 19,572 committed deductions, with zero false contradictions, wrong commitments, duplicate cell attributions, forced-cell mismatches, removal-attribution mismatches or per-event work overcounts. See `benchmarks/REASONING-TRACE-AUDIT-V1.21.0.md`.

No new solving technique or save migration was introduced. The service-worker shell advances to v29.

## Retained v1.20.0 · Hybrid Adversarial Assurance

### Hybrid adversarial assurance

Added a deterministic 100-case stress corpus across 11×11–15×15 boards, five structural families and four reveal rates. Each paired-, three-, four-, five-line and grouped-band stage is bounded to 50,000 checks. Every commitment is compared with its known completion. The run recorded zero false contradictions, zero incorrect commitments and zero budget overruns; 66 cases solved and 34 safely stalled.

The stress run observed at most one hybrid re-propagation round and a maximum line candidate count of 495. Grouped-band work reached 42,396 checks in its heaviest case, below the 50,000 cap. Repeated timing probes show substantial first-run warm-up effects, so Node latency figures are not device-independent performance guarantees. This release adds assurance and diagnostics, not a new reasoning technique or a claim of global CSP consistency.

## Retained v1.19.0 · Grouped-Band Consistency

### Grouped-band consistency

The solver can now join two complete bands of rows or columns and test the combined assignments against every perpendicular clue domain. For an 11×11 board, the default layout is 5+3+3; 12×12 uses 5+4+3, 13×13 uses 5+5+3, 14×14 uses 5+5+4 and 15×15 uses 5+5+5. A pair of bands is checked together, not as independent mini-puzzles. Deductions can therefore cross band boundaries and travel between row and column groups through the shared domain state.

Every pair is all-or-nothing: the complete candidate Cartesian product multiplied by the number of perpendicular clues must fit the remaining 0–50,000 `maxGroupedLineChecks` budget before any candidate is removed. An over-budget pair is skipped, never partially pruned. Pairwise group support is a necessary-consistency filter, not a complete global CSP proof, so a surviving assignment is not a claim that the entire puzzle has been uniquely resolved.

### Targeted results and randomized sample

Two deterministic partial-board regressions demonstrate additional deductions beyond the existing paired/three/four/five-line baseline. The 11×11 5+3+3 fixture gains three additional committed cells after 19 candidate-pattern removals and 40,499 grouped crossing checks. The 15×15 5+5+5 fixture gains twelve additional committed cells after five candidate-pattern removals. Every committed cell matches its known completed grid.

The paired 220-case known-solution benchmark across 5×5–15×15 recorded zero false contradictions and zero incorrect commitments. Grouped pruning activated in 2/220 cases; one case gained an additional committed cell and the other produced candidate removals without an extra cell. Across the sample, five patterns were removed using 29,536 grouped checks, with 354 complete band-pair evaluations and 62 pairs skipped for budget. Grouped-arm solver time was 199.64 ms total, averaging 0.91 ms per case, with a 5.93 ms maximum in the root-level fresh-extraction rerun on Node v22.16.0 Linux/x64. This confirms the technique is selective and currently rare in this random sample; the hand-built regressions show targeted utility, not broad average gains.

### Adaptive and compatibility guardrails

Grouped-band reasoning is level 8 in the local technique catalogue. The background Worker budget remains zero until global mastery is at least 0.995 and the player has at least two five-line observations with readiness at least 0.92. The first grouped exposure window is 5,000 checks. Later budgets depend on the grouped-band posterior and are capped at 50,000. The foreground fallback and standalone difficulty analyser explicitly keep the budget at zero. No player-facing switch was added.

The existing Bayesian player-model schema 12 and progress key v6 are retained. Older schema-12 saves receive a neutral grouped-band posterior during normalisation, while earlier technique evidence is preserved. The service-worker shell advances from v26 to v27 and caches the new scheduler module for offline use in v1.19.0.

## Retained v1.18.0 · Shared Hybrid-Domain Propagation

The v1.18 solver replaced per-technique candidate reconstruction with one solver-invocation-scoped set of shared row and column domains. Sound pattern removals persist across advanced techniques; committed board cells filter the domains; only consensus across all remaining patterns can force a cell. If domains shrink without forcing a cell, the reasoning ladder restarts against those smaller domains until it reaches a fixed point or its bounded work is exhausted.

The 220-case v1.18 hybrid-domain sample recorded 159 solved and 61 safely stalled partial boards, with zero false contradictions and zero incorrect commitments. The change remains the foundation for the v1.19 grouped-band joins. Its Node timings do not represent Android or browser Worker performance.

## Retained v1.17.0 · Complementary Five-Line Axis Assurance & Worker Proof Observability

### Complementary row/column five-line proof assurance

The v1.16 solver introduced bounded five-line consistency across either rows or columns. This release adds a complementary, independently verified row-primary fixture so both primary axes have explicit regression coverage. The new 8×8 fixture is the transpose of the existing unique column-primary fixture; the row-mask oracle independently re-derived its clues and completed exact uniqueness verification. The four-line baseline stalls after 49,708 checks. Row-only five-line reasoning uses 11,303 checks, removes four candidate patterns and forces two cells. Independent opposite-value searches return zero completions for both forced values. A 25,000-check row-only run solves the complete fixture in 21,934 checks. The column-only path does not claim the row-primary proof.

### Per-candidate Worker proof accounting

Adaptive preload results now report five-line proof work for every candidate in a batch, rather than exposing only the selected candidate's counters. Each record includes its seed, check count, pattern removals, engine score, engine-relative percentile and selected status. Batch totals and maximum per-candidate work are reported separately. This makes it possible to distinguish a large configured budget from a candidate that actually consumed it, and to inspect work spent on candidates that were not selected. The counters are diagnostic metadata; they do not alter puzzle selection or player-facing UI.

A repeatable synthetic, fully-ready profile exercises the shared `generatePreloadedPuzzle` core in the same way the Worker message handler invokes it. On Node v22.16.0 Linux/x64, eight 12×12 batches (40 candidates) produced one candidate with actual five-line work: 49,912 checks and two pattern removals. Batch median latency was 314.02 ms, P90 378.01 ms and maximum 378.01 ms; maximum transient heap increase was 13,649.13 KiB, maximum post-GC retained heap delta 168.97 KiB and maximum RSS delta 31,016 KiB. The corresponding eight 15×15 batches (40 candidates) had no five-line activation; median latency was 568.70 ms, maximum 1,798.20 ms, maximum transient heap increase 22,067.52 KiB, post-GC retained heap delta 342.34 KiB and RSS delta 24,820 KiB. These are shared-core Node measurements, not browser Worker isolation or Android measurements. A separate unique 12×12 active candidate used 49,912 checks; an independent exact oracle confirmed one solution after 946,352 DFS nodes. That candidate also solves through other enabled reasoning, so it is an active-work example, not evidence that five-line reasoning is necessary to solve it.

### Compatibility and scope

No new reasoning technique or player-facing feature was added. Player-model schema 12 and progress key v6 are unchanged. Service-worker shell advances from v24 to v25 to refresh the updated adaptive-generator module. Five-line reasoning remains Worker-only and evidence-gated; foreground fallback and standalone analysis remain at zero. Engine scores and technique traces are not human-difficulty labels. Real-player calibration, physical Android profiling and real browser-Worker profiling remain outstanding.

## Retained v1.16.0 · Five-Line Consistency & Bounded Proof Safety

## v1.16.0 retained release details

### Five-line consistency reasoning

The solver adds a bounded `five-line-consistency` pass. It evaluates complete tuples of five row or column candidate patterns. A tuple survives only when every perpendicular clue domain contains at least one legal pattern supporting all five crossing states. The support table has 32 possible five-bit states. Participating domains are limited to seven candidate patterns, and the complete Cartesian product multiplied by the number of perpendicular lines must fit the remaining `maxFiveLineChecks` budget (0–50,000) before the group begins. An incomplete or over-budget group is never used to prune candidates. Groups that cannot fit are skipped; budget exhaustion remains distinct from a proven contradiction.

A deterministic 8×8 partial-board fixture demonstrates a deduction unavailable to the existing three-/four-line path. The four-line baseline stalls after 49,823 checks. A column-primary quintuple across columns `[1, 2, 3, 4, 7]` has domain sizes `[2, 4, 7, 4, 3]`; its complete group requires 5,376 crossing checks. The production five-line pass runs within a 6,000-check budget, removes candidate patterns and forces two cells. The independent row-mask oracle confirms the puzzle has exactly one solution (2,449 DFS nodes) and returns zero completions when either forced cell is assigned the opposite value. The five-line pass does not solve the entire puzzle; this fixture demonstrates two sound additional deductions.

The local Bayesian model adds a technique-specific `five-line-consistency` readiness posterior in schema 12 while preserving older evidence. Background Worker generation only opens the introductory 6,000-check window after global mastery ≥0.97 and at least two four-line observations with readiness ≥0.88. After two five-line exposures, sustained work requires five-line readiness ≥0.90; a 1,500-check re-probe is available only at mastery ≥0.995 when readiness remains low. The maximum is 50,000 checks. The synchronous app fallback explicitly sets `maxFiveLineChecks: 0`, and standalone difficulty analysis defaults to zero so it cannot accidentally run the Worker-only technique on the main thread.

The five-line benchmark checks 220 known-solution partial boards across 5×5–15×15 and five proof budgets. It recorded zero false contradictions and zero wrong deductions; five-line pruning activated in eight cases. This is sampled soundness evidence, not a formal proof and not human-difficulty calibration. The feature does not add a player-facing setting or change grid-size progression.

### Compatibility

Player-model schema advances from 11 to 12, adding a neutral five-line readiness prior while preserving previous global/technique evidence, outcomes and ratings. Progress key v6 is unchanged. Service-worker shell advances from v23 to v24. No player-facing UI, onboarding, game mode or save-format change was added.

## Retained v1.15.0 · Four-line solver assurance

### Four-line column-path assurance

The four-line solver now reports row-primary and column-primary work separately. A diagnostic-only `fourLineAxisFilter` lets regression tests exercise either primary axis in isolation; normal gameplay and puzzle generation continue to use both axes. The existing 11×11 partial-state fixture has been isolated: the column-primary pass alone forces both previously verified cells after removing five patterns and two propagation cycles, while the row-only pass removes no patterns. The combined pass reaches three propagation cycles, removes six patterns and forces two cells.

A seven-point budget sweep from 1 through 50,000 confirms that every four-line check stays within its configured cap. A tuple group is still all-or-nothing: no partial group can prune a candidate. New tests also reconcile row/column counters and independently reject the opposite values using the row-mask oracle.

No new player-facing feature, save migration, Bayesian threshold or reasoning technique was added. Player-model schema remains 11, progress key v6 is unchanged, the synchronous foreground four-line budget remains zero, and the offline shell cache advances to v23. These are engineering assurance results, not human-difficulty calibration.

## Retained v1.14.0: four-line reasoning & proof safety

### Four-line consistency reasoning

The solver now has a bounded, opt-in four-line consistency pass. It evaluates complete tuples of four row or column candidate patterns and retains a tuple only when every perpendicular clue domain has at least one legal pattern supporting all four crossing states. It only starts a quadruple when the complete worst-case crossing-check count fits the remaining 0–50,000 budget; a budget-incomplete quadruple is never pruned. The first 50,000-check sampling window opens at mastery ≥0.90 and remains open until two completed-puzzle exposures exist. After that, sustained work depends on four-line readiness ≥0.86; a low-readiness profile can receive only a 5,000-check re-probe at mastery ≥0.96. The pass runs only in background Worker generation. The synchronous foreground fallback explicitly sets its four-line budget to zero.

A hand-reviewed 11×11 partial-board fixture stalls with the existing three-line solver. Four-line consistency then removes six candidate patterns and forces two cells. A separate row-mask exact-search oracle independently confirms that assigning either opposite value leaves zero completions under the same initial marks. A second fixture is a generated, independently unique 15×15 puzzle: the solver stalls with four-line reasoning disabled, but the new pass removes eight patterns and forces three cells. The independent column-first exact oracle completed the uniqueness check at 492,954 nodes. The randomized benchmark also checks 220 known-solution partial boards across 5×5–15×15 and recorded zero false contradictions and zero wrong commitments; the new technique activated in 11 random cases. A separate 60-seed 15×15 generation sweep produced 60/60 valid puzzles, with one four-line activation and a 1,086.80 ms maximum generation time in the final rerun (the earlier recorded run peaked at 945.61 ms). These are bounded engineering checks, not a formal proof or human-difficulty calibration.

### Compatibility

The offline shell cache advances to v22. The local player-model schema advances from 10 to 11 to add a four-line readiness posterior. Existing Bayesian evidence, outcomes and feedback are retained; the new technique starts with zero observations. Progress storage key v6 is unchanged. No new player-facing setup, mode or toggle was added.

## What NonoDream is trying to do

NonoDream should meet different players where they are. New players start directly on a neutral 7×7 board; experienced solvers can demonstrate skill early and move to larger or logically harder puzzles without a long beginner grind. Progression accelerates only when play is both strong and accurate. Careful players progress steadily, and slow time is never a penalty.

Grid size and logical difficulty are separate. A challenging 10×10 can be a better fit than a routine 15×15. A player is never required to reach 15×15 to be considered skilled.

## Retained v1.13.0: three-line consistency reasoning

### Three-line consistency reasoning

The solver now has a bounded three-line consistency pass. It tests complete tuples of three row candidates (or three column candidates) and retains a tuple only when every perpendicular clue has a legal candidate supporting all three crossing states. Candidate patterns are removed only after the full Cartesian product for that line triple is checked. If the budget cannot cover the whole triple, that triple is left untouched. The first exposure is reserved for high-mastery profiles and later budgets depend on the technique's own Bayesian readiness. The Worker can use this reasoning; the synchronous foreground fallback explicitly sets its three-line budget to zero.

A hand-reviewed unique 5×5 partial-board fixture stalls under ordinary line logic but is solved by three-line consistency, which forces 13 cells in the recorded trace. A deterministic 220-case known-solution partial-board benchmark across 5×5–15×15 recorded zero false contradictions and zero wrong commitments; three-line pruning activated in three of those cases. This is bounded sampled evidence, not a formal proof or human-difficulty calibration.

### Retained v1.12.0: evidence-triggered expert candidate pool

The background preloader now evaluates five candidates instead of three when the local player model has sufficient evidence: global mastery at or above 0.74, repeated readiness evidence for line-pattern/paired-line reasoning, or strong readiness across at least two supported advanced techniques. Profiles without that evidence continue to use three candidates. The synchronous foreground fallback always stays at three to bound main-thread work when a Worker is unavailable or fails. Candidate-pool size participates in deterministic preload identity.

In an eight-seed paired 15×15 comparison using the same deterministic seeds and synthetic expert profile, selected puzzles with at least one advanced solver-trace technique increased from 4/8 (50%) to 7/8 (87.5%), and mean engine score increased from 59.692 to 79.979. Generation time also increased: mean 579.84 ms to 882.88 ms, with a 1,188.65 ms maximum in the five-candidate arm. All 11 distinct selected fingerprints were independently confirmed unique in completed bounded oracle searches. These measurements are engine-relative only; they do not establish perceived human difficulty.

### More balanced independent oracle search

The development-only row-mask oracle estimates the number of legal line patterns for rows and columns and chooses the lower-branching orientation as its primary DFS direction. This avoids always searching row-first when column clues are more restrictive. The exact-oracle contract is unchanged: only a completed search that finds one solution confirms uniqueness; a node-budget cap remains incomplete. The orientation choice is independently covered by a targeted fixture and reported by the full oracle benchmark.

### Compatibility

The app's offline shell cache advances to v22. The local player-model schema advances from 10 to 11 to add a technique-specific readiness posterior; existing Bayesian evidence, outcomes and ratings are retained, while the new technique starts with zero observations. Progress storage key v6 is unchanged. No player-facing setup screen, difficulty toggle or new game mode was added.

## v1.11.0 retained randomized proof-soundness assurance

### Randomized proof-soundness property checks

Added a deterministic property benchmark that builds 300 random valid solution grids across 5×5, 7×7, 10×10, 12×12 and 15×15, derives their clues, reveals random subsets of correct cells, and runs the production solver with bounded proof techniques. It checks that a valid partial board is never declared contradictory, revealed cells are preserved, and every committed deduction agrees with the known completion. The release run observed zero false contradictions and zero wrong commitments. This is strong sampled evidence, not a formal proof for every possible clue set or solver path. The existing forcing-pair hand-reviewed fixture remains a separate targeted test.

### Independent solver verification across the full supported range

The separate row-mask oracle now checks 126 deterministic generated puzzles across every supported size from 5×5 through 15×15. It retains 20 cases per size at 5×5–7×7, 12 per size at 8×8–10×10 and adds six per size at 11×11–15×15. Every completed oracle case must find exactly one solution and the production logical solver must reconstruct the exact generated board. Per-case node caps are 2,000,000 through 10×10 and 5,000,000 from 11×11 through 15×15. A cap hit is reported as incomplete, never as a uniqueness proof.

### Adversarial proof-budget checks

Added 72 low-budget solver runs across four grid sizes and six reasoning-budget profiles. They check that limited contradiction, forcing-pair, line-pattern and paired-line work does not produce a false contradiction or commit a cell that disagrees with a known valid solution.

### 15×15 performance and memory diagnostics

Added `npm run bench:stress`, which exercises experienced-profile adaptive generation with three 15×15 candidates and records latency plus Node heap/RSS observations. It uses the generator’s normal 500-attempt bound. The full suite runs an 8-sample smoke profile; `SAMPLES=20 npm run bench:stress` runs a longer standalone profile. These are development-host measurements, not representative Android or browser memory guarantees.

## Existing game and intelligence features

- Fully adaptive square grids from 5×5 to 15×15.
- Human-style deterministic solver with line-pattern deductions, line overlap, single-cell contradiction proofs, two-cell forcing proofs, nested line-pattern proofs, three-line consistency, four-line consistency, five-line consistency and paired-line consistency.
- Uniqueness checking before a new puzzle is accepted.
- Bayesian player model with global performance evidence and technique-specific readiness proxies.
- Accuracy-gated fast progression for strong solvers, steady progression for careful solvers and no penalty for slow play.
- Grid size and logical reasoning difficulty are independent.
- Optional Too easy / About right / Too hard feedback.
- Separate solution-pattern and clue-rhythm history to reduce repetition.
- Background pre-generation using a dedicated Worker, with a synchronous validated fallback.
- Offline-first PWA with versioned service-worker cache and old-cache cleanup.
- Local-only progress and learning data; no accounts or cloud telemetry.
- App-like touch gestures. Pinch zoom over the puzzle board remains intentionally disabled.

## Adaptive learning principles

1. **Natural first observation:** every new player starts directly on 7×7. No self-classification or setup step.
2. **Observed play:** foreground active time, fills, crosses, correct and incorrect placements, hints, undo, restarts and completed lines are recorded locally.
3. **Bayesian update:** completion quality updates the global posterior. Technique readiness is updated cautiously from the solver's validated reasoning path and assistance/accuracy evidence; it is a proxy, not direct observation of the player's thoughts.
4. **Grid progression:** strong clean and fast performance can jump several sizes; careful players progress one size at a time; difficult streaks first reduce logical challenge rather than shrinking the board.
5. **Candidate selection:** the engine uses a three-candidate baseline and expands to five background candidates only after sufficient mastery or technique-readiness evidence; its synchronous fallback remains at three. It ranks reasoning difficulty using an engine-relative percentile and uses novelty only as a tie-breaker.
6. **Background preparation:** the next puzzle is generated before the current puzzle is finished when the Worker is available.

## Development and verification

Requirements: Node.js 20 or newer. No runtime dependencies are required.

```bash
npm test
npm run check
npm run bench:calibration
npm run bench:natural-start
npm run bench:oracle
npm run bench:soundness
npm run bench:three-line
npm run bench:four-line
npm run bench:hybrid
npm run bench:five-line
npm run bench:five-line-worker
npm run verify:five-line-active-candidate
GRID_SIZE=15 SAMPLES=8 node --expose-gc benchmarks/five-line-worker-stress-benchmark.js
npm run research:five-line      # bounded deterministic fixture-search diagnostic
npm run bench:expert-pool          # full eight-seed expert-pool comparison
npm run bench:stress
SAMPLES=20 npm run bench:stress  # extended stress sample
npm run bench:all
```

`bench:all` includes generation, reasoning, paired-line, reference-corpus, diversity, clue-rhythm, nested-proof, feedback, progression, calibration, cold-start, independent-oracle, randomized proof-soundness, three-line, four-line and five-line consistency soundness, shared hybrid-domain propagation, the five-line Worker-preload shared-core stress diagnostic, four-seed expert candidate-pool smoke check, 15×15 stress/memory diagnostics and persona-simulation checks.

## v1.13.0 verification scope

The release report is `benchmarks/RELEASE-BENCHMARKS-V1.13.0.md`. The automated suite passed 144/144 and `npm run check` passed. The focused three-line benchmark passed 220/220 known-solution partial boards across 5×5–15×15 using budgets of 1, 250, 2,000, 12,000 and 50,000: zero false contradictions and zero incorrect commitments. The new technique activated in three random cases; a separate hand-reviewed unique 5×5 fixture was solved by three-line consistency, forcing 13 cells. The benchmark ran in approximately 82 ms on the development Node host.

The existing 126-case exact oracle, 300-case randomized proof-soundness benchmark and eight-seed v1.12 expert-pool comparison are retained as historical verification results, not rerun claims for this release. The new 220-case benchmark is sampled soundness evidence, not a formal proof. Human difficulty, real-player skill recognition and physical Android/browser performance remain unverified.

## v1.11.0 historical verification scope

Automated test results, syntax checks, full benchmark results, oracle runtime/node counts, memory observations, fresh-archive retesting and checksum are recorded in `benchmarks/RELEASE-BENCHMARKS-V1.11.0.md` and its linked raw transcripts. The independent oracle is a bounded deterministic sample, not a formal proof for every possible puzzle. Synthetic profiles are not human research. Difficulty remains engine-relative, not human-calibrated. Physical Android/browser QA remains outstanding.

## v1.8.0 historical release notes

### Independent solver assurance

The development suite now contains a separate row-mask oracle. It independently checks exactly one solution for 60 deterministic generated puzzles across 5×5, 6×6 and 7×7, then compares the production logical solver's completed board with the original generated solution. Run `npm run bench:oracle` for its timing report. This was a bounded small-grid correctness check, not a proof for all sizes and not a human-difficulty study.


### Natural cold start, no questions asked

A new player lands directly in a 7×7 puzzle. There is no onboarding questionnaire, experience selector, difficulty toggle or setup dialog. The first board is a neutral observation point, not a judgement about the player. NonoDream watches real solving behaviour and adapts grid size and logical challenge from completed play. A clean, accurate, fast first solve can open the fast lane immediately; careful players progress steadily, and slow time is never treated as failure. Existing saved boards resume normally. Legacy v1.6 self-placement metadata is discarded during migration.

The 7×7 starting point avoids both extremes: it does not force experienced players through a stack of tiny boards, and it gives a new player a manageable first puzzle. Grid size and logical difficulty remain independent.

### Engine-relative difficulty reference

The release includes 440 deterministic calibration samples: 40 unique, human-logic-solvable generated puzzles at each size from 5×5 through 15×15. Their per-size reasoning-score distributions are used to express a candidate's solver workload as an **engine-relative percentile**.

This makes candidate ranking less dependent on raw score scales and allows a 10×10 candidate to be compared with other 10×10 candidates using a known reference. Candidate ordering uses the engine-relative percentile first; solution-pattern and clue-rhythm novelty remain tie-breakers.

**Important:** this is not human difficulty calibration. It describes the current solver's relative workload on a generated reference set. It does not prove how real players experience difficulty. The data, generation script and validation script are included.

## Existing game and intelligence features

- Fully adaptive square grids from 5×5 to 15×15.
- Human-style deterministic solver with line-pattern deductions, line overlap, single-cell contradiction proofs, two-cell forcing proofs, nested line-pattern proofs, three-line consistency, four-line consistency, five-line consistency and paired-line consistency.
- Uniqueness checking before a new puzzle is accepted.
- Bayesian player model with global performance evidence and technique-specific readiness proxies.
- Exponential-style fast lane for fast, accurate solvers; one-step progression for patient solvers; slow graduation for persistent players.
- Speed only accelerates when the foreground timer and fill/cross accuracy are reliable. Slow time is never a penalty.
- Optional Too easy / About right / Too hard feedback.
- Separate solution-pattern and clue-rhythm history to reduce repetition.
- Background pre-generation using a dedicated Worker, with a synchronous validated fallback.
- Offline-first PWA with versioned service-worker cache and old-cache cleanup.
- Local-only progress and learning data; no accounts or cloud telemetry.
- App-like touch gestures. Pinch zoom over the puzzle board remains intentionally disabled.

## How adaptive progression works

1. **Natural first observation:** every new player starts directly on 7×7. No self-classification or setup step.
2. **Observed play:** active foreground time, fills, crosses, correct and incorrect placements, hints, undo, restarts and completed lines are recorded locally.
3. **Bayesian update:** completion quality updates the global posterior. Technique readiness is updated cautiously from the solver's validated reasoning path and assistance/accuracy evidence; it is a proxy, not direct observation of the player's thoughts.
4. **Grid progression:** strong clean and fast performance can jump several sizes; careful players progress one size at a time; difficult streaks first reduce logical challenge rather than shrinking the board.
5. **Candidate selection:** the engine evaluates a small batch, ranks reasoning difficulty using the engine-relative percentile, and uses novelty only as a tie-breaker.
6. **Background preparation:** the next puzzle is generated before the current board is finished when the Worker is available.

## Development and verification

Requirements: Node.js 20 or newer. No runtime dependencies are required.

```bash
npm test
npm run check
npm run bench:calibration
npm run bench:natural-start
npm run bench:oracle
npm run bench:all
```

Regenerate the 440-puzzle calibration dataset (offline, deterministic seeds):

```bash
npm run generate:calibration
```

`bench:all` includes generation, reasoning, paired-line, reference-corpus, diversity, clue-rhythm, nested-proof, feedback, progression, calibration, cold-start, independent-oracle and persona-simulation checks.

## v1.8.0 validation (historical)

- Automated tests: **124/124 passed**.
- JavaScript syntax check: passed.
- Full benchmark suite: passed, including 440 engine-relative calibration samples, five synthetic player profiles and 60 independent differential cases.
- Independent oracle: 60/60 unique puzzles and production-solver outputs matched the generated solutions.
- Oracle benchmark: 27.65 ms oracle time, 3.72 ms production solver time, 79.40 ms total wall time in the recorded Node/Linux run.
- Full transcripts: `benchmarks/TEST-RUN-V1.8.0-2026-11-22.md`, `benchmarks/CHECK-RUN-V1.8.0-2026-11-22.md`, and `benchmarks/RAW-RUN-V1.8.0-2026-11-22.md`. The final ZIP was extracted fresh and retested; see `benchmarks/FRESH-ARCHIVE-RETEST-V1.8.0.md`.

## v1.7.0 validation (historical)

- Automated tests: **122/122 passed**.
- JavaScript syntax check and full benchmark suite passed.
- New-profile cold-start: immediate 7×7, no onboarding prompt or skill-choice UI.
- Full transcripts: `benchmarks/TEST-RUN-V1.7.0-2026-11-22.md`, `benchmarks/CHECK-RUN-V1.7.0-2026-11-22.md`, and `benchmarks/RAW-RUN-V1.7.0-2026-11-22.md`.

## Previous v1.6.0 validation (historical)

- 440/440 calibration puzzles generated and validated, 40 per size, zero failures.
- 4/4 cold-start starting placements and first-completion transition checks passed.
- Engine-relative percentile maps are monotonic for all 11 sizes, with reference p50 mapping to 0.50.
- Automated tests: **124/124 passed**. JavaScript syntax check: passed. Exact transcript: `benchmarks/TEST-RUN-V1.6.0-2026-11-22.md`.
- Existing 55-puzzle human-reasoning reference corpus, adaptive progression simulations and save-migration checks remain in the package.
- `npm run bench:all` completed successfully, including generation, reasoning, uniqueness, diversity, progression, cold-start and synthetic persona checks. Full output: `benchmarks/RAW-RUN-V1.6.0-2026-11-22.md` and summary: `benchmarks/RELEASE-BENCHMARKS-V1.6.0.md`.
- Calibration generation was reproduced: 440/440 puzzles, 40 per size, zero failures.
- Clean-archive extraction and checksum verification are part of the release process.

Synthetic benchmarks verify code behaviour, not human outcomes. Physical-device QA remains deferred; desktop Node timings are not mobile guarantees.

## Project map

- `index.html` — game shell and gameplay interface.
- `web-port/app.js` — UI, active-time telemetry, save flow and puzzle lifecycle.
- `web-port/puzzle-engine.js` — puzzle generation, uniqueness and human-style logic solver.
- `web-port/bayesian-player-model.js` — local Bayesian learner, technique readiness and cold-start prior.
- `web-port/adaptive-controller.js` — grid progression and pace safety gates.
- `web-port/adaptive-generator.js` — candidate generation, difficulty ranking and novelty tie-breaks.
- `web-port/difficulty-analyzer.js` — reasoning trace analysis.
- `web-port/difficulty-calibration.js` — per-size engine-relative percentile reference.
- `web-port/puzzle-preloader.js` and `puzzle-worker.js` — background next-puzzle preparation.
- `benchmarks/` — deterministic corpus, raw calibration dataset, generation scripts and reports.
- `tests/` — automated regression, migration, adaptive and reasoning tests.
- `docs/NONODREAM-CHECKMAP.md` — master implementation checklist.
- `docs/HUMAN-PLAYTEST-PROTOCOL.md` — proposed privacy-preserving real-player calibration study; not yet executed.
- `NEXT-CHAT-HANDOFF.md` — exact state and next engineering tasks for another chat.

## Storage and privacy

Progress and the Bayesian profile remain in browser storage on the player's device. No gameplay upload or account system is implemented. The calibration reference is shipped static development data, not user telemetry.

## Versioning

The exact current version, model schema, service-worker cache version and archive name are recorded in `VERSION.md`. The complete archive is `NonoDream-v1.23.0-Development.zip`.

## v1.8.0 validation (historical) additions

- `benchmarks/independent-row-mask-oracle.js` — independent exact row-mask enumeration used only in tests and benchmarks.
- `benchmarks/independent-oracle-benchmark.js` — reproducible 126-case differential benchmark.
- `benchmarks/performance-stress-benchmark.js` — 15×15 experienced-profile adaptive generation latency and Node memory diagnostics.
- `tests/independent-oracle.test.js` — independent uniqueness and production-solver agreement regression.
- `docs/TECHNICAL-AUDIT-V1.7.0.md` — source-based baseline audit and prioritized next work.

Worker-thread profiling can be reproduced with `npm run bench:worker-profile`. The benchmark uses Node Worker threads and is not a substitute for browser or Android testing.
