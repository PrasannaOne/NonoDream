## v1.25.0 deep polish and cleanup

- Board input is delegated through four stable root listeners (pointerdown, click, keydown, animationend), replacing the previous three listeners on every cell. Cached cell and clue nodes are used for cell refresh, keyboard focus and row/column completion marks.
- Theme audit now enforces 3:1 grid-boundary contrast against cells and 4.5:1 primary text contrast against each theme background. Ocean theme colour, CSS background and swatch now match. System-native fonts avoid external font downloads.
- Obsolete multi-mode repository/runtime wrappers and unreferenced `serializePlayerModel`, `isLogicallySolvable`, `generateEasyPuzzle` and `isSolved` helpers were removed. Legacy save-key readers and deterministic legacy puzzle restore remain intentionally for compatibility.
- Progress key advanced to `prasannaone.nonodream.progress.v7`. Selected profile migration preserves the active board, puzzle seed/legacy marker, action statistics, elapsed time, points, completed-level history and adaptive fingerprints/signatures. The old save remains as a rollback-safe source until a full reset.
- Automated suite: 220/220 passed; independent oracle: 126/126 no failures; known-solution soundness: 300/300 no contradictions or wrong commitments. Manual browser/physical-device verification remains required before describing performance on actual devices. See `docs/QUALITY-AUDIT-V1.25.0.md`.

**Current version:** 1.25.0  
**Release date:** 2026-12-04  
**Progress storage key:** `prasannaone.nonodream.progress.v7`  
**Service-worker shell:** `prasannaone-nonodream-shell-v38`

## v1.24.4 UX changes

- Settings is a compact, non-scrolling palette chooser. Optional challenge feedback and learning details have separate small dialogs.
- The learning popup is bounded to a short overview and up to three skill rows; learning-only and full-game reset actions remain available there.
- Fill and Cross share one centred dock below the board. Short landscape retains its stacked side dock.
- Grid strokes and 5-cell band separators are lighter; the separator multiplier is 1.25×.
- Desktop layout remains mouse-, pointer-, drag- and keyboard-playable. Puzzle engine, progression, progress key v6 and player-model schema 12 are unchanged.

**Current version:** 1.24.4  
**Release date:** 2026-12-04  
**Service-worker shell:** `prasannaone-nonodream-shell-v37`

## v1.24.2 completed work

- The gameplay toolbar contains only Fill and Cross.
- Undo/Redo controls, keyboard shortcuts, app handlers, board methods and board move-history stacks were removed.
- Old progress saves remain readable; legacy undo counters are ignored/discarded.
- Service-worker shell advances v32→v33. Progress key v6 and player-model schema 12 remain unchanged.

## v1.24.2 verification snapshot

- Regression tests verify no undo/redo methods, stacks, buttons or shortcuts remain in the active game.
- Full test and syntax-check results are recorded with the v1.24.2 archive.

## v1.24.1 completed work

- The original Nonogram interface is the visual reference: a restrained header with heart, Share and Settings; a central board; and an icon-led circular action dock.
- The action dock contains four distinct controls: Undo, Redo, Fill and Cross. Redo remains in the DOM and is disabled only when the board history has no redo state.
- Labels remain accessible to assistive technology; icons are the visible treatment. Four columns are used in portrait and four stacked targets in compact landscape.
- Settings and About sheets use a quieter three-column theme picker and expose the repository link.
- v1.24.0 clue spacing, lighter grid strokes and correct 5-cell divider placement are preserved. No engine, generator, progression or save-schema changes.
- Service-worker shell advances v31→v32.

## v1.24.1 verification snapshot

- Redo remains present in `index.html`, bound to `redoMove()`, and covered by `tests/undo-redo.test.js`.
- UI regression test covers the four controls, header Share placement and responsive action-dock layout.
- Headless Chromium launch/screenshot timed out even on a simple data URL in this runner; no rendered-browser QA is claimed. Physical Android QA remains outstanding.

## v1.24.0 completed work

- Corrected major grid separators so they appear only at actual internal 5-cell band boundaries. The 7×7 screen no longer receives a false divider after its fifth row/column.
- Improved the separation and contrast of row/column clue runs for phone readability.
- Reduced grid-line weight and refined the bottom action dock's button sizing, icon sizing, labels and disabled-state contrast.
- Gave Restart a distinct circular refresh glyph and clearer tooltip.
- Added layout regression tests for 5×5, 7×7, 10×10 and 15×15 boards.
- No puzzle-engine, generator, adaptive-progression, progress-key, player-model or save-format changes. Progress key v6 and model schema 12 remain unchanged. Service-worker shell advances v30→v31.

## v1.24.0 verification snapshot

- Fresh archive extraction passed `unzip -t`; all 463 internal SHA-256 manifest entries verified.
- Automated regression suite: 204/204 passed from the extracted archive.
- JavaScript and `.mjs` syntax checks passed.
- Headless Chromium did not complete local navigation in this runner; no browser screenshot or physical Android QA is claimed.
- Responsive layout tests cover 320–720 px viewports, but real-device visual confirmation remains outstanding.

## v1.23.0 completed work

- Added `benchmarks/node-worker-runtime-profile-v1.23.0.mjs` and a thin Node Worker-thread adapter that imports the production `web-port/puzzle-worker.js` module.
- Measured 8×8/3 candidates at 62.90 ms, 10×10/3 at 59.63 ms, 12×12/3 at 83.39 ms, 15×15/3 at 199.67 ms and 15×15/5 at 424.67 ms. All five cases generated solved puzzles.
- Worker-isolate heap used ranged from 7.88 MB to 10.93 MB. Main-thread maximum timer drift ranged from 0.31 ms to 0.97 ms. A repeat run recorded 54.10–394.62 ms across the same five profiles and 2.02 ms cancellation, confirming that these are observations rather than stable percentiles.
- Cancellation probe terminated an active 15×15 five-candidate Worker in 1.44 ms; no late result arrived.
- Fixed `createPuzzlePreloader().invalidate()` to terminate pending stale work. A subsequent request creates a new Worker lazily. Regression coverage verifies termination, stale-message rejection and recreation.
- Service-worker shell v28→v29. Progress key v6 and player-model schema 12 unchanged.

## v1.23.0 verification snapshot

- v1.22.0 baseline tests: 197/197 passed before edits.
- Final v1.23.0 test and syntax results are recorded in the release report and archive verification transcript.
- Run `npm run bench:worker-profile` to reproduce the Node Worker-thread profile.
- Browser Worker and physical Android performance remain unmeasured. Chromium in the run environment failed to navigate even a trivial headless page, so no browser claim is made.

## v1.22.0 completed work

- Added `benchmarks/generator-trace-ranking-audit-v1.22.0.js` and `npm run bench:trace-ranking`.
- Controlled 330-puzzle line-pattern sweep: 21 candidates used line-pattern proofs; four used actual nested proof branches. The legacy nested-event rule overstated those candidates by 35.75 aggregate score points.
- Production-profile comparison: 150 candidates across 30 five-candidate batches, zero failures, no nested proof activations and no selected-candidate changes under corrected scoring.
- 20-seed 15×15 expert-pool comparison: 5-candidate pool selected advanced-technique puzzles in 14/20 cases versus 7/20 for 3 candidates; mean generation time increased from 463 ms to 698 ms.
- No generator policy change was justified. Keep the existing pool policy. No runtime asset changed; service-worker shell remains v28.

## v1.22.0 verification snapshot

- Automated tests: 197/197 passed; JavaScript and `.mjs` syntax checks passed.
- The 330-case and 150-candidate trace-ranking audit completed with zero generation failures.
- The 20-seed candidate-pool benchmark completed 20/20 selections in both arms; exact-oracle checks completed for eight selected results per arm.
- Browser Worker and physical Android performance remain unmeasured; human difficulty calibration remains outstanding.

## v1.21.0 completed work

- Corrected line-pattern proof depth to reflect actual nested proof work, not the configured maximum. Each rejected pattern records its own `proofDepth` and `nestedProofPatternsRejected`; trace events report actual nested proof count and local nested probe work.
- Difficulty analysis now counts nested rejected-pattern proof branches and advances to analyser version `human-logic-trace-v14-actual-proof-depth-and-event-work`. Regenerated the 440-sample engine-relative percentile reference with 40/40 valid puzzles at each grid size.
- Changed three-/four-/five-line, paired-line and grouped-band trace work counters to per-event deltas. Four-/five-line row/column checks and pattern-removal counts are event-local rather than cumulative.
- Added `tests/reasoning-trace-accuracy.test.js` and `npm run bench:trace-audit`.
- Deterministic 160-case audit: 7,461 trace steps, 19,572 deductions, zero false contradictions, wrong commitments, duplicate cell attributions, forced-cell mismatches, removal-attribution mismatches or per-event work overcounts.
- No solver deduction algorithm, player-facing UI, save migration, progress key or player-model schema changed. Progress key v6 and schema 12 remain; service-worker shell advances v27→v28.

## v1.21.0 verification snapshot

- Automated regression suite: 194/194 passed. Full JavaScript / `.mjs` syntax check passed. See `benchmarks/RELEASE-BENCHMARKS-V1.21.0.md` for the remaining benchmark matrix.
- The regenerated 440-sample engine-relative calibration benchmark passed with monotonic per-size maps. The nested 7×7 fixture still requires and records actual depth-two proof work. A separate 5×5 fixture configured for depth two but using zero nested probes is correctly reported as depth one.
- Real browser Worker, physical Android and human difficulty calibration remain outstanding.

## v1.20.0 completed work

- Added `benchmarks/hybrid-adversarial-stress-v1.20.0.js`: 100 deterministic cases across 11×11–15×15, five structures and four reveal rates.
- All 100 cases had zero false contradictions, zero incorrect commitments and zero per-stage proof-budget overruns. 66 solved and 34 safely stalled.
- Maximum observed hybrid re-propagation rounds: 1; maximum line candidate count: 495; total grouped-band checks: 109,719; maximum one-case grouped work: 42,396/50,000. Recorded Node/Linux latency: mean 3.470 ms, median 0.135 ms, P90 7.226 ms, max 34.227 ms.
- Added `tests/hybrid-adversarial-stress.test.js` with 25 deterministic structural cases and `npm run bench:hybrid-stress`.
- Repeated timings show first-run warm-up/JIT effects. These Node/Linux measurements do not establish browser Worker or Android performance.
- No engine algorithm, technique, save migration, UI, progress key, player-model schema or service-worker cache change. Progress key v6, schema 12 and shell v27 remain unchanged.

## v1.20.0 verification snapshot

- Automated tests: 190/190 passed.
- JavaScript and `.mjs` syntax checks: passed.
- Existing 220-case shared-hybrid benchmark: zero false contradictions and zero incorrect commitments.
- New 100-case adversarial stress benchmark: zero false contradictions, zero wrong commitments and zero proof-budget overruns.
- New 25-case adversarial regression: passed.
- Physical Android, browser Worker and human difficulty calibration remain outstanding.

## v1.19.0 completed work

- Added `partitionLineGroups`: 11×11 uses 5+3+3, 12×12 uses 5+4+3, 13×13 uses 5+5+3, 14×14 uses 5+5+4 and 15×15 uses 5+5+5.
- Added `grouped-band-consistency`, joining pairs of complete row or column bands and checking each combined assignment against every perpendicular clue domain while using the shared monotonic row/column domains.
- A pair only begins when its complete worst-case Cartesian product × perpendicular clue count fits the remaining `maxGroupedLineChecks` budget. A partial/over-budget pair is skipped without pruning; budget exhaustion is not contradiction. Pairwise band support is necessary consistency, not full global CSP consistency.
- Targeted 11×11 fixture: 19 candidate-pattern removals, 40,499 grouped checks and three more committed cells than its existing-reasoning baseline. Targeted 15×15 fixture: five removals and twelve more committed cells than baseline. Every committed cell matches its known solution.
- Matched 220-case random known-solution benchmark: 2/220 cases produced grouped-pattern removals; one had one additional committed cell. Five total patterns were removed in 29,536 checks; 354 complete band-pair evaluations and 62 skipped pairs. Zero false contradictions and zero incorrect commitments. Node/Linux grouped-arm solver time 199.64 ms total, mean 0.91 ms per case, maximum 5.93 ms per case in the root-level fresh-extraction rerun. This sample shows the technique is rare, not a broad average solving improvement.
- Added grouped-band level-8 trace/readiness and gated it behind mastery ≥0.995 plus at least two five-line observations at readiness ≥0.92. First exposure uses 5,000 checks; later work depends on grouped-band's own posterior and caps at 50,000.
- Foreground fallback and standalone analysis explicitly set grouped budget to zero. Worker adaptive generation reports per-candidate grouped work. Service-worker shell advances v26→v27.
- Preserved schema 12 and progress key v6. Older schema-12 data receives a neutral grouped-band prior while previous evidence remains intact.

## v1.19.0 verification snapshot

- Targeted grouped-band tests: 4/4 passed. Adaptive generator and Bayesian technique integration tests passed.
- Grouped-band 220-case sample: zero false contradictions, zero incorrect commitments, all grouped checks within the cap.
- Release QA complete: final frozen ZIP passed integrity checks, its 428-file manifest verified in a clean extraction, and the extracted copy passed 188/188 tests plus syntax checks. The grouped-band benchmark passed in a clean extraction of the same executable source before final documentation/manifest freeze. ZIP SHA-256 sidecar verified.
- Remaining product QA: real browser Worker profiling, Android/low-end device profiling, and human difficulty calibration. The current random sample shows low activation frequency; preserve the tight gate and do not claim broad performance or solving gains.

---

## v1.18.0 completed work

- Replaced per-technique candidate-domain reconstruction with one solver-invocation-scoped set of shared row/column line domains for three-line, four-line, five-line and paired-line reasoning.
- Shared domains are monotonic: sound candidate removals survive across techniques; committed board cells filter domains further; no removed candidate is reintroduced within the invocation.
- Added row/column consensus from complete remaining domains and bounded fixed-point re-propagation when a technique prunes candidates without immediately forcing cells.
- Kept recursive/hypothetical solver probes isolated: each invocation owns its own candidate-domain state.
- Added result counters: `hybridDomainPrunings`, `hybridBoardFilterRemovals` and `hybridPropagationRounds`.
- Both independently unique 8×8 fixtures that previously demonstrated additional five-line deductions now solve from blank with combined three-/four-line reasoning and `maxFiveLineChecks: 0`. The stored v1.17 four-line-stall states remain in the fixtures so row-primary and column-primary five-line proofs can still be tested independently.
- Added `npm run bench:hybrid`: 220 known-solution partial boards across 5×5–15×15; 159 solved and 61 safely stalled; zero false contradictions and zero incorrect commitments; 617 shared-domain prunings, 769 board-filter removals and nine re-propagation rounds. Node solver time was 332.96 ms total and 22.91 ms maximum per case.
- Synthetic fully-ready Worker-preload shared-core stress: 12×12 completed 8/8 batches and 40 candidates; one candidate consumed 49,858 checks but removed zero patterns. Median 323.59 ms, P90/max 402.94 ms; transient heap max +13,843.45 KiB; RSS max +21,004 KiB. 15×15 completed 8/8 batches and 40 candidates with no five-line activation; median 590.45 ms, P90/max 2,016.59 ms; transient heap max +18,321.06 KiB; RSS max +25,208 KiB. These are Node shared-core measurements, not browser Worker-thread or Android measurements.
- No new reasoning technique, Bayesian posterior, save migration, progress-key change or player-facing feature. Player-model schema 12 and progress key v6 remain unchanged. Service-worker shell advances v25→v26.

## v1.18.0 verification snapshot

- Automated tests: 179/179 passed after the v1.18 release-integrity assertion was added.
- JavaScript and `.mjs` syntax checks: passed.
- Hybrid-domain benchmark: 220/220 known-solution partial-board cases; 159 solved, 61 safely stalled; zero false contradictions and zero wrong commitments.
- Both target 8×8 fixtures solve from blank with three-/four-line budgets and zero five-line checks; the independent exact oracle proves each has exactly one solution.
- Isolated five-line regression: row- and column-primary historical states still force their target cells; opposite-value exact-oracle searches complete with zero solutions.
- Independent exact uniqueness corpus: 126/126; proof-soundness corpus: 300/300; three-line and four-line soundness corpora: 220/220 each.
- Worker-preload shared-core stress: 12×12 and 15×15 each 8/8 batches and 40 candidates; zero candidate failures. Five-line work activated once in 12×12 and not in the 15×15 sample.
- Full `npm run bench:all` was not used as a release claim because the aggregate chain can exceed the command execution limit. Release-critical benchmark components were run individually.
- Fresh ZIP gate must be completed on the final frozen archive: verify `zip -T`, external SHA-256, internal manifest, `npm test`, `npm run check`, hybrid/independent-oracle/soundness/five-line benchmarks and the Worker stress components. Record any timeout as a timeout, never a pass.

## Important scope limits

- Shared propagation is supported by two targeted exact-unique fixtures and 220 randomized known-solution partial boards; these finite tests are not formal proof over every puzzle or solver path.
- The two 8×8 fixtures demonstrate a specific improvement in cooperation between existing reasoning stages. They do not prove a global increase in human-perceived difficulty or that five-line reasoning is obsolete on all puzzles.
- The 12×12 active Worker candidate consumed almost all of its five-line budget but produced no five-line pattern removals in this v1.18 run. Treat this as a worst-case work observation, not evidence of useful pruning.
- The 15×15 sample had no five-line activation; it is not a measurement of worst-case active five-line work at that size.
- Node shared-core timings and memory figures are not actual browser Worker isolation, Android, thermal or low-end-device measurements.
- No real-player study or human difficulty calibration was performed. Engine scores and technique traces are not human difficulty.

## Product contract to preserve

- Conventional abstract Nonogram only. Clue-based filled/empty grid solving; no photos, image imports, object recognition or picture generation.
- New journeys begin on a neutral 7×7 board, without questionnaires or experience selection.
- Grid size and logical difficulty remain independent.
- Local Bayesian model distinguishes accuracy from pace. Speed alone is never skill; slow accurate play is not penalised.
- Preserve the clean existing board, disabled board pinch-to-zoom, save compatibility and offline-first operation.
- No cloud AI dependency, neural network, player-facing new mode or extra settings without discussion.
- Do not add six-line or higher consistency just to match the board dimension. Investigate a new reasoning family only when a reproducible fixture proves a concrete gap and complete proof work fits a safe budget.

## Highest-value next priorities

1. **Real browser Worker profiling.** Measure 3- versus 5-candidate pool latency, peak memory, cancellation responsiveness and UI responsiveness.
2. **Physical Android profiling.** Repeat on low-/mid-range devices, including thermal and offline update lifecycle checks.
3. **Consent-based human playtests** with beginners and experienced Nonogram solvers to calibrate perceived difficulty, accuracy and pace. Keep telemetry local unless separately consented.
4. Preserve soundness: incomplete tuple work is never contradiction; guesses are never deductions; hypothetical probes remain isolated.

## Reproduction commands

```bash
npm test
npm run check
npm run bench:hybrid
npm run bench:five-line
npm run bench:oracle
npm run bench:soundness
npm run bench:three-line
npm run bench:four-line
npm run bench:five-line-worker
GRID_SIZE=12 SAMPLES=8 node --expose-gc benchmarks/five-line-worker-stress-benchmark.js
GRID_SIZE=15 SAMPLES=8 node --expose-gc benchmarks/five-line-worker-stress-benchmark.js
npm run bench:expert-pool:smoke
npm run bench:stress
npm run bench:all
```

The aggregate chain can exceed the command environment limit. Run release-critical components independently and keep any timeout documented. Extract the complete ZIP into a clean directory and rerun tests and key benchmarks there.

---

## v1.17.0 historical context

- Added the complementary row-primary five-line fixture by transposing the v1.16 column-primary 8×8 fixture. The transposed clues were independently re-derived and the exact oracle confirmed one solution (2,449 DFS nodes).
- Added frozen per-candidate Worker-preload metrics and batch-level five-line proof accounting. Candidate ranking and UI were unchanged.
- The synthetic shared-core profiles recorded one 12×12 candidate using 49,912 checks and two pattern removals in the v1.17 run; the corresponding 15×15 sample had no activation. These values are historical and differ from the v1.18 rerun.
- v1.17 preserved schema 12 and progress key v6; it advanced the service-worker cache v24→v25.

## v1.16.0 historical context

- v1.16 introduced bounded five-line consistency with complete tuple checks, up to seven patterns per primary domain and a hard 50,000-check cap.
- Its column-primary 8×8 fixture stalls after 49,823 four-line checks; a complete quintuple forces two cells within 5,647 five-line checks. The independent oracle confirms one unique solution (2,449 nodes) and rejects both opposite cell values.
- Introductory Worker exposure requires mastery ≥0.97 plus at least two four-line observations at readiness ≥0.88; the first two five-line observations use 6,000 checks. Sustained readiness requires ≥0.90; maximum 50,000.
- Player-model schema 12 and progress key v6 were introduced/preserved in v1.16. v1.17 does not change either.

---

## v1.15.0 completed work

- Added row-primary and column-primary four-line diagnostics: `fourLineRowChecks`, `fourLineColumnChecks`, `fourLineRowPatternRemovals` and `fourLineColumnPatternRemovals`. Existing aggregate counters remain unchanged.
- Added diagnostic-only `fourLineAxisFilter`, accepting `both`, `rows` and `columns`. Default is `both`; the app and Worker do not set the filter, so production behavior remains two-axis propagation.
- Isolated the existing 11×11 fixture. Column-primary consistency alone removes five patterns, forces the two exact-oracle-verified cells and requires two propagation cycles. Row-primary consistency alone removes no patterns. The normal combined pass removes six patterns, forces the same two cells and requires three cycles.
- Added a seven-point budget sweep (1, 100, 1,000, 12,000, 25,000, 49,984 and 50,000). All check totals stayed within caps; the all-or-nothing quadruple contract remains intact.
- Full test suite: 158/158 passed. JavaScript syntax checks passed.
- Four-line benchmark: 220 randomized known-solution partial boards; zero false contradictions and zero wrong deductions. The separate 15×15 named fixture remains independently unique: one exact solution after 492,954 oracle DFS nodes.
- Independent oracle: 126/126 completed, no budget exhaustion. Existing proof-soundness corpus: 300/300, no false contradictions or wrong commitments.
- Expert-pool smoke: 4/4 selected puzzles in each arm; advanced technique traces appeared in 1/4 (3 candidates) vs 3/4 (5 candidates). This is a small synthetic engine comparison only.
- 15×15 stress: 8/8 generation runs, 24 candidates, zero failures. Median 246.27 ms, P90/max 865.33 ms; maximum observed heap-used delta 9,760.5 KiB, post-GC retained heap delta 261.9 KiB, RSS delta 19,280 KiB on Node v22.16.0 Linux/x64.
- Full-grid generation benchmark: three samples/profile/size, all 9/9 candidates validated in each profile/size. Experienced 15×15: mean 256.29 ms, median 192.14 ms, max 446.46 ms.
- Player-model schema 11 and progress key v6 are unchanged. Existing Bayesian thresholds remain unchanged. Four-line reasoning remains Worker-only and the synchronous foreground fallback still uses a zero four-line budget.
- Service-worker cache advances v22→v23. No player-facing feature, control, save migration or new reasoning technique was added.

## Product contract to preserve

- Conventional abstract Nonogram only: clue-based filled/empty grid solving. No photos, imports, object recognition or image-to-puzzle features.
- A new journey starts directly on a neutral 7×7 puzzle. No onboarding questionnaire, experience selector, starting-size choice or manual difficulty mode.
- Grid size and logical difficulty stay independent. A player can prefer a difficult 10×10.
- The local Bayesian player model learns from completed play. Speed alone is never skill; fast progression requires accuracy. Slow accurate play is not penalised.
- Keep the existing uncluttered board, touch interaction and intentionally disabled pinch-to-zoom behavior.
- Preserve offline-first operation, local-only learning data, save compatibility and service-worker cache cleanup.
- Do not add a neural network, cloud dependency or external AI API without a demonstrated need.

## Known limitations

- The 220-case four-line randomized benchmark is sampled soundness evidence, not a formal proof for all possible clue sets or all solver paths.
- The 11×11 fixture proves a specific column-primary higher-order deduction; it does not establish broad technique activation across ordinary generated puzzles.
- The 15×15 fixture is independently unique, but broader independent uniqueness coverage is represented by the bounded 126-case corpus, not every generated candidate.
- Engine-relative difficulty is not calibrated against human solving sessions. Synthetic persona simulations are controller tests, not human research.
- Node/Linux timing and memory values are not Android or browser measurements. Physical Android/browser/PWA lifecycle and Worker memory QA remain outstanding.
- No real-player playtest was conducted in this development run.
- The aggregate `npm run bench:all` was not used as a release claim. The release-critical benchmarks listed above were run individually; outputs are stored under `benchmarks/run-logs/v1.15.0/`.

## Highest-value next work

1. **Investigate five-line consistency only as a research spike.** Search for a concrete unique puzzle/partial-state fixture where four-line propagation stalls and a five-line tuple has complete support proof. Do not implement five-line reasoning unless the fixture is independently validated and the complete worst-case budget can fit safely.
2. Expand four-line tests to asymmetric rectangular internal test boards only if the engine's supported square-grid contract is deliberately extended; otherwise preserve square-only product behavior.
3. Profile the actual Worker path with four-line first-exposure enabled on low- and mid-range Android devices. Record message latency, generation duration, memory and UI responsiveness.
4. Run consent-based human playtests with complete beginners and experienced Nonogram solvers to calibrate engine-relative difficulty and test cold-start recognition.
5. Preserve the distinction between proof-budget exhaustion and contradiction. Never convert incomplete tuple work into a deduction.

## Reproduction commands

```bash
npm test
npm run check
npm run bench:four-line
npm run bench:oracle
npm run bench:soundness
npm run bench:three-line
npm run bench:expert-pool:smoke
npm run bench:stress
npm run bench
npm run simulate
```

The complete project archive, internal SHA-256 manifest and sidecar checksum are delivered together. Extract the ZIP into a clean directory and rerun the test and selected benchmark commands before the next release.

## Historical handoff notes

## v1.14.0 completed work

- Added bounded `four-line-consistency`: complete tuples of four row or column line masks must be supported by every perpendicular clue domain.
- A quadruple is only processed if its full worst-case crossing-check count fits the remaining 0–50,000 budget. Primary domains above seven patterns are skipped. An incomplete quadruple is never pruned.
- Added an 11×11 partial-state fixture where three-line reasoning stalls and four-line consistency removes six patterns and forces two cells. An independent row-mask DFS separately found zero completions when either opposite cell value was assumed under the same initial marks.
- Added a generated 15×15 unique puzzle that stalls with four-line disabled but solves with it enabled: eight patterns removed, three cells forced; independent column-first exact oracle completed at 492,954 nodes.
- Added 220 deterministic known-solution partial-board checks across 5×5–15×15 with four budgets. Result: zero false contradictions and zero wrong commitments; four-line pruning activated in 11 of 220 randomized partial-board cases. A separate 60-seed 15×15 generation sweep produced 60/60 valid puzzles and activated four-line reasoning in one; the named generated fixture above is independently unique.
- Added a four-line-specific Bayesian readiness posterior. Player-model schema 10→11 preserves existing global/technique evidence, recent outcomes and feedback; the new technique starts with zero observations.
- First exposure opens a 50,000-check sampling window at mastery ≥0.90 and keeps it open until two completed-puzzle observations exist. Sustained work then requires readiness ≥0.86; a low-readiness profile can receive a 5,000-check re-probe only at mastery ≥0.96.
- Background Worker generation may use the new proof. The synchronous foreground fallback explicitly passes `maxFourLineChecks: 0`.
- Service-worker shell advances v21→v22; progress key v6 is unchanged.
- Final source rerun: 154/154 tests and syntax checks passed. Four-line final run: 220/220 randomized cases, zero false contradictions/wrong deductions; 60/60 generated 15×15 puzzles, one activation. Independent oracle 126/126, proof soundness 300/300, three-line 220/220, expert-pool smoke 4/4 per arm, stress 8/8 and persona simulation all completed.
- Fresh ZIP extraction: manifest 235/235, 154/154 tests, syntax, four-line, oracle, soundness, three-line, expert-pool smoke, stress and persona simulation all passed. Full aggregate `bench:all` exceeded the 300-second environment limit and is not marked passed; individual release-critical benchmarks passed separately. See `benchmarks/FRESH-ARCHIVE-RETEST-V1.14.0.md`.

## Recommended next work

1. Expand four-line fixtures to include column-axis quadruples, multiple propagation cycles, and budget boundaries.
2. Measure the four-line Worker path on representative low/mid-range Android devices before broadening its first-exposure gate or budget.
3. Explore whether a five-line consistency relation can be justified by a concrete fixture and a bounded complete-tuple budget; do not implement it merely as a larger number.
4. Run consent-based human playtests to calibrate engine-relative difficulty and validate whether technique exposure predicts real player challenge.

## Product contract to preserve

- Conventional abstract Nonogram only: clue-based filled/empty grid solving. No photos, imports, object recognition or image-to-puzzle features.
- A new journey starts directly on a neutral 7×7 puzzle. No onboarding questionnaire, experience selector, starting-size choice or manual difficulty mode.
- Grid size and logical difficulty stay independent. A player can prefer a difficult 10×10.
- The local Bayesian player model learns from completed play. Speed alone is never skill; fast progression requires accuracy. Slow accurate play is not penalised.
- Keep the existing uncluttered board, touch interaction and intentionally disabled pinch-to-zoom behavior.
- Preserve offline-first operation, local-only learning data, save compatibility and service-worker cache cleanup.
- Do not add a neural network, cloud dependency or external AI API without a demonstrated need.

## v1.13.0 completed work

- Added bounded `three-line-consistency`: complete tuples of three row or column line patterns must be supported by every perpendicular clue domain.
- A triple is only processed when its full Cartesian product fits the remaining 0–50,000 check budget. No partial triple can prune candidates. Primary domains above eight candidates are skipped.
- Added a unique hand-reviewed 5×5 partial-board fixture where ordinary line logic stalls and three-line consistency solves the puzzle, forcing 13 cells.
- Added 220 deterministic known-solution partial-board checks across 5×5–15×15 with budgets 1, 250, 2,000, 12,000 and 50,000. Result: zero false contradictions and zero wrong commitments; technique activated in three random cases.
- Added the technique's own Bayesian readiness posterior. Player-model schema 9→10 preserves prior global/technique evidence, recent outcomes and ratings; the new technique starts with zero observations.
- First exposure is gated at global mastery ≥0.86 (1,500 checks); subsequent budgets depend on both global mastery and three-line readiness.
- Background Worker generation may use the new proof. The synchronous foreground fallback explicitly passes `maxThreeLineChecks: 0`.
- Service-worker shell advances v20→v21; progress key v6 is unchanged.
- `npm test`: 144/144 passed. `npm run check`: passed. Focused 220-case benchmark and full `npm run bench:all`: passed. Final fresh archive retest verified the 202-file manifest, 144/144 tests, syntax checks and the 220-case focused benchmark. The aggregate fresh-copy benchmark timed out at stress; standalone stress passed 8/8. The complete aggregate passed in the development copy and an earlier clean extraction of identical runtime source.

## Important limitations

- The 220-case randomized property benchmark is sampled soundness evidence, not a formal proof for every clue set or every solver path.
- The unique fixture proves this technique can make additional deductions on one concrete puzzle; it does not establish broad human difficulty.
- Engine-relative difficulty remains uncalibrated against human solving sessions. Synthetic profiles are not human research.
- Node performance and memory observations are not Android or browser measurements. Physical Android/browser/PWA lifecycle and memory QA remain outstanding.

## Highest-value next priorities

1. Expand three-line fixture coverage across more grid sizes and partial-board states; add adversarial tuple-budget boundary tests.
2. Investigate bounded four-line consistency only if a concrete unique fixture demonstrates a deduction unavailable to existing techniques and its complete budget can be proved safe.
3. Profile Worker latency and memory on physical low- and mid-range Android devices.
4. Run a consent-based human playtest to calibrate the engine-relative difficulty scale and validate whether technique exposure correlates with actual solving skill.
5. Continue preserving the distinction between proof-budget exhaustion and contradiction. Never convert an incomplete tuple search into a deduction.

## Reproduction commands

```bash
npm test
npm run check
npm run bench:three-line
npm run bench:oracle
npm run bench:soundness
npm run bench:expert-pool
npm run bench:stress
npm run bench:all
```

The aggregate chain may exceed the command environment limit at the stress stage; use the independent component commands and preserve the timeout as a limitation rather than claiming the aggregate passed.

The complete project archive, internal SHA-256 manifest and sidecar checksum are delivered together. Extract the ZIP into a clean directory and rerun the test and benchmark commands before the next release.

## v1.12.0 completed work

- The background preload candidate count is now evidence-triggered: five candidates when global mastery ≥0.74, repeated advanced line-pattern/paired-line evidence reaches at least two observations and 0.78 readiness, or at least two advanced techniques each reach three observations and 0.82 readiness. Otherwise it remains three.
- The synchronous foreground fallback stays at three candidates. Candidate count is part of deterministic preload identity.
- In eight paired deterministic 15×15 seeds with one synthetic expert profile, advanced solver-trace presence rose from 4/8 to 7/8 and mean engine score from 59.692 to 79.979. Mean generation time rose from 579.84 ms to 882.88 ms; five-candidate max was 1,188.65 ms.
- All 11 unique selected fingerprints in that run were independently confirmed by completed bounded exact-oracle searches. This is a small deterministic engine comparison, not human difficulty evidence.
- The independent test oracle now chooses row-first or column-first DFS from estimated line-pattern branching. The exact uniqueness contract and node caps are unchanged.
- Service-worker shell v20; progress key v6 and player-model schema 9 are unchanged. No save migration or player-facing UI was added.
- The final archive extraction verified its internal SHA-256 manifest, 136/136 tests, syntax, 126-case oracle and 300-case soundness benchmark. The final extraction passed a four-seed expert-pool smoke; the full eight-seed comparison had passed in an earlier fresh extraction of identical runtime source, but timed out on the final re-export. An eight-run stress attempt in an earlier fresh extraction of the same runtime source timed out; the final re-export passed a three-run fresh-copy stress profile 3/3. The development-copy eight-run stress run passed 8/8.

## v1.11.0 completed work

- Added a deterministic randomized proof-soundness property benchmark over 300 known-valid partial boards: 60 each at 5×5, 7×7, 10×10, 12×12 and 15×15.
- Each case derives clues from a known solution, reveals a subset of correct cells and checks the production solver with bounded proof techniques. It must not report contradiction, alter revealed values or commit a value that differs from the known completion.
- Benchmark result: 300/300 passed; zero false contradictions, zero wrong commitments; 239 solved and 61 safely stalled.
- Added 125 randomized regression cases to the automated test suite and `npm run bench:soundness` to `bench:all`.
- Random partial boards did not naturally exercise the forcing-pair trace; retain the existing dedicated hand-reviewed forcing-pair fixture.
- No solver implementation, gameplay, progress key, player-model schema or service-worker cache changed.

## v1.10.0 completed work

- Independent row-mask exact-oracle sample is now 126 deterministic cases across all supported 5×5–15×15 sizes: 20 cases each at 5×5–7×7, 12 at 8×8–10×10 and six at each size from 11×11 through 15×15.
- Independent per-case DFS-node caps: 2,000,000 through 10×10 and 5,000,000 at 11×11–15×15. An exhausted case is incomplete and never accepted as unique.
- Production solver output is differentially checked against each known generated solution.
- 72 adversarial low-budget checks cover six solver-budget profiles on 12 puzzles at 5×5, 8×8, 12×12 and 15×15. No valid fixture may be called contradictory, and no committed cell may disagree with the known solution.
- Added `benchmarks/performance-stress-benchmark.js` and `npm run bench:stress`: experienced-profile adaptive 15×15 candidate batch, three candidates, latency percentiles and Node memory observations. Uses the generator normal 500-attempt limit. The integrated suite runs eight samples; a separate `SAMPLES=20 npm run bench:stress` extended profile completed 20/20.
- Added `docs/HUMAN-PLAYTEST-PROTOCOL.md`, a consent-based privacy-preserving study proposal. It is a plan only; no real-player study was conducted in this run.
- Full release test, benchmark, manifest, fresh-extraction and checksum results are in `benchmarks/`.

## Important limitations

- The v1.11.0 randomized property sample is bounded and checks consistency with known valid completions; it is not a formal proof over every clue set or path.
- The 126-case sample is bounded. It does not prove every puzzle or every possible solver path.
- The 72 low-budget configurations are targeted regression checks, not a universal formal soundness proof.
- Engine-relative difficulty is not human-calibrated. Synthetic personas are not human research.
- Node performance and memory observations are not Android or browser measurements.
- Physical Android/browser/PWA lifecycle and memory QA remain outstanding.

## Highest-value next priorities

1. Verify the five-candidate Worker path on physical low- and mid-range Android devices: worker responsiveness, competing work, memory/CPU, completion-to-next-board delay, service-worker v20 upgrade and offline operation. The synchronous foreground fallback must remain at three unless separately measured.
2. Run a consent-based, privacy-preserving real-player study comparing perceived difficulty and solve experience for puzzles selected by three- versus five-candidate pools. Measure solve time, accuracy, hints, undo, restarts and subjective difficulty separately. Keep raw telemetry local unless separate consent/privacy decisions are made.
3. Review and expand proof-technique fixtures with experienced human Nonogram solvers; validate explanations, terminology and expected logical ordering.
4. Profile generator latency variance and worker queue behavior with realistic user journeys and device measurements before tuning the candidate-pool threshold.
5. Continue solver hardening only with independent counterexamples and bounded proofs. Never upgrade an incomplete search into a contradiction.

## Reproduction commands

```bash
npm test
npm run check
npm run bench:oracle
npm run bench:expert-pool
npm run bench:stress
SAMPLES=20 npm run bench:stress  # extended performance sample
npm run bench:all
```

The aggregate chain may exceed the command environment limit at the stress stage; use the independent component commands and preserve the timeout as a limitation rather than claiming the aggregate passed.

The complete project archive, archive manifest and SHA-256 sidecar are delivered together. Before the next release, extract the ZIP to a clean directory and rerun all commands there.

- Final frozen ZIP passed `zip -T`; its internal SHA-256 manifest verified in a clean extraction. The extracted archive passed 190/190 tests, syntax checks and the 100-case adversarial benchmark. Fresh-extraction benchmark latency: mean 3.957 ms, median 0.153 ms, P90 9.271 ms, max 39.577 ms.
