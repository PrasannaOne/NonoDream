# NonoDream implementation check map

This is the master checklist for the product, engine, learning model and release process.

- `[x]` Implemented in the current working build.
- `[~]` Implemented in part, or awaiting further validation.
- `[ ]` Not started.
- `[!]` Release gate or known risk that must be resolved before a public compatibility claim.

Last updated: 2026-11-26 · v1.22.0 · Generator trace-selection audit. Package v1.22.0; service-worker shell v28; player-model schema v12; progress key remains v6. Grouped-band reasoning is evidence-gated and Worker-only; foreground and standalone analysis budgets are zero. Current verification is recorded in `benchmarks/RELEASE-BENCHMARKS-V1.22.0.md`.

## v1.22.0 generator trace-selection audit

- [x] Run a 330-puzzle controlled nested-proof activation sweep across 5×5–15×15.
- [x] Compare legacy nested-event scoring with actual rejected-pattern branch counts.
- [x] Run 150 candidates under the production expert profile across 30 five-candidate batches.
- [x] Compare legacy and corrected candidate selections; zero selection changes in the production-profile sample.
- [x] Run the 20-seed 15×15 three-versus-five candidate-pool benchmark; 35% versus 70% advanced-technique selection frequency, zero failed selections.
- [x] Retain current candidate-count and ranking policy; do not add an unsupported technique bonus.
- [~] Browser Worker and physical Android latency/memory profiling remain outstanding.
- [~] Human difficulty calibration remains outstanding.

## v1.21.0 reasoning-trace accuracy

- [x] Report actual nested proof depth for each rejected line pattern, not the configured depth ceiling.
- [x] Preserve per-rejected-pattern depth and nested-probe metadata; count actual nested proof branches in difficulty analysis.
- [x] Report three-/four-/five-line, paired-line and grouped-band checks as per-event deltas.
- [x] Report four-/five-line row/column checks and pattern removals as per-event deltas.
- [x] Verify trace forced-cell totals equal solver deductions and each committed cell is attributed once.
- [x] Reconcile per-technique trace pattern removals with solver totals and shared-domain pruning totals.
- [x] Regenerate the 440-sample engine-relative difficulty reference against the corrected analyser; 440/440 pass.
- [x] Add a deterministic 160-case audit across 8×8–15×15; zero attribution failures.
- [~] Engine-relative trace scores remain uncalibrated against human difficulty.
- [~] Browser Worker and physical Android profiling remain outstanding.


### v1.21.0 release verification

- [x] Automated regression suite: 194/194 passed.
- [x] JavaScript and `.mjs` syntax checks passed.
- [x] Deterministic 160-case trace-attribution audit: zero integrity failures.
- [x] Nested-proof shallow/deep fixtures distinguish configured depth from actual proof depth.
- [x] Independent exact oracle 126/126; randomized proof soundness 300/300.
- [x] Four-line, five-line, grouped-band and shared-hybrid known-solution benchmarks passed.
- [~] Browser Worker, physical Android and human difficulty calibration remain outstanding.

## v1.19.0 grouped-band consistency

- [x] Add deterministic contiguous band layouts: 11×11 = 5+3+3, 12×12 = 5+4+3, 13×13 = 5+5+3, 14×14 = 5+5+4 and 15×15 = 5+5+5.
- [x] Join pairs of complete row bands and column bands against every perpendicular clue domain, using the same solver-invocation shared domains.
- [x] Require each complete pair's worst-case Cartesian product × perpendicular clue count to fit the remaining 0–50,000 check budget before scanning; skip incomplete pairs without pruning.
- [x] Distinguish empty supported domains after a complete proof from skipped/budget-exhausted work.
- [x] Add 11×11 and 15×15 targeted known-solution regressions, layout assertions for 12×12–14×14, and a one-check all-or-nothing budget regression.
- [x] Add level-8 grouped-band readiness; require mastery ≥0.995 plus two five-line observations at readiness ≥0.92 for the first 5,000-check Worker window. Later budget depends on grouped-band's own posterior.
- [x] Keep foreground fallback and standalone analyser grouped-band budgets at zero; add the scheduler module to service-worker shell v27.
- [x] Preserve player-model schema 12 and progress key v6; older schema-12 saves receive a neutral grouped-band posterior through normalisation.
- [x] Add matched 220-case known-solution benchmark across 5×5–15×15; compare every committed cell with the known completion.
- [x] Verify zero false contradictions and zero incorrect commitments in the grouped-band sample.
- [~] Grouped pruning activated in only 2/220 random cases; targeted fixtures demonstrate additional deductions but the technique is rare in this sample.
- [~] Pairwise band support is a necessary-consistency filter, not full global CSP consistency or an exact uniqueness proof.
- [~] Node/Linux measurements do not establish browser Worker, Android or low-end device behaviour; human difficulty remains uncalibrated.

### v1.19.0 release verification

- [x] Final full regression suite after release-integrity/docs integration: 188/188 passed.
- [x] Targeted grouped-band tests: 4/4; adaptive/player-model integration tests passed.
- [x] Full JavaScript and `.mjs` syntax check: passed.
- [x] Grouped-band 220-case known-solution sample: 0 false contradictions and 0 wrong commitments; 2/220 cases had candidate-pattern removals.
- [x] Final root-level ZIP: ZIP integrity passed; clean extraction verified 428/428 manifest entries; final extracted copy passed 188/188 tests and syntax checks. The 220-case grouped-band benchmark passed on the same executable source in the preceding clean extraction; only documentation/manifest changed before freeze.

## v1.18.0 shared hybrid-domain propagation

- [x] Replace per-pass domain reconstruction for three-line, four-line, five-line and paired-line consistency with one solver-invocation-scoped shared row/column domain state.
- [x] Preserve candidate removals across advanced techniques; verify that a domain candidate eliminated by a complete sound proof is not reintroduced during the same solver invocation.
- [x] Filter shared domains when board cells are committed, and derive new cells only from consensus across every remaining row/column pattern.
- [x] Detect empty shared domains and conflicting row/column consensus as contradictions; preserve the distinction between a complete proof and an exhausted/incomplete proof budget.
- [x] Restart the ordered reasoning ladder when shared domains shrink without forcing a cell; keep propagation monotonic and finite.
- [x] Keep hypothetical/recursive probes isolated so their private board assumptions and domains cannot leak into the parent solver invocation.
- [x] Verify both independently unique 8×8 five-line fixtures solve from blank using combined three-/four-line reasoning with five-line checks set to zero.
- [x] Preserve post-v1.17 four-line-stall board states and continue testing the row-primary and column-primary five-line proofs independently.
- [x] Add `hybridDomainPrunings`, `hybridBoardFilterRemovals` and `hybridPropagationRounds` diagnostics.
- [x] Add a deterministic 220-case known-solution benchmark across 5×5–15×15 and compare every committed cell with its known solution.
- [x] Confirm zero false contradictions and zero incorrect commitments across the 220-case hybrid benchmark.
- [x] Measure fully-ready Worker-preload shared-core workload at 12×12 and 15×15; report candidate activation and Node memory/latency without claiming browser Worker or Android coverage.
- [x] Preserve player-model schema 12 and progress key v6; bump service-worker shell v25→v26.
- [x] Update README, architecture, decisions, file map, changelog, version marker, release notes, benchmark reports, handoff and release-integrity tests.
- [~] Finite randomized tests are not a formal proof over all clue sets and all solver paths.
- [~] Node shared-core measurements do not establish browser Worker, Android, low-end-device or thermal behavior.
- [~] Human difficulty calibration and physical device QA remain open.

### v1.18.0 release verification

- [x] Automated regression suite: 179/179 passed after the final release-integrity assertion.
- [x] JavaScript and `.mjs` syntax checks passed on the final source.
- [x] Hybrid-domain benchmark: 220/220 cases; 159 solved, 61 safely stalled; zero false contradictions and zero incorrect commitments.
- [x] Both unique 8×8 fixture boards solve from blank through shared three-/four-line propagation with `maxFiveLineChecks: 0`.
- [x] Isolated row-primary and column-primary five-line proofs remain covered from the preserved v1.17 stall states.
- [x] Independent exact oracle: 126/126; proof soundness: 300/300; three-line: 220/220; four-line: 220/220.
- [x] Worker-preload shared-core stress: 12×12 and 15×15 each 8/8 batches, 40 candidates, zero candidate failures. 12×12 had one candidate consume 49,858 checks with zero pattern removals; 15×15 had no five-line activation.
- [x] Final frozen ZIP: `zip -T` passed; external SHA-256 sidecar matched; fresh extraction verified 418/418 internal manifest entries, passed 179/179 tests and syntax checks, and reran hybrid, five-line and independent-oracle benchmarks.
- [~] Full `bench:all` aggregate is not claimed; components are run individually due to execution-time limits.

## v1.17.0 complementary five-line axis assurance and Worker proof observability

- [x] Add a transposed, independently unique 8×8 row-primary five-line fixture alongside the existing column-primary fixture.
- [x] Confirm the four-line baseline stalls on the row-primary fixture after 49,708 checks.
- [x] Confirm row-only five-line consistency removes four candidate patterns and forces two cells in 11,303 checks; both opposite-value oracle searches complete with zero solutions.
- [x] Confirm a 25,000-check row-only run solves the transposed fixture in 21,934 checks; column-only mode does not claim the row-primary proof.
- [x] Report per-candidate five-line checks, pattern removals, engine score, engine-relative percentile and selected status in Worker-preload results.
- [x] Report batch active-candidate count, total five-line checks, maximum candidate checks and batch budget without changing candidate ranking.
- [x] Add `bench:five-line-worker` for a synthetic fully-ready profile using the shared Worker-preload core; validate each candidate and reconcile counters.
- [x] Measure an active 12×12 workload: one of 40 candidates used 49,912/50,000 checks and removed two patterns; no candidate failures.
- [x] Measure 15×15 separately: 40 candidates validated, no failures and no five-line activation in the sample; do not mislabel this as an active five-line worst case.
- [x] Preserve schema 12 and progress key v6; bump service-worker shell v24→v25.
- [x] Add tests for candidate-level telemetry and release-integrity coverage for the new fixture, benchmark and report.
- [x] Update README, architecture, decisions, master checklist, file map, changelog, version marker, release notes, benchmark report and next-run handoff.
- [~] Node shared-core measurements do not establish browser Worker, Android or low-end device performance; physical QA remains open.
- [~] Engine scores and five-line activation are not human-difficulty calibration; real-player validation remains open.

### v1.17.0 release verification

- [x] Automated suite: 174/174 passed (after final docs/release-integrity files are added).
- [x] Syntax checks: passed for all `.js` and `.mjs` project sources.
- [x] Five-line benchmark: 220/220 known-solution cases; zero false contradictions and zero wrong deductions.
- [x] Independent exact uniqueness corpus: 126/126 completed across 5×5–15×15.
- [x] Proof-soundness property corpus: 300/300; zero false contradictions and zero wrong commitments.
- [x] Worker-preload shared-core stress: 12×12 8/8 batches, 40 candidates, one candidate with active five-line work; 15×15 8/8 batches, 40 candidates, no activation; zero candidate failures.
- [x] Final frozen ZIP: `zip -T`, external SHA-256 sidecar, fresh extraction and internal manifest **386/386** verified; extracted copy passed 174/174 tests and syntax checks.
- [x] Final-extraction focused benchmarks: five-line 220, oracle 126, proof soundness 300, four-line 220, active-candidate uniqueness, expert-pool 4/4 per arm, and 12×12/15×15 Worker-core stress 8/8 batches each.
- [~] Full aggregate `bench:all` is not claimed; component benchmarks are recorded individually. Physical Android/browser Worker profiling and real-player calibration remain outstanding.

## v1.16.0 five-line consistency and proof safety

- [x] Find a concrete partial-board fixture where the three-/four-line solver stalls and a five-line proof forces new cells.
- [x] Independently prove the 8×8 fixture has exactly one solution; cap-exhausted oracle searches do not count as uniqueness.
- [x] Independently test each opposite value for the two forced cells and require completed zero-solution searches.
- [x] Add bounded `five-line-consistency` over complete row/column quintuples with 32 crossing-state support masks.
- [x] Skip primary domains above seven candidate patterns; require the entire Cartesian product × perpendicular-line count to fit the remaining 0–50,000 budget before inspecting a quintuple.
- [x] Never prune from an incomplete quintuple; keep proof-budget exhaustion distinct from contradiction.
- [x] Add column-only fixture tests, row-only isolation, multiple propagation cycles, six-point budget sweep and randomized known-solution checks.
- [x] Add five-line Bayesian readiness to player-model schema 12 while preserving all prior model evidence; keep progress key v6 unchanged.
- [x] Require mastery ≥0.97 and at least two four-line observations at readiness ≥0.88 for introductory Worker exposure; use 6,000 checks for the first two five-line observations.
- [x] Require five-line readiness ≥0.90 for sustained budgets; cap at 50,000 checks and permit only a 1,500-check re-probe at mastery ≥0.995 when readiness is low.
- [x] Keep five-line reasoning out of the synchronous foreground fallback and standalone analyser; both default to zero five-line checks.
- [x] Add `npm run bench:five-line` and include it in `bench:all`; add bounded research script `npm run research:five-line`.
- [x] Add release-integrity assertions for the fixture, Bayesian gate, foreground safety, benchmark, README/handoff and service-worker shell.
- [x] Update README, architecture, decisions, master checklist, file map, changelog, version marker, release notes, benchmark report and next-run handoff.
- [x] Bump service-worker shell v23→v24; retain old-cache cleanup.
- [~] Five-line pruning activated in 8/220 random partial-board cases; retain targeted fixture coverage and do not claim broad natural activation.
- [~] The 220 random cases are sampled soundness evidence, not a formal proof or human-difficulty study.
- [~] Human difficulty calibration, real-player testing and physical Android/browser profiling remain outstanding.

### v1.16.0 release verification

- [x] Automated regression suite: 168/168 passed.
- [x] JavaScript syntax checks passed, including `.mjs` research scripts.
- [x] Five-line benchmark: 220/220 known-solution cases, zero false contradictions and zero wrong deductions; 8/220 cases activated five-line pruning.
- [x] Independent exact uniqueness corpus: 126/126 completed with no oracle cap exhaustion.
- [x] Existing proof-soundness corpus: 300/300 passed with zero false contradictions and zero wrong commitments.
- [x] Three-line and four-line benchmarks: 220/220 each, zero false contradictions and zero wrong deductions.
- [x] Expert candidate-pool smoke: 4/4 in each arm; 1/4 vs 3/4 selected candidates had an advanced technique trace (not a human-difficulty result).
- [x] 15×15 stress: 8/8 runs, 24 candidate validations, zero failures; median 252.85 ms, P90/max 868.96 ms and Node/Linux memory observations recorded in the release report.
- [~] `bench:all` aggregate, physical Android/browser Worker profiling and real-player difficulty calibration are not release claims in this run; component benchmark results are recorded separately.

## 0. Product vision and boundaries

- [x] Product name: **NonoDream**.
- [x] Keep the project in the existing working files. No new GitHub repository until the product is complete.
- [x] One fully adaptive journey. No manual Easy / Normal / Hard toggle.
- [x] No onboarding questionnaire or experience selection; new profiles enter directly on a neutral 7×7 observation puzzle (v1.7+).
- [x] Supported puzzle range: 5×5 through 15×15; the initial 7×7 cold-start size is a starting probe, not a minimum or permanent size lock.
- [x] Human-first challenge. Never accept a guessed branch as a deduction.
- [x] Human reasoning is the first expert ceiling.
- [x] No image generation, photo import, object recognition or semantic-image feature; the product is a conventional abstract Nonogram.
- [x] Use local Bayesian modelling for now. No neural network in this milestone.
- [x] Offline-first. No compulsory account, paid AI service, remote analytics or gameplay upload.
- [x] Keep the existing proprietary, source-available licence.

## 0.1 Natural cold start (current behavior)

- [x] New profiles enter directly on a neutral 7×7 puzzle with no setup question or skill selector.
- [x] The 7×7 first board is an observation point, not a permanent difficulty assignment.
- [x] First-completion evidence can change subsequent grid progression; strong accurate fast play can accelerate, while slow time is not penalised.
- [x] Legacy v1.6 self-placement metadata is removed during schema-v9 normalization; unplayed legacy profiles default to 7×7 and active saved puzzles remain restorable.
- [x] Full-game reset starts directly at 7×7; learning-only reset preserves the current grid size.
- [~] Synthetic cold-start routes verify controller behavior only; novice/expert recognition speed still requires real-player study.

## 1. Existing game, PWA and migration

- [x] Rebrand visible product metadata, page title, header, About copy, manifest and icons to NonoDream.
- [x] Use `web-port/puzzle-engine.js` as the puzzle-engine module.
- [x] Remove manual difficulty selection from the player-facing journey.
- [x] Preserve old Nonogram progress keys for migration into NonoDream.
- [x] Preserve in-progress puzzle identity and board state during restoration.
- [x] Keep progress, theme settings and player-learning state on-device.
- [x] Version the service-worker cache and clean older shell caches.
- [x] Keep next-puzzle generation in the background while the current puzzle is played; invalidate stale preloads when learning or the full journey is reset.
- [~] Verify every legacy save schema on actual Android and iOS browsers later; this is deliberately deferred until engine milestones are complete.

## 2. Responsive layout and device input

- [x] Board layout is calculated from measured available width and height, including clue margins.
- [x] Support 15×15 square-cell layout calculations.
- [x] Add safe-area padding and compact-landscape side-rail toolbar layout.
- [x] Include geometry checks for compact phone, standard phone, tablet, desktop and short landscape dimensions.
- [x] Respect reduced-motion settings.
- [x] Preserve the intentional app-like board gesture contract: board and cells use `touch-action: none` so browser pan/pinch does not hijack painting.
- [x] Keep the viewport metadata itself zoom-capable; do not globally set `user-scalable=no` or `maximum-scale=1`.
- [~] Physical-device input checks for single-finger paint, axis-locked strokes, undo, keyboard, safe areas and installed-PWA behaviour are deferred.
- [~] Cross-browser checks for Android Chrome, Samsung Internet, iOS Safari, desktop Safari, Firefox and Chromium/Edge are deferred.
- [x] Keep universal-compatibility claims on hold until those later checks are done.

## 3. Puzzle generator and performance

- [x] Preserve seeded, reproducible puzzle generation.
- [x] Support generation and solution validation from 5×5 through 15×15.
- [x] Preserve exact-one-solution validation.
- [x] Preserve logical-solvability validation using only the enabled deterministic techniques.
- [x] Add bounded five-line consistency for evidence-qualified background generation; foreground and standalone analysis defaults remain zero.
- [x] Keep the requested grid size pinned through candidate generation and background preloading.
- [x] Generate a bounded candidate batch and rank candidates using provisional reasoning analysis.
- [x] Use a bounded line-mask LRU cache and bitwise candidate consensus.
- [x] Reuse validation solver traces for candidate scoring.
- [x] Remove redundant row/column scans without weakening final consistency checks.
- [x] Build compact canonical solution-pattern signatures that treat all eight rotations/reflections as the same filled-cell solution.
- [x] Reject exact symmetry-equivalent repeats at every supported grid size.
- [x] Reject narrowly defined near-identical filled-cell patterns on 8×8 through 15×15 while keeping small-grid generation permissive.
- [x] Persist a bounded 32-puzzle solution-pattern history, with safe migration for old progress records.
- [x] Persist a separate bounded 32-puzzle clue-rhythm history; v0.8 saves migrate to the v0.9 progress key without losing existing progress.
- [x] Include the current puzzle and recent solution-pattern history in background preload plans and plan identity.
- [x] Filter repeats before expensive solver and uniqueness validation.
- [x] Prevent candidate batches from consuming multiple slots on symmetry-equivalent or near-identical filled-cell patterns.
- [x] Keep solution-pattern novelty separate from difficulty; use novelty only to break equal-score ties.
- [x] Add a 34-feature, line-length-normalised clue-rhythm descriptor plus canonical per-line clue tokens that compares clues across supported grid sizes.
- [x] Keep clue-rhythm novelty as a tertiary tie-breaker after logical difficulty and solution-pattern novelty; it never rejects a valid candidate.
- [x] Include clue-history state in background preload identity and pass the same history to worker generation.
- [x] Add seeded uniqueness, clue, solution, solver-reconstruction and deterministic-replay tests.
- [x] Run adaptive generation validation for every grid size from 5×5 through 15×15.
- [x] Benchmark every supported grid size across newcomer, careful-learner and experienced synthetic profiles (three seeded samples per combination).
- [~] Continue benchmarking 13×13, 14×14 and 15×15 on mid-range and low-end Android hardware.
- [x] Add long-run sequential solution-pattern diversity and near-repeat regression tests.
- [x] Benchmark 12 sequential puzzles per size across 5×5–15×15 with a rolling 32-signature history (132 puzzles total).
- [x] Add abstract clue-rhythm diversity without image or object recognition.
- [~] Independently compare clue-rhythm novelty scores with human judgements of “this feels like a different puzzle”.
- [ ] Improve clue-pattern representation only if a larger hand-reviewed benchmark demonstrates that the current aggregate descriptor misses meaningful repetition.
- [ ] Tune candidate batch size dynamically if device benchmarks show worker contention or high latency.

## 4. Human reasoning solver

The current deterministic technique catalogue is deliberately bounded and must not be described as a complete human Nonogram strategy set.

- [x] Single-line pattern consensus.
- [x] Line overlap / shared-cell deduction.
- [x] Single-cell contradiction proof: reject an assumption only when ordinary propagation proves it impossible.
- [x] Two-cell forcing proof: examine all four assignments and commit only values shared by every non-contradictory case.
- [x] Line-pattern contradiction proof: test complete legal line arrangements and reject only arrangements that produce a proven contradiction.
- [x] Bounded nested line-pattern proof: allow one additional pattern-proof layer only for experienced Bayesian profiles.
- [x] Cap nested depth at two and child probe budget at two per tested parent arrangement.
- [x] Retain child deduction traces and bounded rejected-case summaries; mark elimination-only steps without committing cells.
- [x] Unprobed line arrangements remain viable. A partial probe budget cannot manufacture a forced cell.
- [x] Bound contradiction, pair and line-pattern proof budgets.
- [x] Preserve optional proof trails, tested assumptions, rejected cases and final conflicting line.
- [x] Keep speculative branches and accepted guesses out of the player-facing expert path.
- [x] Require generated puzzles to pass the enabled human-technique solver and exact uniqueness validation.
- [x] Maintain hand-reviewed regression fixtures for the current techniques.
- [~] Expand the hand-reviewed fixture collection and independently review each explanation for human clarity.
- [ ] Research and implement additional standard human Nonogram techniques only when we can define a sound rule and a regression fixture.
- [ ] Validate technique names, ordering and explanations with experienced human Nonogram players.

## 5. Puzzle difficulty intelligence

- [x] Analyse the validated solver trace rather than grid size alone.
- [x] Separate `sizeScore` from `reasoningScore` in the difficulty analysis output.
- [x] Record technique counts, candidate pressure, proof work and solver steps.
- [x] Keep the composite score explicitly provisional and `calibrated: false`.
- [ ] Build a larger benchmark set with independently reviewed expected reasoning order.
- [ ] Compare score ranking with human solve time, mistakes, hints, undo use and perceived difficulty.
- [ ] Calibrate beginner / intermediate / advanced ranges from real playtests.
- [ ] Do not market a score as objective human difficulty until calibration supports it.

## 6. Bayesian player intelligence

- [x] Maintain an overall Beta-Bernoulli independence posterior.
- [x] Maintain separate readiness posteriors for each supported reasoning technique.
- [x] Migrate schema-1 global evidence into schema-2 without discarding alpha/beta values.
- [x] Update only techniques exposed in the validated puzzle reasoning trace.
- [x] Weight evidence conservatively and reduce evidence for hints, mistakes, undo use and restarts.
- [x] Normalise hint use by grid area and mistakes/undo by action rate so larger boards are not inherently penalised.
- [x] Retain elapsed time and action counters locally for future calibration without penalising slower players.
- [x] Keep all player model data on the device.
- [x] Offer optional Too easy / About right / Too hard feedback after puzzle completion.
- [x] Store the last 12 ratings locally, keyed to puzzle identity, and replace ratings on replay.
- [x] Use recent ratings to adjust candidate selection without altering Bayesian mastery; two of the latest three consistent ratings create a one-shot next-grid nudge, consumed only after the new board is saved and rendered successfully.
- [x] Include difficulty feedback in deterministic background-preload identity and regenerate stale preloads after a rating.
- [x] Migrate v3 player-model saves to schema v4 without losing Bayesian posterior or technique evidence (historical v1.1).
- [x] Explain the local learning profile as an estimate, not a verified measurement of private thought.
- [x] Provide a learning-only reset that preserves current board, completed levels, points and journey.
- [x] Provide a separate full-game reset that clears the journey and learning model while preserving appearance theme.
- [x] Keep unseen advanced techniques neutral instead of treating them as failures.
- [~] Compare technique-readiness estimates with actual human action traces and optional self-reported difficulty.
- [ ] Calibrate posterior confidence and update weights on a real player cohort.

## 7. Adaptive controller and generation policy

- [x] Select the next grid size from overall mastery and observed technique readiness.
- [x] Use an accuracy-gated variable-size fast lane: strong fast completions can jump 3–4 sizes; careful accurate completions advance one size at a time.
- [x] Use recent assisted/error-heavy completions to hold grid size and ease logical challenge; after three completions at the same size, allow one-size slow graduation; explicit repeated `Too hard` feedback can request one smaller grid.
- [x] Add hysteresis to reduce size oscillation around a borderline estimate and never shrink automatically for slow or assisted play.
- [x] Keep selected size, seed and preload identity deterministic.
- [x] Scale single-cell contradiction, pair forcing and line-pattern proof budgets separately.
- [x] Gate nested line-pattern proof depth using global mastery plus the line-pattern technique readiness posterior.
- [x] Give advanced techniques a bounded first exposure only after an overall readiness threshold.
- [x] After first exposure, gate further advanced reasoning work using that technique's own readiness posterior.
- [x] Select a candidate percentile from a bounded validated batch using provisional reasoning score.
- [~] Verify that the adaptive journey feels gradual rather than repetitive or frustrating in human playtests.
- [x] Add a bounded recent-pattern detector for exact symmetry repeats and very-close bitmap lookalikes.
- [x] Add a compact 34-feature clue-rhythm descriptor plus canonical per-line clue tokens.
- [x] Compare clue patterns across grid sizes and keep clue novelty as a late candidate tie-breaker only.
- [~] Validate clue-rhythm scores against human judgements of puzzle similarity when human playtesting becomes available.
- [~] Validate whether self-reported challenge ratings improve perceived difficulty over longer player journeys; current feedback adjustment is an initial bounded controller, not a calibrated model.

## 8. Simulation, tests and release engineering

- [x] Unit tests cover Bayesian updates, technique exposure, first-exposure gates, recovery and hysteresis.
- [x] Human-reasoning fixtures test each currently implemented proof technique.
- [x] Responsive geometry and intended touch-action invariants are tested.
- [x] PWA shell assets and manifest icon files are tested.
- [x] Synthetic Newcomer, Patient accurate, Fast experienced, Hint dependent and Fast but inaccurate journeys exist.
- [x] Synthetic simulation output is explicitly labelled as simulated, not human research.
- [x] `npm run check` syntax-checks application modules, tests, benchmarks and simulations.
- [x] `npm test` runs the automated regression suite.
- [x] `npm run bench:all` runs generation, reasoning, diversity, clue, nested-proof, feedback, fast-lane progression and persona diagnostics.
- [x] Store a reproducible v0.6.0 engine benchmark snapshot, including technique-specific proof budgets (`benchmarks/GENERATION-V0.6.0.md`).
- [x] Store a v0.7.0 full-grid benchmark across all supported grid sizes and three synthetic profiles (`benchmarks/GENERATION-V0.7.0-ALL-GRIDS.md`).
- [x] Store the v0.8.0 sequential solution-pattern diversity benchmark across all eleven grid sizes (`benchmarks/DIVERSITY-V0.8.0.md`).
- [x] Add `npm run bench:clues` to compare clue-rhythm features across all eleven grid sizes and three synthetic profiles.
- [x] Add `npm run bench:nested` to compare one-layer and two-layer solver results on a targeted unique puzzle and verify trace retention.
- [x] Preserve progress storage v6 unchanged because the save schema is unchanged; bump package to v1.1.0 and service-worker shell to v11 (historical v1.1 release).
- [x] Verify that solution-pattern signatures survive progress normalization and that the preloader uses the same recent-history window.
- [~] Physical Android/iOS and cross-browser testing is deliberately deferred while engine work continues; it remains a later release checklist, not a blocker for these local engine milestones.
- [ ] Set up repeatable browser automation / screenshot checks after selecting a reliable cross-browser test runner.
- [ ] Add memory and CPU profiling on low-end Android devices.
- [ ] Complete human playtesting and privacy review before considering any opt-in research telemetry.
- [x] Keep the whole development project and documentation in a single ZIP package.
- [x] Defer GitHub repository creation and deployment until the product is ready.

## 12. v1.3.0 paired-line intelligence and reference corpus

- [x] Add paired-line consistency for row-pair and column-pair candidate domains.
- [x] Require every crossing line domain to support both crossing cell states before a pair is retained.
- [x] Remove a line candidate only after its complete partner domain is scanned.
- [x] Preserve the current and all untested patterns when a probe budget expires mid-domain.
- [x] Bound pair checks to 50,000, skip domains above 64 candidate patterns and cap propagation cycles.
- [x] Add paired-line consistency to both the human technique catalogue and Bayesian technique registry.
- [x] Gate a first 160-check exposure behind high global mastery; let subsequent budgets depend on paired-line readiness and global mastery.
- [x] Record pair checks and eliminated patterns in solver output, difficulty analysis and candidate metadata.
- [x] Add a unique 5×5 puzzle that stalls under basic line logic and solves with paired-line consistency.
- [x] Add tiny-budget, repeatability and 360-board deterministic soundness regressions.
- [x] Create 55 fixed-seed reference puzzles: five each for 5×5 through 15×15.
- [x] Verify each reference puzzle's clue derivation, exact uniqueness and solver reconstruction.
- [x] Label reference corpus machine-validated and not human-calibrated.
- [x] Add `bench:paired` and `bench:corpus`; include both in `bench:all`.
- [x] Bump package to v1.3.0, player-model schema to v6 and service-worker shell to v13; leave progress key v6 unchanged.
- [x] Update README, version marker, release notes, architecture, decisions, file map, handoff and this checklist.

- [x] Add the hand-authored paired-line case where baseline line logic stalls and paired-line consistency reconstructs the exact unique solution.
- [x] Add a paired-line benchmark and a separate 55-puzzle corpus benchmark.
- [x] Store raw `bench:all` output plus focused paired-line, corpus, solution-diversity, clue-diversity and release benchmark reports.
- [x] Verify a clean ZIP extraction with `npm run check` and the full automated test suite.
- [ ] Increase the hand-authored reasoning fixture set across more grid sizes and partial-board states.
- [ ] Validate paired-line difficulty ordering against human solving sessions when available.

## v1.8.0 independent solver assurance

- [x] Add a separate row-mask oracle that does not call production solver or uniqueness helpers.
- [x] Differentially validate 60 deterministic puzzles across 5×5, 6×6 and 7×7 for exact uniqueness and production-solver agreement.
- [~] Extend independent differential coverage to 8×8–10×10 under measured runtime budgets; current evidence does not cover all supported sizes.
- [x] Keep the 440-sample difficulty reference explicitly engine-relative, not human-calibrated.

## v1.8.1 documentation reconciliation

- [x] Reconcile the current cold-start checklist with the implemented neutral 7×7 first board and no-question product rule.
- [x] Keep the old v1.6 self-placement work only as historical release evidence; D-044 supersedes it for current behavior.
- [x] At v1.7, correct architecture markers to schema 9, progress key v6 and service-worker shell v17.
- [x] Update README, architecture, decisions, changelog, version marker, release notes and handoff.
- [x] Update release-integrity assertions to check the current v1.8.1 package metadata while retaining historical behavior assertions.
- [x] Run 124 automated tests, syntax checks and the complete benchmark suite.
- [x] Fresh-archive extraction: 136/136 manifest entries, 124/124 tests, syntax check and full benchmark suite passed; see `benchmarks/FRESH-ARCHIVE-RETEST-V1.8.1.md`.

## Next milestones

1. Expand the hand-authored reasoning fixture library across more sizes and partially solved boards.
2. Research and implement further sound line-domain and overlap techniques only when they produce independently verified deductions.
3. Build adversarial near-contradiction and uniqueness regression cases for the generator without excessive generation time; retain strict proof and runtime caps.
4. Improve adaptive candidate quality with a broader target distribution rather than relying only on the current provisional score.
5. Validate clue-pattern and solution-pattern diversity metrics against controlled human similarity judgements when playtesting becomes available.
6. Keep physical-device QA deferred while engine work remains the priority.
7. Only when the product is ready, consider deployment, repository creation and optional consent-based research-data collection.

## Historical adaptive challenge-control milestone (v1.2.0)

- [x] Preserve optional Too easy / About right / Too hard completion ratings and the local 12-record history.
- [x] Apply a recency-weighted candidate-percentile adjustment bounded to ±0.27.
- [x] When at least two of the latest three ratings agree on Too easy or Too hard, create a one-shot pending adjustment for the next newly generated grid.
- [x] Consume that pending adjustment only after the newly generated board has been saved and rendered successfully; saved boards, replays and failed generation do not consume it, and old ratings cannot keep nudging later boards.
- [x] Assert in release-integrity tests that pending feedback is consumed after the successful save/render path, not before puzzle loading.
- [x] Keep the one-step-per-completion guard and clamp at 5×5 / 15×15 boundaries.
- [x] Leave global Bayesian mastery and technique-readiness posterior values unchanged by subjective ratings.
- [x] Do not nudge grid size for mixed ratings or a single rating.
- [x] Drop malformed feedback records during model normalisation; require a valid positive level and 16-character hexadecimal puzzle fingerprint.
- [x] Keep feedback in Worker preload identity and invalidate a stale preload after rating.
- [x] Add regression tests for direct next-size steering, mixed ratings, min/max boundaries and malformed records.
- [x] Add a combined benchmark command for generation, nested proof, feedback and synthetic journeys.
- [x] Preserve the complete all-in-one benchmark stdout in `benchmarks/RAW-RUN-V1.2.0-2026-11-22.md`.
- [x] Historical v1.2.0 release: package v1.1.0→v1.2.0 and service-worker shell v11→v12. Migrate player-model schema v4→v5 and keep progress storage key v6.
- [~] Validate rating thresholds and perceived progression with real players when human playtesting begins.

## Research and originality notes

Prior work already exists on Nonogram generation and target-difficulty scoring, and adaptive player modelling has been studied in other puzzle genres. NonoDream's exact combination may be distinctive, but a “world first” claim is not approved without a more exhaustive literature, patent and product review.

Research references to revisit:

- Milo Roucairol and Tristan Cazenave (2024), *Generating Difficult and Fun Nonograms*.
- Bayesian fast game-content adaptation research (2021).
- Kristensen and Burelli (2024), *Difficulty Modelling in Mobile Puzzle Games: An Empirical Study on Different Methods to Combine Player Analytics and Simulated Data*.
- Nonogram generation research/code: https://github.com/RoucairolMilo/nonoGen
- Solver-rated Nonogram catalogue example: https://github.com/pcowhill/claude-nanogram

## v1.1.0 Human Feedback Loop (historical release)

- [x] Add optional completion feedback: Too easy / About right / Too hard.
- [x] Keep the feedback prompt skippable and never block progression.
- [x] Store up to twelve local ratings, replacing the same level/fingerprint rating on replay.
- [x] Adjust candidate percentile by a recency-weighted, bounded signal; leave Bayesian mastery unchanged.
- [x] Make the feedback part of background-preload identity; invalidate stale preload after a rating.
- [x] Bump player-model schema 3→4 while preserving prior and technique evidence.
- [x] Remove an unimplemented cross-line technique from the advertised solver catalogue.
- [x] Keep progress save key v6 unchanged; bump service-worker shell v10→v11 and package v1.0.0→v1.1.0 (historical v1.1).
- [~] Validate the feedback weighting and one-step grid steering with real players before treating it as calibrated.


## v1.3.0 release verification and handoff

- [x] Correct repeated feedback so two matching ratings among the latest three steer the immediate next grid by one step, not merely a distant target.
- [x] Preserve 5×5/15×15 boundaries, one-step cap, neutral mixed ratings and unchanged Bayesian posteriors.
- [x] Reject malformed feedback records during model normalisation.
- [x] Add tests for direct next-step feedback, mixed ratings, grid boundaries and malformed records.
- [x] Run full all-grid candidate, clue-diversity, solution-diversity, nested-proof, reasoning-fixture and synthetic-persona diagnostics.
- [x] Store current v1.3 benchmark snapshots in `benchmarks/RELEASE-BENCHMARKS-V1.3.0.md`, `benchmarks/PAIRED-LINE-V1.3.0.md`, `benchmarks/REFERENCE-CORPUS-V1.3.0.md`, `benchmarks/DIVERSITY-V1.3.0.md` and `benchmarks/CLUE-DIVERSITY-V1.3.0.md`; preserve full combined stdout in `benchmarks/RAW-RUN-V1.3.0-2026-11-22.md`.
- [x] Add detailed file map and next-chat handoff.
- [x] Package the entire project as `NonoDream-v1.3.0-Development.zip`, including all source, tests, fixtures, corpus, benchmark scripts, raw transcript and detailed docs.
- [x] Verify a clean extraction with syntax checks and all automated tests.
- [~] Human difficulty calibration and physical-device QA remain deferred; do not claim they are completed.


## v1.4.0 · foreground timing and player-behaviour evidence

- [x] Replace wall-clock elapsed duration with foreground-only accumulated time.
- [x] Use monotonic timing (`performance.now()` with safe fallback) for active intervals.
- [x] Pause and persist when `document.visibilityState` becomes hidden.
- [x] Pause and persist on window blur, `pagehide` and browser `freeze`.
- [x] Autosave foreground thinking time every 15 seconds while visible.
- [x] Resume after visibility/pageshow/resume lifecycle events.
- [x] Persist `activeElapsedMs` with the current puzzle and restore it on reload.
- [x] Treat legacy `startedAtMs` as non-authoritative; never count background gaps from it.
- [x] Track fill, cross and erase mutations separately.
- [x] Track correct/incorrect fills and crosses against the solution.
- [x] Track newly completed rows and columns.
- [x] Preserve hints, mistakes, undo and restart counters.
- [x] Store foreground elapsed time and fill/cross accuracy in local player outcome history.
- [x] Add tests for background-gap exclusion, timer pause/resume arithmetic, corrupt/legacy save migration and telemetry persistence.
- [ ] Browser-level lifecycle tests across Chromium, Firefox and WebKit.
- [x] Use foreground pace only as a positive accelerator relative to grid area; never punish slow players.
- [~] Synthetic fast/slow progression checks implemented; calibrate thresholds with real human sessions when available.
- [~] Fast-lane first-completion route lets a very fast, accurate cold-start player jump 5×5→8×8; evaluate a richer cold-start assessment after real sessions.
- [x] Support players who prefer 10×10 with high logical difficulty rather than assuming bigger always means harder.

## Next major milestone · Rapid, fair adaptive growth

- [ ] Build a confidence-aware pace estimator from foreground seconds, grid area, reasoning score, hint rate, fill/cross accuracy and explicit difficulty ratings.
- [ ] Add a fast-start path for experienced players; do not require dozens or hundreds of easy completions.
- [ ] Use accelerating step sizes only after repeated clean evidence. Keep a slower, stable path for cautious players.
- [ ] Separate grid-size target from logical-difficulty target so a 10×10 specialist can receive expert reasoning without being pushed to 15×15.
- [ ] Add simulated personas: fast accurate, slow accurate, fast error-prone, hint-dependent, cross-first, fill-first, alternating, and smaller-grid expert.
- [ ] Test cold starts, returning players, long pauses, tab switches, app backgrounding, reloads, sleep/wake, clock changes and corrupted snapshots.


## v1.4.0 verification results

- [x] 98/98 automated tests pass.
- [x] `npm run check` passes.
- [x] `npm run bench:all` completes: 6/6 reasoning fixtures, 55/55 reference corpus puzzles and 99/99 adaptive batches across 5×5–15×15.
- [x] Full raw benchmark transcript and release summary are included in `benchmarks/RAW-RUN-V1.4.0-2026-11-22.md` and `benchmarks/RELEASE-BENCHMARKS-V1.4.0.md`.


## 13. v1.5.0 fast-lane adaptive progression

- [x] Derive a progression profile from recent first-time puzzle outcomes.
- [x] Normalise foreground active time by grid area (seconds per cell).
- [x] Use pace only as a positive accelerator; slow or missing time never reduces skill or evidence.
- [x] Gate fast-lane progression on recent Bayesian completion quality, hints, mistakes and fill/cross accuracy.
- [x] Permit a strong first fast completion to jump three grid sizes and repeated strong fast completions to jump four.
- [x] Keep accurate slow/untimed players on a steady one-size path.
- [x] Prevent fast but inaccurate or hint-heavy play from unlocking the fast lane.
- [x] Add a modest pace-based candidate-percentile boost so fast learners receive harder reasoning sooner.
- [x] Suppress automatic tempo boost after explicit `About right` feedback.
- [x] Treat the latest `About right` rating as a soft preferred grid size until the player changes their rating.
- [x] Keep logical difficulty selection independent of preferred grid size.
- [x] Include pace in the deterministic worker preload key and pass it through worker-side candidate selection.
- [x] Add regression tests for fast expert, patient accurate, inaccurate fast, absent timing, 10×10 preference and preload parity.
- [x] Add `bench:progression` and include it in `bench:all`.
- [x] Update README, architecture, decisions, version marker, changelog, file map, next-chat handoff and release notes.
- [x] Bump package to v1.5.0 and service-worker shell to v15; keep player-model schema v7 and progress key v6 because no new persisted fields are introduced.
- [~] Calibrate pace thresholds and candidate-percentile weighting with real human sessions later; synthetic tests prove controller rules only.

### v1.5.0 synthetic controller acceptance

- [x] Fast accurate expert route: 5×5 → 8×8 → 12×12 → 15×15 in three completed puzzles.
- [x] Patient accurate route: one grid-size step at a time; slow pace does not reduce evidence.
- [x] Fast inaccurate route: no fast-lane jump.
- [x] 10×10 specialist: `About right` retains 10×10 while reasoning complexity remains independently selectable.
- [x] Foreground and Worker candidate selection use the same pace-aware percentile logic.


## v1.5.0 final progression fairness review

- [x] Prevent grid-size bounce after repeated difficult outcomes: hold the current board size first.
- [x] Allow Bayesian mastery/candidate percentile to lower the logical challenge while the grid size is held.
- [x] Preserve explicit repeated `Too hard` feedback as the deliberate one-step grid-down route.
- [x] Add regression coverage for struggling streaks and update persona benchmark output.
- [x] Keep speed positive-only; slow or missing time never reduces progression credit.
- [x] Reconcile README, architecture, decisions, checklist, release notes, changelog and new-chat handoff.
- [ ] Calibrate recovery thresholds with real player sessions before claiming optimal difficulty.

- [x] Avoid grid-size oscillation after difficult sessions by holding the current size and easing logical candidate difficulty.
- [x] Permit one-size slow graduation after three consecutive completions at the same grid size, preventing permanent beginner-grid lock-in.
- [x] Verify through synthetic 60-puzzle journeys that newcomers and hint-dependent profiles can gradually move beyond the smallest boards.
- [x] Retain one-shot explicit `Too hard` feedback as the route to a smaller grid.

- [x] Gate multi-size grid jumps on at least 90% weighted combined fill/cross accuracy as well as completion quality and foreground pace.
- [x] Suppress the automatic tempo-based candidate-difficulty percentile boost when measured accuracy is below 90% or unavailable.
- [x] Preserve steady one-size progression for legacy outcomes without fill/cross accuracy fields.
- [x] Add a regression fixture for a very fast completion with low measured fill/cross accuracy.
- [x] Verify older outcomes without fill/cross accuracy data remain on steady one-size progression despite fast timing.


## 14. v1.6.0 cold-start placement and engine-relative difficulty

- [x] Add a one-time first-run starting-point choice for 5×5, 7×7, 8×8 or 10×10.
- [x] Make clear that this is not a permanent difficulty mode or grid lock.
- [x] Show the placement dialog only for a genuinely new journey; existing saves bypass it.
- [x] Store a temporary generation prior separately from the actual Beta-Bernoulli posterior.
- [x] Use starting priors 0.30 / 0.40 / 0.56 / 0.72 for new / surprise / familiar / experienced.
- [x] Replace the self-assessment with measured Bayesian evidence after the first completed puzzle.
- [x] Preserve current grid size after learning-only reset; full reset opens the placement dialog again.
- [x] Generate 40 deterministic valid unique logically solvable samples at every grid size from 5×5 through 15×15 (440 total, zero failures).
- [x] Store all calibration sample data, per-seed solver metadata and per-size p05–p95 quantiles.
- [x] Add a monotonic engine-relative percentile mapping per grid size and integrate it into analysis and candidate ranking.
- [x] Keep solution-pattern and clue-rhythm novelty as tie-breakers only.
- [x] Add reproducible calibration generator and validator scripts plus cold-start benchmark.
- [x] Bump player-model schema to v8 and service-worker shell to v16; keep progress key v6.
- [x] Include cold-start and difficulty-calibration modules in offline app shell.
- [x] Update README, architecture, decisions, check map, file map, changelog, version marker, release notes and next-chat handoff.
- [~] Expand reference sample beyond 40 per size after future solver changes; rebuild calibration whenever reasoning score semantics change.
- [~] Validate difficulty ranking with human play sessions when that becomes possible. The current percentile is engine-relative, not a measured human difficulty percentile.
- [!] Do not advertise human-calibrated difficulty or universal device compatibility based on synthetic tests.

### v1.6.0 synthetic acceptance

- [x] New player can choose a 5×5 start with a gentle engine prior; experienced players can start at 10×10 without a grind.
- [x] Balanced placement starts at 7×7.
- [x] Familiar placement starts at 8×8.
- [x] Experienced placement starts at 10×10 with a stronger initial candidate target.
- [x] Stored Bayesian posterior is unchanged by self-placement.
- [x] First completed puzzle overrides temporary generation prior with observed Bayesian evidence.
- [x] Returning journey, current puzzle and old player outcome records bypass the dialog.
- [x] 440/440 calibration samples validated across 11 sizes.
- [x] Per-size percentile maps are monotonic and reference p50 values map to 0.50.


## v1.6.0 release verification and handoff

- [x] Fresh-start placement options: 5×5, 7×7, 8×8 and 10×10; the user is told this is a starting point, not a difficulty mode.
- [x] Temporary generation prior remains separate from stored Bayesian alpha/beta posterior.
- [x] First completed puzzle switches candidate generation to measured player evidence.
- [x] Existing journeys skip the placement prompt; learning-only reset carries current grid; full reset opens placement again.
- [x] 440 deterministic calibration puzzles generated, 40 at each supported size, zero generation failures.
- [x] Per-size engine-percentile mappings are monotonic and reference medians map to 0.50.
- [x] All 123 automated tests pass; JavaScript syntax check passes.
- [x] `npm run bench:all` passes: 6 reasoning fixtures, 55 reference puzzles, 132 sequential diversity puzzles, 99 clue-diversity selections, 7 progression personas and 4 cold-start cases.
- [x] Raw test and benchmark transcripts included in the archive.
- [x] README, architecture, decisions, changelog, release notes, file map, version marker and next-chat handoff reconciled.
- [~] Validate difficulty percentiles against actual human ratings when human sessions become available; current reference is engine-relative only.
- [~] Physical-device/browser QA remains deferred; do not claim universal device compatibility.


## v1.8.0 independent solver assurance

- [x] Independent row-mask oracle does not call production uniqueness or solver helpers.
- [x] 60 deterministic puzzles across 5×5, 6×6 and 7×7 independently verified as uniquely solvable.
- [x] Production logical solver solved all 60 cases and matched the exact generated solution.
- [x] `npm run bench:oracle` integrated into `npm run bench:all`.
- [x] Bounded scope and human-calibration limitations documented.
- [~] Extend independent exact oracle coverage to 8×8–10×10 under measured runtime budgets.
- [~] Extend physical Android/browser/PWA QA and real-player difficulty calibration.

- [x] v1.8.0 automated regression suite: 124/124 passed; syntax check passed; complete benchmark suite passed.
- [x] v1.8.0 clean-extract retest and archive SHA-256 manifest included in release package.


## v1.9.0 solver assurance and proof-budget hardening

- [x] Extend the independent row-mask oracle to deterministic 8×8, 9×9 and 10×10 generated puzzles (12 per size).
- [x] Retain the 60 earlier 5×5–7×7 cases; total independent differential sample is 96 puzzles across 5×5–10×10.
- [x] Enforce a 2,000,000 DFS-node cap per independent oracle case.
- [x] Report oracle budget exhaustion as incomplete, never as a proven solution count.
- [x] Add solver `stopReason` and `proofBudgetExhausted` metadata while preserving existing `status` values.
- [x] Add regressions for invalid input, proven contradiction, ordinary stall, proof-budget exhaustion in paired-line and line-pattern passes, unproven-cell preservation, and independent-oracle cap exhaustion.
- [x] Bump service-worker shell to v18; preserve progress key v6 and player-model schema 9.
- [x] Extend independent exact-oracle coverage to 11×11–15×15 with measured runtime and per-case search-node budgets (v1.10.0).
- [~] Physical Android/browser/PWA QA and real-player difficulty calibration remain outstanding.

- [x] 96 independent differential cases passed in v1.9.0; the current v1.10.0 sample extends that coverage to 126 cases.
- [x] Complete archive extracted to a fresh directory; manifest checksums, 127/127 tests, syntax checks and full benchmark suite passed.


## v1.10.0 full-range solver verification and performance profiling

- [x] Retain the 96 v1.9.0 independent differential cases across 5×5–10×10.
- [x] Add six deterministic independent exact-oracle cases at each of 11×11, 12×12, 13×13, 14×14 and 15×15 (30 additional cases).
- [x] Use strict per-case oracle caps of 2,000,000 DFS nodes through 10×10 and 5,000,000 nodes at 11×11–15×15; an exhausted case is incomplete and fails the exactness gate.
- [x] Require exact uniqueness and production-solver reconstruction agreement for all 126 deterministic oracle cases.
- [x] Add 72 adversarial low-budget solver checks: 12 known-valid puzzles × six budget profiles. Every committed cell must agree with the generated solution; no valid fixture may be returned as a contradiction.
- [x] Add a reproducible 15×15 experienced-profile adaptive generation stress benchmark with three candidates per run, generator-default 500-attempt bound and latency / Node memory observations.
- [x] Keep an 8-run smoke profile in the complete suite and record a separate extended 20-run profile; both completed with all batches successful.
- [x] Integrate `bench:stress` into `bench:all` and document the limitations of Node heap/RSS observations.
- [x] Advance service-worker shell to v19 while preserving progress key v6 and player-model schema 9.
- [x] Update README, architecture, decisions, release notes, handoff, benchmark reports and version marker.
- [~] Real Android/browser performance, memory and PWA lifecycle testing remains outstanding.
- [~] Real-player cold-start recognition and human-perceived difficulty calibration remain outstanding.

- [x] 126 independent differential cases pass across all supported sizes; 72 low-budget adversarial configurations preserve known-solution cell consistency.
- [x] 20-run 15×15 stress profile completed 20/20 with 60 candidates and zero candidate failures; full-suite 8-run smoke profile also passed.
- [x] Fresh ZIP extraction, archive manifest verification, complete automated tests, syntax checks and full benchmark suite recorded in the release.


## v1.11.0 randomized proof-soundness assurance

- [x] Add a deterministic randomized property benchmark using known binary solution grids, derived row/column clues and randomly revealed correct partial boards.
- [x] Cover 5×5, 7×7, 10×10, 12×12 and 15×15 with 60 benchmark cases per size (300 total).
- [x] Assert that a known-valid partial board is never reported as contradictory, revealed input cells are preserved, and every solver-committed cell matches the known completion.
- [x] Add 125 deterministic randomized regression cases to the normal test suite.
- [x] Integrate `npm run bench:soundness` into `npm run bench:all`.
- [x] Record the forcing-pair limitation: random partial-board generation did not naturally trigger that technique in the 300-case benchmark, so its dedicated hand-reviewed fixture remains the targeted coverage.
- [x] Preserve gameplay, solver implementation, progress key v6, player-model schema 9 and service-worker shell v19; no save migration or runtime cache refresh is required.
- [~] This is sampled property evidence, not a formal proof over every clue set or solver path. Real-player calibration and physical Android/browser QA remain outstanding.

- [x] v1.11.0 property benchmark: 300/300 cases passed; zero false contradictions and zero incorrect commitments; 239 solved and 61 safely stalled.
- [ ] Do not claim formal solver soundness or human-calibrated difficulty from this sample.


## v1.12.0 evidence-triggered expert candidate selection

- [x] Add `getAdaptiveCandidateCount()` using only existing local mastery and technique-readiness evidence; no new onboarding question or persistent model field.
- [x] Expand the background preload batch to five candidates at mastery ≥0.74, or after repeated advanced line-pattern / paired-line exposure (≥2 observations and readiness ≥0.78), or after at least two advanced techniques each reach ≥3 observations and readiness ≥0.82.
- [x] Keep less-evidenced profiles at three background candidates.
- [x] Keep the synchronous foreground fallback at three candidates so Worker failure does not expand main-thread generation work.
- [x] Include candidate-pool size in deterministic preload identity and test that three- and five-candidate plans cannot share a cache key.
- [x] Add a paired deterministic 15×15 expert-profile benchmark comparing the same eight seeds with three and five candidates.
- [x] Record the observed engine-trace difference: advanced-technique selections 4/8 → 7/8; mean engine score 59.692 → 79.979.
- [x] Record the cost difference: mean generation time 579.84 ms → 882.88 ms; five-candidate maximum 1,188.65 ms in this sample.
- [x] Independently verify all 11 distinct selected fingerprints in completed bounded oracle searches; no oracle case was incomplete in the measured eight-seed run.
- [x] Improve the independent row-mask oracle to choose the row or column primary DFS orientation using estimated legal line-pattern branching; add a targeted orientation test and orientation benchmark diagnostics.
- [x] Advance service-worker shell to v20 because the app preload path changed; preserve progress key v6 and player-model schema 9.
- [x] Update README, architecture, decisions, master checklist, file map, changelog, version marker, release notes, benchmark reports and next-run handoff.
- [~] The 20-seed candidate-pool experiment did not complete within the environment time limit; do not report it as complete. The release comparison is the eight-seed run.
- [~] Verify background-worker responsiveness and memory on physical Android devices; Node-host measurements do not substitute for mobile testing.
- [~] Validate whether engine-trace gains translate into perceived human difficulty and better player experience through a consent-based study.
- [!] Do not claim that the wider candidate pool proves human difficulty calibration or real-world expert recognition.

## v1.13.0 three-line reasoning and solver hardening

- [x] Add `three-line-consistency`: enumerate complete tuples of three row/column candidate masks and require every perpendicular clue domain to support all three crossing states.
- [x] Prune participating line domains only after the complete Cartesian product for a triple is checked; skip a triple if its full worst-case work does not fit the remaining budget.
- [x] Cap primary line domains at eight candidates and total triple crossing checks at 50,000.
- [x] Add a unique hand-reviewed 5×5 partial-board fixture that stalls under ordinary line logic and is solved by three-line consistency, forcing 13 cells.
- [x] Add 220 deterministic known-solution partial-board soundness checks across 5×5–15×15 and budgets 1, 250, 2,000, 12,000 and 50,000.
- [x] Verify zero false contradictions and zero incorrect commitments in the 220-case benchmark.
- [x] Add a technique-specific Bayesian readiness posterior; bump player-model schema 9→10 while retaining old posterior, outcome and rating data.
- [x] Enable first exposure only at mastery ≥0.86; subsequent budgets depend on three-line readiness and global mastery.
- [x] Keep three-line proof budget at zero in synchronous foreground fallback; Worker path may use the evidence-gated budget.
- [x] Add `npm run bench:three-line` to `bench:all`; update README, architecture, decisions, file map, changelog, version marker, release notes and handoff.
- [x] Bump service-worker shell v20→v21; progress storage key v6 remains unchanged.
- [~] 220 sampled known-solution cases are not a formal proof over all clue sets or proof paths.
- [~] Engine trace improvements are not human difficulty calibration; physical Android/browser profiling remains outstanding.

- [x] v1.13.0 release gate: 144/144 automated tests, syntax check and complete benchmark chain passed.
- [x] Fresh extraction: internal manifest 205/205, 144/144 tests, syntax check and 220-case three-line benchmark passed; standalone stress passed 8/8; see `benchmarks/FRESH-ARCHIVE-RETEST-V1.13.0.md`.
- [~] Final fresh aggregate benchmark command timed out at the stress stage; the standalone stress passed 8/8. The full aggregate passed in the development directory and an earlier clean extraction of identical runtime source.


## v1.14.0 four-line reasoning and proof safety

- [x] Add `four-line-consistency`: evaluate complete tuples of four row/column candidate masks and require every perpendicular clue domain to support all four crossing states.
- [x] Cap primary domains at seven patterns and total crossing checks at 50,000. A quadruple starts only when its complete worst-case work fits the remaining budget; never prune a partial quadruple.
- [x] Add a hand-reviewed 11×11 partial-state fixture where three-line reasoning stalls and four-line consistency removes six patterns and forces two cells.
- [x] Add a generated unique 15×15 puzzle that stalls without four-line reasoning and solves with it enabled, removing eight patterns and forcing three cells; independently verify uniqueness with a completed column-first oracle search at 492,954 nodes.
- [x] Independently reject each opposite forced-cell value with a completed row-mask DFS under the same initial marks.
- [x] Add 220 deterministic known-solution partial-board checks across 5×5–15×15 and budgets 1, 1,000, 12,000 and 50,000; verify zero false contradictions and zero incorrect commitments.
- [x] Add a four-line-specific Bayesian readiness posterior; bump player-model schema 10→11 while preserving previous global/technique evidence, outcomes and feedback.
- [x] Open the 50,000-check sampling window at mastery ≥0.90 and keep it open until two completed-puzzle exposures exist; sustained work then requires readiness ≥0.86, with a 5,000-check re-probe only at mastery ≥0.96 if readiness remains low.
- [x] Keep four-line proof budget at zero in synchronous foreground fallback; background Worker path derives the budget from the local technique posterior.
- [x] Add `npm run bench:four-line` to `bench:all`; update README, architecture, decisions, file map, changelog, version marker, release notes, benchmark reports and next-run handoff.
- [x] Bump service-worker shell v21→v22; progress storage key v6 remains unchanged.
- [~] The 220 randomized cases are sampled soundness evidence, not a formal proof for all clue sets or proof paths.
- [~] Four-line technique activation was sparse in random cases; targeted fixture coverage is essential.
- [~] Human difficulty calibration and physical Android/browser Worker profiling remain outstanding.


### v1.14.0 final release verification

- [x] Re-ran the complete automated test suite: 154/154 passed.
- [x] Re-ran JavaScript syntax checks: passed.
- [x] Re-ran the four-line benchmark: 220/220 randomized known-solution cases, zero false contradictions, zero wrong deductions; targeted 11×11 and generated unique 15×15 fixtures passed.
- [x] Re-ran the independent exact uniqueness corpus: 126/126 completed, zero failures or budget exhaustion.
- [x] Re-ran the existing proof-soundness corpus: 300/300 passed, zero false contradictions and zero wrong commitments.
- [x] Re-ran the three-line corpus: 220/220 passed.
- [x] Re-ran four-seed expert candidate-pool smoke: 4/4 selected puzzles in each arm, all six distinct fingerprints independently confirmed.
- [x] Re-ran 15×15 stress: 8/8 runs, 24 candidate validations, zero failures; final median 678.92 ms, P90/maximum 1,939.96 ms.
- [~] Aggregate `npm run bench:all` exceeded the environment's 300-second limit; release-critical benchmark components were run separately.
- [~] Fresh-extraction retest: internal manifest 235/235, 154/154 tests, syntax checks, four-line benchmark, 126-case oracle, 300-case soundness, 220-case three-line benchmark, expert-pool smoke and 8/8 stress all passed; see `benchmarks/FRESH-ARCHIVE-RETEST-V1.14.0.md`. Node/Linux results do not replace physical Android/browser QA or real-player calibration.


## v1.15.0 four-line solver assurance and axis verification

- [x] Report row-primary and column-primary four-line check counts separately while retaining the existing aggregate counter.
- [x] Report row-primary and column-primary four-line pattern removals separately while retaining the existing aggregate counter.
- [x] Add diagnostic-only `fourLineAxisFilter` values `both`, `rows` and `columns`; default production behavior remains both axes.
- [x] Isolate the 11×11 fixture's column-primary proof: five pattern removals, two forced cells and two propagation cycles.
- [x] Verify the row-primary-only pass removes no patterns on that same fixture.
- [x] Verify the normal both-axis pass removes six patterns, forces two cells and takes three propagation cycles.
- [x] Independently reject the opposite values of both forced cells with the exact row-mask oracle.
- [x] Add seven proof-budget boundary cases from 1 to 50,000 checks; reconcile row and column counters and assert no cap is exceeded.
- [x] Preserve the all-or-nothing quadruple rule: incomplete groups do not prune candidate domains.
- [x] Keep player-model schema 11, progress key v6 and existing Bayesian exposure thresholds unchanged.
- [x] Keep four-line reasoning in the background Worker; synchronous foreground fallback remains at zero four-line checks.
- [x] Bump service-worker shell v22→v23 and retain old-cache cleanup.
- [x] Update README, architecture, decisions, version marker, changelog, release notes, benchmark report and handoff.
- [~] The expanded tests are bounded assurance, not a formal proof over all clue sets or all execution paths.
- [~] Human difficulty calibration, real-player testing and physical Android/browser profiling remain outstanding.


### v1.15.0 release verification

- [x] Automated regression suite: 158/158 passed.
- [x] JavaScript syntax checks passed.
- [x] Four-line v2 benchmark: column-only and row-only isolation reproduced; 220 randomized known-solution cases, zero false contradictions and zero wrong deductions.
- [x] Seven-budget sweep: 1, 100, 1,000, 12,000, 25,000, 49,984 and 50,000 checks; no run exceeded its cap.
- [x] Independent exact uniqueness corpus: 126/126 completed with zero failures or budget exhaustion.
- [x] Existing proof-soundness corpus: 300/300 passed with zero false contradictions and zero wrong commitments.
- [~] Full `bench:all`, physical Android/browser Worker profiling and real-player difficulty calibration are not release claims in this run; component benchmark results are recorded in `benchmarks/RELEASE-BENCHMARKS-V1.15.0.md`.


## v1.23.0 Worker lifecycle and profiling

- [x] Production puzzle Worker exercised through an isolated Node Worker-thread adapter.
- [x] Generation latency, worker-isolate heap, main-thread timer drift and cancellation recorded.
- [x] Invalidating a pending preload terminates its Worker; next request recreates it lazily.
- [x] Regression verifies stale worker messages cannot satisfy a newer plan.
- [ ] Browser Worker and physical Android measurements remain outstanding.
- [x] Final v1.23.0 ZIP extracted cleanly; 453 internal manifest entries verified; 199/199 tests and syntax checks passed.


## v1.24.0 mobile interface clarity

- [x] Remove the misleading fifth-cell separator from 5×5 and 7×7 boards; keep true 5-cell bands on 10×10 and 15×15 boards.
- [x] Increase row/column clue separation and contrast for compact phone screens.
- [x] Reduce the ordinary grid stroke while preserving a stronger band boundary.
- [x] Refine the portrait action dock and keep the compact landscape control rail.
- [x] Make the Restart symbol visually distinct from Undo.
- [x] Add regression tests for divider positions and responsive layout bounds.
- [x] Preserve puzzle generation, solver logic, adaptive progression, progress key v6, player-model schema 12 and save compatibility.
- [x] Advance the offline shell v30→v31.
- [~] Visual rendering in a browser and physical Android device QA remain to be completed outside this runner.
