## 1.25.0 · Polished Input, Palette Contrast & Leaner Runtime · 2026-12-04

- Replaced per-cell pointer/click/keyboard handlers with four delegated board-root listeners. Cached cell and clue nodes are reused for updates and completion feedback.
- Corrected all six theme grid-boundary contrasts to at least 3:1 against the cell surface; primary text stays at least 4.5:1 against the background.
- Aligned theme swatches and browser theme-colour metadata, and changed unloaded font-family references to native platform stacks.
- Removed obsolete multi-mode workspace runtime wrappers, unreferenced engine/model helpers and CSS for controls no longer present in the interface.
- Migrated active progress into the single-journey v7 key. The conversion preserves selected profile state, current board, hints, action telemetry, elapsed time, completed levels, points and pattern histories. Legacy source saves remain as rollback-safe migration inputs until a full reset.
- Added regression coverage for delegated board input, palette contrast, theme metadata and save migration. App shell advances v37→v38; player-model schema 12 is unchanged.

## 1.24.4 · Calm Settings & Responsive Play · 2026-12-04

- Rebuilt Settings as a compact, non-scrolling palette chooser. Optional challenge feedback and the local learning profile now open in separate, short popups.
- Bounded the visible learning summary so it stays readable without turning into a long report. Learning-only and full-game resets remain available from the progress popup.
- Moved Fill and Cross into one centred dock beneath the board, with larger, easier-to-reach targets on phones and desktop.
- Softened the 5-cell band separators so they remain discernible without overpowering ordinary grid lines.
- Refined the desktop workspace and retained mouse, touch, drag and keyboard interaction. Puzzle generation, solver behaviour, progression, points, progress key v6 and player-model schema 12 are unchanged.
- Advanced the offline app-shell cache from v36 to v37.

## 1.24.3 · Quiet Completion & Share Identity · 2026-12-03

- Removed difficulty-rating prompts from every completion screen; optional feedback is now tucked into Settings and only applies to the most recently completed puzzle.
- Removed recurring Ko-fi completion prompts. Added a quiet Support link in About.
- Introduced a distinct NonoDream 5×5 puzzle-mark app icon.
- Added minimal Open Graph and Twitter large-image metadata with a 1200×630 share card.
- Bumped the offline app-shell cache from v34 to v35.

## 1.24.2 patch · Reference Control Polish · 2026-12-03

- Matched the restart icon and button treatment to the original Nonogram UI.
- Removed the numeric hint-cost badge while retaining hint purchase logic and accessible cost feedback.
- Bumped offline shell cache v33 → v34.

## 1.24.2 · Minimal Action Dock · 2026-12-03

- Removed Undo and Redo buttons, handlers, keyboard shortcuts and the underlying board move-history stacks. The action dock now contains only Fill and Cross.
- Rebalanced portrait and compact-landscape layouts for the two remaining controls.
- Kept old saves compatible while discarding obsolete undo counters from active progress and learning records.
- Preserved puzzle generation, solver behaviour, progression, points, progress key v6 and player-model schema 12.
- Advanced the offline service-worker shell from v32 to v33.

# Changelog

## 1.24.0 · Mobile Board Clarity & Touch Controls · 2026-12-01

- Fixed 5-cell grouping lines so 5×5 and 7×7 boards do not show a misleading divider through the middle; 10×10 and 15×15 retain their intentional 5-cell bands.
- Increased the separation and contrast of row and column clue runs so sequences such as `3 2` and `1 1 1 1` remain readable on compact screens.
- Reduced the default grid stroke weight and refined the bottom action controls for more consistent tap targets, labels and disabled states.
- Changed the restart glyph to a distinct circular refresh mark and clarified its tooltip.
- Added regression tests for 5-, 7-, 10- and 15-cell divider positions; the fresh archive passed 204/204 tests and syntax checks.
- Advanced the offline service-worker shell from v30 to v31. Progress key v6 and player-model schema 12 are unchanged.

## 1.23.0 · Worker Runtime Profiling & Stale-Job Cancellation · 2026-11-26

- Added a Node Worker-thread benchmark that imports the production puzzle Worker and measures generation latency, worker-isolate heap, process RSS observation and main-thread timer drift.
- Profiled 8×8, 10×10, 12×12 and 15×15 generation with three candidates, plus 15×15 with five candidates. All five cases generated solved puzzles.
- Active 15×15 five-candidate cancellation completed in 1.44 ms with no late result.
- Fixed stale preload invalidation: pending Worker jobs are now terminated immediately; the next request creates a fresh Worker lazily.
- Added regression coverage for cancellation, stale-message rejection and worker recreation.
- Advanced service-worker shell v28→v29 for the updated cached preloader. Progress key v6 and player-model schema 12 remain unchanged.
- Browser Worker and physical Android profiling remain outstanding; Node Worker results are not represented as device measurements.

## 1.22.0 · Generator Trace-Selection Audit · 2026-11-26

- Added a deterministic 330-puzzle nested-proof activation sweep across 5×5–15×15 and a 150-candidate production-profile selection comparison.
- Confirmed the legacy nested-event score overstated four controlled candidates by 35.75 aggregate points; corrected traces counted five actual nested branches.
- Under the production expert profile, corrected scoring changed no selections across 30 five-candidate batches and produced no candidate failures.
- Re-ran the 20-seed 15×15 expert candidate-pool comparison: advanced-technique selections increased from 35% (3 candidates) to 70% (5 candidates), with generation time increasing from 463 ms to 698 ms mean.
- Kept generator ranking policy unchanged; no runtime asset, save schema, progress key or service-worker cache change.

## 1.21.0 · Reasoning-Trace Accuracy · 2026-11-26

- Corrected nested line-pattern proof depth so traces report the deepest proof actually used, not the configured depth ceiling. Rejected branches retain their own depth and nested-probe counts.
- Difficulty analysis counts actual nested rejected-pattern proof branches; analyser version advances to v14. Regenerated the 440-sample engine-relative difficulty reference with the corrected analyser; all 440 samples passed.
- Changed advanced-technique check counters in traces to per-event deltas rather than cumulative solver totals, including row/column four-/five-line breakdowns.
- Added a deterministic 160-case trace-attribution audit covering exact forced-cell totals, unique cell attribution, technique removal reconciliation and work-counter overcounting. Zero failures across all six integrity categories.
- No new solving technique, UI, save migration, progress-key or player-model schema change. Service-worker shell advances v27→v28.

## 1.20.0 · Hybrid Adversarial Assurance · 2026-11-25

- Added a deterministic 100-case adversarial stress benchmark for shared hybrid-domain and grouped-band reasoning across 11×11–15×15 boards.
- Covered checkerboard, vertical-stripe, diagonal, quadrant and seeded-random structures at four reveal rates, with independent 50,000-check caps for paired-, three-, four-, five-line and grouped-band work.
- All 100 cases preserved known input cells and matched every solver commitment to the known completion; zero false contradictions and zero budget overruns. 66 solved and 34 safely stalled.
- Maximum hybrid re-propagation rounds: one. Maximum line candidate count: 495. The heaviest grouped-band case used 42,396/50,000 checks.
- Added a 25-case adversarial automated regression and `npm run bench:hybrid-stress`; Node/Linux mean 3.470 ms, median 0.135 ms, P90 7.226 ms, maximum 34.227 ms in the recorded run.
- Repeated timing probes exposed substantial cold-start/JIT effects. Measurements are Node/Linux synthetic results, not Android/browser guarantees.
- No solver algorithm, reasoning technique, UI, save schema, progress key or service-worker shell change.

## 1.19.0 · Grouped-Band Consistency · 2026-11-24

- Added pairwise whole-band consistency over contiguous row and column groups. The 11×11 layout is 5+3+3; 15×15 is 5+5+5, with explicit layouts for 12×12 through 14×14.
- Each pair of complete bands is checked against every perpendicular clue domain. Pruning occurs only after the complete Cartesian product and crossing count fit the remaining 0–50,000 budget; an over-budget pair is skipped untouched.
- Added grouped-band diagnostics, a level-8 reasoning trace and a dedicated local Bayesian readiness posterior. The initial Worker window requires mastery ≥0.995 plus repeated five-line readiness; later work depends on grouped-band's own observations.
- Kept grouped-band reasoning disabled on the foreground fallback and in standalone difficulty analysis. Added the scheduler module to service-worker shell v27.
- Preserved player-model schema 12 and progress key v6. Older schema-12 player models automatically receive a neutral grouped-band prior with prior technique evidence retained.
- Added 11×11 and 15×15 targeted partial-board regressions and a paired 220-case known-solution benchmark. The random sample activated grouped pruning in 2/220 cases, with zero false contradictions and zero wrong commitments; this is bounded evidence, not a formal proof or human-difficulty study.


## 1.18.0 · Shared Hybrid-Domain Propagation · 2026-11-23

- Reworked advanced solver propagation so three-line, four-line, five-line and paired-line consistency share one solver-local row/column candidate-domain state instead of rebuilding independent domains at each stage.
- Retained every sound, complete-proof candidate elimination across later techniques. Board deductions filter shared domains monotonically; removed candidates are never reintroduced during the same solver invocation.
- Added row/column domain consensus and bounded fixed-point re-propagation. If an advanced technique removes patterns without forcing a cell, the ordered reasoning ladder runs again against the reduced domains.
- Added result diagnostics for shared-domain pattern prunings, board-filter removals and re-propagation rounds.
- Both independently unique 8×8 fixtures formerly used to demonstrate five-line deductions now solve from blank using combined three-/four-line reasoning with five-line checks disabled. Stored v1.17 post-four-line-stall states preserve isolated row-primary and column-primary five-line regression tests.
- Added `bench:hybrid` with 220 deterministic known-solution partial boards across 5×5–15×15: 159 solved, 61 safely stalled, zero false contradictions, zero incorrect commitments, 617 shared-domain prunings, 769 board-filter removals and nine re-propagation rounds.
- Added shared-core Worker-preload stress results at 12×12 and 15×15. These are Node measurements, not browser Worker or Android measurements; 15×15 saw no five-line activation in the sample.
- No new technique, model migration, progress-key migration or player-facing feature. Player-model schema 12 and progress key v6 are unchanged; service-worker shell advances v25→v26.

## 1.17.0 · Complementary Five-Line Axis Assurance & Worker Proof Observability · 2026-11-23

- Added the transposed, independently unique row-primary 8×8 five-line fixture. The row-only pass demonstrates two forced cells beyond the four-line stall; column-only and row-only behavior are independently isolated.
- Added complete candidate-level five-line work diagnostics to adaptive preload results, including checks, pattern removals, engine score, engine-relative percentile and selected status, plus batch totals.
- Added a synthetic fully-ready Worker-preload shared-core stress benchmark with per-candidate proof accounting and Node heap/RSS diagnostics.
- Observed one 12×12 candidate using 49,912 of 50,000 checks in the 8-run/40-candidate profile; 15×15 profile completed 8/8 batches without five-line activation.
- No new logic technique, player-facing control, save migration or Bayesian schema change. Schema 12 and progress key v6 are retained; service-worker shell advances v24→v25.
- Added exact fixture verification, Worker diagnostic regression, benchmark transcripts and updated release documentation/handoff.

## 1.16.0 · Five-Line Consistency & Bounded Proof Safety · 2026-11-23

- Added bounded five-line consistency over complete row/column quintuples, with 32 crossing states, maximum seven patterns per primary domain and a strict 0–50,000 all-or-nothing check budget.
- Fixed the `research:five-line` npm script to resolve to the packaged `research-five-line-consistency.mjs` file; added release-integrity coverage for script/file consistency.
- Added a deterministic independently unique 8×8 fixture where the four-line baseline stalls; the five-column proof forces two additional cells. The independent exact oracle found one solution in 2,449 nodes and zero completions for either opposite cell assumption.
- Added a 220-case known-solution randomized benchmark across 5×5–15×15: zero false contradictions, zero wrong deductions, five-line pruning in 8 cases and a maximum observed 49,999 checks.
- Added five-line readiness to the local Bayesian player model (schema 11→12) while preserving existing posterior evidence, outcomes and ratings. Introductory 6,000-check exposure requires mastery ≥0.97 and repeated four-line readiness; later work depends on its own five-line posterior.
- Kept the technique Worker-only. The synchronous foreground fallback and standalone difficulty analyser use a zero five-line budget.
- Added five-line fixture, regression tests, reproducible search script, benchmark and release-integrity checks.
- Updated README, architecture, master checklist, decision log, file map, version marker, release notes, benchmark report and next-run handoff.
- Progress key v6 is unchanged; service-worker shell advances v23→v24. No player-facing settings or modes were added.

## 1.15.0 · Four-Line Solver Assurance & Axis Verification · 2026-11-23

- Added row-primary and column-primary four-line diagnostics: independent check totals and pattern-removal counts are returned with solver results and traces.
- Added diagnostic-only `fourLineAxisFilter` with `both` (default), `rows` and `columns` values so each implementation path can be tested independently without changing production generation behavior.
- Isolated the 11×11 proof fixture: column-only consistency forces the two oracle-verified cells after five pattern removals and two propagation cycles; row-only consistency removes no patterns.
- Added seven budget-boundary cases from 1 to 50,000 checks. All runs stay within budget and incomplete tuple groups are never used for pruning.
- Full automated tests: 158/158 passed. Syntax checks passed. Independent oracle: 126/126. Existing proof-soundness corpus: 300/300. Four-line randomized known-solution cases: 220/220 with zero false contradictions and zero wrong deductions.
- No player-model migration or progress storage migration; player-model schema 11 and progress key v6 remain unchanged.
- Bumped service-worker shell to v23.

## 1.14.0 · Four-Line Reasoning & Proof Safety · 2026-11-23

- Added bounded `four-line-consistency` over complete quadruples of row/column candidate masks, with 16-state perpendicular support masks and an all-or-nothing 0–50,000 check budget.
- Added a hand-reviewed 11×11 partial-state fixture where the three-line solver stalls; four-line consistency removes six candidate patterns and forces two cells. An independent row-mask DFS rejects both opposite values under the same initial marks.
- Added 220 deterministic known-solution partial-board soundness cases across 5×5–15×15 and four budgets; observed zero false contradictions and zero wrong commitments, with four-line pruning active in 11 cases.
- Added four-line-specific Bayesian readiness in player-model schema v11. The first 50,000-check sampling window opens at mastery ≥0.90 until two completed-puzzle observations exist; subsequent sustained exposure requires readiness ≥0.86, with a 5,000-check re-probe only at mastery ≥0.96.
- Kept four-line reasoning in the background Worker only; synchronous foreground fallback budget remains zero.
- Bumped service-worker shell to v22. Progress storage key v6 is unchanged.
- Added `npm run bench:four-line` to the complete benchmark chain.

## 1.13.0 · Three-Line Reasoning & Solver Hardening · 2026-11-23

- Added `three-line-consistency`, a bounded higher-order reasoning pass that evaluates complete triples of row or column candidate patterns against all perpendicular line domains.
- Added all-or-nothing tuple-budget handling: a triple is never pruned unless its full Cartesian product fits and is completely checked.
- Added a hand-reviewed unique 5×5 partial-board fixture that stalls under ordinary line logic and is solved by the new technique, forcing 13 cells.
- Added 220 deterministic known-solution partial-board checks across 5×5–15×15 with five proof budgets; zero false contradictions and zero wrong commitments.
- Added a technique-specific Bayesian readiness posterior and a conservative first-exposure threshold; existing saves migrate by adding a neutral prior without losing prior evidence.
- Kept three-line reasoning in the background Worker path only; the synchronous foreground fallback explicitly uses a zero budget.
- Bumped player-model schema to v10 and service-worker shell to v21. Progress storage key v6 is unchanged.
- Added `npm run bench:three-line` and included it in `bench:all`.
- Human difficulty calibration and physical Android/browser profiling remain unverified.

# NonoDream changelog

## 1.24.1 · Visual Harmony & Action Dock · 2026-12-02

- Restored the original Nonogram-style circular, icon-led action dock with four equal controls: Undo, Redo, Fill and Cross. Redo stays visible and only appears muted when no redo action is available.
- Moved Share into the header next to the heart and Settings controls.
- Refined Settings and About sheets while preserving NonoDream learning controls and existing game behaviour.
- Preserved v1.24.0 clue/grid clarity improvements; advanced the offline shell to v32.


## 1.12.0 · Evidence-Triggered Expert Candidate Selection · 2026-11-22

- Added evidence-triggered five-candidate generation for the background Worker preload when global mastery or advanced technique-specific evidence meets conservative thresholds. Other profiles retain three candidates.
- Kept the synchronous foreground fallback at three candidates, avoiding a larger main-thread fallback workload.
- Added deterministic paired 15×15 expert-pool comparison. In eight paired seeds, advanced solver-trace presence moved from 4/8 to 7/8 and mean engine score from 59.692 to 79.979. Mean generation time rose from 579.84 ms to 882.88 ms; five-candidate maximum was 1,188.65 ms.
- Independently confirmed all 11 distinct selected puzzle fingerprints unique in the completed bounded oracle checks for this sample. This is engine-trace evidence, not human difficulty calibration.
- Improved the independent development oracle to choose the lower-estimated-branching orientation (rows or columns) for primary DFS; added orientation regression coverage and benchmark diagnostics.
- Bumped the offline service-worker shell to v20. Progress key v6 and player-model schema 9 are unchanged; no save migration or player-facing UI change was required.

## 1.11.0 · Randomized Proof-Soundness Assurance · 2026-11-22

- Added a deterministic randomized proof-soundness benchmark covering 300 known-valid partial-board cases across 5×5, 7×7, 10×10, 12×12 and 15×15.
- Each case derives clues from a known binary solution, reveals a random subset of correct cells, and checks that bounded solver reasoning neither invents a contradiction, changes known input, nor commits an incorrect cell.
- Added a 125-case regression test to the normal automated suite and integrated `bench:soundness` into `bench:all`.
- The first benchmark run completed 300/300 cases with zero false contradictions and zero incorrect commitments; 239 completed and 61 safely stalled.
- No production solver, gameplay UI, player-model schema, progress key or save format changed. Service-worker shell remains v19 because no cached runtime asset changed.

## v1.9.0 · Solver Assurance & Proof-Budget Hardening · 2026-11-22

- Extended the independent row-mask oracle to 8×8, 9×9 and 10×10 with 36 new deterministic generated puzzles; retained 60 previous 5×5–7×7 cases.
- Added a 2,000,000 DFS-node per-case cap and explicit incomplete/budget-exhausted reporting. The oracle never equates a capped search with uniqueness.
- Added solver `stopReason` and `proofBudgetExhausted` result metadata while preserving the existing `status` values and gameplay behavior.
- Added regressions distinguishing invalid input, proven contradiction, ordinary deduction stall and proof-budget-exhausted stall.
- Bumped the service-worker shell cache to v18; progress key v6 and player-model schema 9 are unchanged.
- No player-facing UI, onboarding, save format or adaptive progression behavior changed.


## v1.8.1 · Documentation Reconciliation · 2026-11-22

- Corrected the master checklist: new journeys start directly on a neutral 7×7 board, without beginner-first onboarding or a starting-size questionnaire.
- Added an explicit current cold-start checklist covering first-board behavior, migration, reset behavior and the limits of synthetic recognition tests.
- Reconciled architecture documentation with player-model schema 9 and service-worker shell v17.
- Added decision D-044 to supersede the historical 5×5 and self-placement decisions for current behavior.
- Documentation-only patch; no runtime code or saved-data formats changed.


- Added an independent row-mask Nonogram oracle for bounded 5×5, 6×6 and 7×7 verification. It does not call the production solver or uniqueness checker.
- Added 60 deterministic generated-puzzle differential cases. Each case independently verifies exactly one solution, then compares the production logical solver's completed board with the generator's original solution.
- Added `npm run bench:oracle` and included it in `npm run bench:all`.
- Added an explicit limitation: this differential sample strengthens small-grid correctness confidence but does not prove correctness for every supported grid or calibrate human difficulty.
- No gameplay, UI, save schema, storage key, service-worker cache or runtime asset changed.

## v1.7.0 · Natural Adaptation & Engine-Relative Difficulty

- Removed the unwanted first-run experience selector and all onboarding choice UI.
- New players enter a neutral 7×7 puzzle immediately. The game learns from actual play, not a self-reported skill label.
- Clean, accurate, fast completions can unlock rapid grid progression; slower play remains unpenalised.
- Removed obsolete placement metadata during schema v9 normalisation while preserving active boards and observed history.
- Full reset now starts a fresh puzzle directly; learning-only reset carries the current board size forward.
- Removed the cold-start prompt module and its styling; bumped offline shell cache to v17.
- Retained engine-relative difficulty calibration and all existing puzzle-generation/reasoning systems.

# NonoDream changelog

## 0.9.0 · Clue Rhythm · 2026-11-22

- Added `clue-diversity.js`, a 34-feature normalised descriptor plus canonical per-line clue tokens for row and column clue structure.
- Clue signatures are orientation-invariant and can be compared across supported grid sizes. Novelty blends aggregate-feature distance (55%) and canonical token-multiset distance (45%).
- Added a bounded 32-entry local clue-history window, persisted on completion and supplied to the background preloader.
- Candidate ranking now uses provisional logical difficulty first, solution-pattern novelty second and clue-rhythm novelty third. The novelty dimensions only break ties and never reject a valid puzzle.
- Migrated progress from storage key v5 to v6 while preserving progress, current puzzle, points, player learning and existing solution-pattern history. Clue history begins empty for existing saves.
- Added clue-rhythm unit tests, save migration tests, preload identity tests and an all-grid, three-profile benchmark.
- Added the clue-diversity module to the offline service-worker app shell and bumped the shell cache to v9.
- Updated README, architecture, decisions, checklist, release notes and version handoff.

## 0.8.1 · Documentation clarification

- Clarified that NonoDream is an ordinary abstract Nonogram game. No picture generation, photo import, external artwork or object recognition is part of the product.
- Clarified that solution-pattern detection operates only on binary filled/empty grids.

## 0.8.0 · Journey Diversity

- Added canonical solution-grid signatures across all eight rotations/reflections.
- Rejected exact symmetry-equivalent repeats at all supported sizes and conservatively filtered near-identical solution grids on 8×8 and larger.
- Stored up to 32 recent solution signatures locally and included the history in worker preload identity.
- Kept pattern novelty separate from logical difficulty.


## 1.0.0 · Nested Logic · 2026-11-22

- Added bounded depth-two nested line-pattern contradiction proofs for experienced Bayesian profiles.
- Added a hand-reviewed 7×7 unique puzzle that stalls with depth one and solves with depth two.
- Preserved child deduction chains and nested proof summaries with strict trace limits.
- Added explicit elimination-only trace entries when patterns are disproven but no cell can yet be committed.
- Added `getGenerationLinePatternDepth()` with first-exposure, observation-count and readiness gates.
- Included nested proof depth and nested probe counts in adaptive candidate metadata and difficulty analysis.
- Added `npm run bench:nested`, extended the full-grid generation benchmark to print nested depth, and expanded tests for expert 15×15 generation.
- Updated README, architecture, decisions, check map, version marker and release notes.
- Bumped the service-worker cache to v10. The progress schema/key remains v6; no save migration is required.


## 1.1.0 · Human Feedback Loop · 2026-11-22

- Added optional Too easy / About right / Too hard feedback to the puzzle-completion dialog. Feedback never blocks Next.
- Added a bounded recent difficulty-feedback store to local Bayesian model schema v4, keyed by level and puzzle fingerprint. Re-rating the same replay replaces the previous rating.
- Added a recency-weighted candidate-percentile adjustment capped at ±0.27. It affects candidate choice only, not mastery or grid-size progression.
- Included feedback in deterministic worker-preload identity; ratings invalidate stale preloads and queue a replacement.
- Added migration tests from model schema v3 to v4 without losing Bayesian evidence.
- Removed the unimplemented cross-line domain-consistency technique from the advertised solver catalogue and added registry parity tests.
- Bumped package to v1.1.0 and service-worker shell to v11. Progress save key remains v6.
- Added `bench:feedback`, detailed release notes and a new-chat handoff guide.


## 1.2.0 · Adaptive Challenge Control · 2026-11-22

- Made repeated explicit challenge feedback effective on the very next grid: at least two matching ratings among the latest three create a one-shot next-size adjustment, even when the Bayesian mastery target is far away. The adjustment is consumed only after the new puzzle state has been saved and rendered successfully; restored boards, replay and failed generation leave it pending.
- Preserved the strict one-step progression cap and 5×5 / 15×15 boundaries; mixed feedback and one-off ratings do not force a size change.
- Kept all ratings separate from Bayesian mastery and technique-readiness posteriors.
- Hardened feedback-save normalization by dropping records with invalid levels or puzzle fingerprints.
- Added regression coverage for direct feedback steering, mixed ratings, grid boundaries and malformed records.
- Added a combined benchmark command and a versioned full-release diagnostic report.
- Bumped package to v1.2.0 and service-worker shell to v12. Player-model schema moved v4→v5; progress storage key remains v6.


## 1.3.0 · Paired-Line Intelligence · 2026-11-22

- Added sound paired-line consistency: pairs of complete row/column candidates are checked against every crossing line domain; unsupported line patterns are removed only after complete partner-domain scans.
- Made the paired-line search strictly budgeted (maximum 50,000 checks); domains above 64 patterns are skipped, and partially scanned domains retain all untested candidates.
- Added a hand-authored unique 5×5 reasoning fixture that stalls under basic line deductions but is solved by paired-line consistency without guessing.
- Added strict budget-boundary tests, repeatability checks and a deterministic 360-board soundness sweep across 5×5–10×10.
- Added paired-line technique exposure to the local Bayesian model and adaptive budget gating; schema-5 evidence migrates to schema 6, with a conservative empty prior for the new technique.
- Added paired-line proof counts to difficulty analysis and adaptive candidate metadata. Difficulty remains provisional and not human-calibrated.
- Added a 55-puzzle reference corpus (five per grid size, 5×5–15×15), each verified for clue consistency, exact uniqueness and solver reconstruction.
- Added `bench:paired` and `bench:corpus`, and included both in `bench:all`.
- Updated README, architecture, decisions, master check map, project file map, release notes, version marker and next-chat handoff.
- Bumped package to v1.3.0 and service-worker shell to v13. Progress key remains v6.

## v1.4.0 · Foreground Time & Interaction Telemetry · 2026-11-22

- Fixed the background-time bug: completion time now accumulates only while the game document is foreground-visible, using a monotonic clock.
- Pause and persist on hidden visibility, pagehide and browser freeze; resume on visibility/pageshow/resume.
- Legacy wall-clock timestamps are not interpreted as active duration. Existing saves safely migrate with zero known active milliseconds unless an accumulated active total exists.
- Track fill/cross/erase actions separately, correct and incorrect fill/cross placements, completed rows and columns, alongside existing hints, mistakes, undo and restart counts.
- Persist fill/cross accuracy and foreground elapsed time in local Bayesian outcome history. Time is retained for calibration but is not yet used to penalise slow solvers or accelerate progression.
- Add six focused tests for foreground timer arithmetic, background exclusion, legacy migration, cross/fill accuracy and telemetry persistence.
- Bump package to 1.4.0, player-model schema to 7 and service-worker shell to v14. Progress key remains v6.
- Refresh README, architecture, decisions, file map, master checklist, version marker and next-chat handoff.


## 1.5.0 · Fast-Lane Adaptive Progression · 2026-11-22

- Replaced fixed one-size progression with an accuracy-gated fast lane of up to four grid sizes for strong, repeated fast completions.
- Kept patient accurate progression to one size at a time; slow and untimed completions are never penalised.
- Used foreground active time per cell as a positive-only accelerator, gated by quality evidence, hints, mistakes and fill/cross accuracy.
- Added a modest pace boost to candidate difficulty percentile so skilled fast players receive more complex reasoning earlier.
- Added a remembered soft preferred grid size from the latest `About right` rating, allowing 10×10 specialists to remain at 10×10 while logic difficulty varies.
- Made `About right` suppress automatic tempo-based challenge ratcheting until the player changes their rating.
- Included pace signal in Worker preload identity and shared the same candidate difficulty selection between foreground and Worker paths.
- Added `bench:progression` and synthetic tests for fast expert, patient accurate, fast inaccurate and 10×10 specialist behaviours.
- Updated project documentation and handoff map. Package bumped to v1.5.0; service-worker shell to v15. Player-model schema 7 and progress key v6 remain unchanged.

- Final progression review: a repeated difficult streak now holds the current grid size and eases logical candidate difficulty instead of automatically shrinking the board. After three consecutive completions at the same size, a persistent player graduates one size with logic kept gentle. Only repeated explicit `Too hard` feedback requests a one-step grid reduction. Added anti-bounce and slow-graduation regressions and synthetic benchmark cases.
- Tightened the fast lane: multi-size jumps and automatic tempo difficulty boosts now require at least 90% weighted fill/cross accuracy in addition to strong Bayesian evidence. Legacy outcomes with missing accuracy counters continue steadily rather than being assumed expert.


## v1.6.0 · Cold-Start Placement & Engine-Relative Difficulty

- Added a one-time 5×5 / 7×7 / 8×8 / 10×10 starting-point selection for new journeys only. It is not a persistent Easy/Normal/Hard mode.
- Added a generation-only self-assessment prior (0.30 / 0.40 / 0.56 / 0.72) while leaving the stored Bayesian posterior untouched. The first completed puzzle replaces this temporary prior with measured gameplay.
- Added a 440-puzzle seeded reference set, 40 valid unique human-logic-solvable puzzles at each size from 5×5 through 15×15.
- Added size-normalised engine-relative difficulty percentiles to analysis and candidate selection.
- Added model schema v8, old-save migration coverage, new cold-start tests, calibration tests and benchmark commands.
- Learning-only reset keeps the current grid as a carry-forward starting point; full reset opens the starting-point dialog again.
- Service-worker shell bumped to v16 and the new modules are included in the offline app shell.
- Explicit limitation: calibration measures this solver's relative workload and is not a human difficulty study.


## 1.6.0 · Cold-Start Placement & Engine-Relative Difficulty · 2026-11-22

- Added a one-time first-run placement prompt with 5×5, 7×7, 8×8 and 10×10 starting choices. This is a start estimate, not a permanent difficulty mode.
- Added temporary generation-only self-assessment priors without modifying the stored Bayesian posterior. First completed-puzzle evidence takes over.
- Existing journeys bypass the prompt. Learning-only reset carries the current grid size forward; full reset opens the placement prompt again.
- Added 440 unique, deterministic, human-logic-solvable generated calibration samples: 40 per grid size across 5×5–15×15, with zero failures.
- Added per-size engine-relative difficulty percentiles to analysis and candidate ranking. Solution-pattern and clue-rhythm novelty remain tie-breakers.
- Added reproducible calibration generation and validation commands, cold-start benchmark and migration tests.
- Bumped player-model schema v7→v8 and service-worker shell v15→v16; progress key remains v6.
- Validation: 123/123 tests passed, syntax check passed, full benchmark suite passed. The reference is engine-relative, not human-calibrated.


## 1.10.0 · Full-Range Solver Verification & Performance Profiling · 2026-11-22

- Extended the independent row-mask oracle to all supported sizes, 5×5–15×15: 126 deterministic differential cases in total.
- Added 30 independent cases at 11×11–15×15 with a 5,000,000 DFS-node cap per case; the prior 2,000,000 cap remains through 10×10.
- Added 72 adversarial low-budget solver configurations checking no false contradiction and no incorrect committed cell across 5×5, 8×8, 12×12 and 15×15.
- Added a reproducible experienced-profile 15×15 adaptive generation stress benchmark, with latency distributions and Node heap/RSS observations.
- Integrated `bench:stress` into `bench:all`; expanded the independent oracle benchmark to report per-size cases, node counts and timings.
- Reconciled README, architecture, master checklist, decisions, release notes, version marker, project file map and handoff.
- Bumped package to v1.10.0 and service-worker shell to v19. Progress key v6 and model schema 9 remain unchanged; no save migration required.
- Explicit limitation: independent samples and adversarial regressions are bounded; human difficulty calibration and physical Android/browser QA remain outstanding.

- Final frozen archive passed ZIP integrity, internal manifest verification, 190/190 tests, syntax checks and the 100-case adversarial benchmark in a clean extraction.
