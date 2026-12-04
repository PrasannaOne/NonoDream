## v1.25.0 release summary

- Delegated board pointer, click, keyboard and animation events to four root handlers, replacing per-cell event listeners. Cached cell/clue nodes now serve the interaction hot paths.
- Tuned all six palettes so grid-line and major-divider boundaries reach at least 3:1 contrast against the cell surface; primary text remains at least 4.5:1 against each theme background.
- Aligned theme swatches and browser theme-colour metadata. Replaced unloaded Inter/Raleway references with native platform font stacks and no external font dependency.
- Removed obsolete multi-mode runtime state and retired unused engine/model helpers and stale CSS selectors. Kept one-time migration readers for older save keys and the legacy deterministic puzzle restore path.
- Advanced progress storage to v7. Older saves are copied into a flat single-journey record with the active profile, board snapshot, points, action counters and elapsed time retained.
- Updated offline shell to v38; player-model schema 12 remains unchanged.

# NonoDream version marker

- **Product version:** 1.25.0
- **Release name:** Polished Input, Palette Contrast & Leaner Runtime
- **Package:** `nonodream`
- **Progress storage key:** `prasannaone.nonodream.progress.v7`
- **Legacy save migration:** v6, v5 and earlier Nonogram/NonoDream keys remain readable.
- **Player-model schema:** 12 (unchanged)
- **Service-worker shell:** `prasannaone-nonodream-shell-v38`
- **Version date:** 2026-12-04
- **Supported puzzle sizes:** square grids 5×5 through 15×15
- **Complete archive:** `NonoDream-v1.25.0-Development.zip`
- **Archive SHA-256:** recorded in the sidecar `.sha256` file

## v1.24.2 patch addendum · Reference Control Polish

- Matched the restart control glyph to the original Nonogram reference: a single restrained restart arrow rather than the oversized dual-arrow refresh mark.
- Removed the numeric hint-cost badge from the hint button. Hint pricing remains enforced internally and is announced accessibly when needed; no floating number is shown on the game screen.
- Restored the original Nonogram button surface treatment for restart and hint controls.
- Advanced the offline app-shell cache from v33 to v34 so installed copies receive the corrected controls.
- No puzzle engine, generator, adaptive learning, progress storage, or save schema changes.

## v1.24.2 release summary

- Removed Undo and Redo controls, shortcuts, event handlers, board methods and the 50-action move-history buffer. Fill and Cross are the only tile tools.
- Simplified portrait action layout to two controls and compact landscape to two vertically stacked controls.
- Preserved restart, hints, drag painting, puzzle generation, solving, progression and the existing progress/player-model schema versions.
- Existing saves remain readable; obsolete undo counters are ignored and discarded during normalisation.
- Advanced the offline app-shell cache from v32 to v33.

## v1.24.1 release summary

- Restored the original Nonogram visual language for the main action dock: four balanced circular icon controls for Undo, Redo, Fill and Cross. Accessible labels and keyboard actions remain available.
- Kept Redo present at all times. It is visually muted only while there is no undone move to restore, and becomes available when Undo creates a redo state.
- Moved Share into the header beside the heart link and Settings, matching the original Nonogram navigation pattern.
- Refined Settings and About sheets with quieter headings, a three-column theme picker, and a direct repository link.
- Preserved the v1.24.0 clue spacing, lighter grid strokes and real 5-cell divider logic. No puzzle engine, generator, adaptive progression, save format, progress key or player-model schema changed.
- Advanced the offline app-shell cache from v31 to v32 so installed copies load the updated interface.

## v1.24.0 release summary

- Improved mobile Nonogram clue legibility with stronger clue contrast and larger visual separation between adjacent run values.
- Fixed major grid separators: they are now drawn only at actual internal 5-cell band boundaries. A 7×7 board no longer receives an arbitrary divider after cell five; 10×10 and 15×15 keep their intentional 5-cell grouping.
- Reduced cell-grid stroke weight for a less heavy board while keeping the major band boundary distinct.
- Refined the bottom action dock with consistent button geometry, icon sizing, labels and disabled-state contrast across portrait and landscape layouts.
- Replaced the restart button's undo-like glyph with a clear circular refresh symbol.
- Added focused regression coverage for major-divider locations and layout bounds. The puzzle engine, candidate ranking, progression, progress storage key v6, player-model schema 12 and save format are unchanged.
- Advanced the offline shell from v30 to v31 because the updated board renderer and stylesheet are cached application assets.

## v1.23.0 release summary

- Added a Node Worker-thread runtime profile that imports and executes the production `web-port/puzzle-worker.js` module through a thin `worker_threads` adapter. It measures message-to-result time, worker-isolate heap use, process RSS observation and main-thread timer drift.
- Five measured profiles all generated and solved: 8×8/3 candidates 62.90 ms; 10×10/3 59.63 ms; 12×12/3 83.39 ms; 15×15/3 199.67 ms; 15×15/5 424.67 ms. Worker-isolate heap used ranged from 7.88 MB to 10.93 MB. Main-thread maximum timer drift ranged from 0.31 ms to 0.97 ms. A repeat run recorded 54.10–394.62 ms across the same five profiles and 2.02 ms cancellation, confirming that these are observations rather than stable percentiles.
- Active Worker cancellation probe terminated a running 15×15 five-candidate job in 1.44 ms, with no late result.
- Fixed stale-preload invalidation: `invalidate()` now terminates an in-flight Worker immediately; the next request lazily creates a fresh Worker. Added regression coverage for termination, stale-message rejection and worker recreation.
- Service-worker shell advances v28→v29 because `puzzle-preloader.js` is part of the offline app shell.
- No solver technique, generator scoring, UI, progress key or player-model schema change.
- Browser Worker and physical Android profiling remain outstanding. The Node Worker-thread results are not presented as browser or device results.

## v1.22.0 release summary

- Benchmark-only development release; no runtime solver, generator policy, UI, save, progress, player-model or service-worker asset change. Shell v28 remains.
- Controlled 330-puzzle sweep: 4 candidates used actual nested proofs. The legacy rule overstated these candidates by 35.75 aggregate score points; maximum one-candidate overstatement was 16.25.
- Production-profile comparison: 150/150 candidates generated, 30/30 five-candidate batches completed, zero candidate failures and zero selected-candidate changes under corrected scoring.
- 20-seed 15×15 candidate-pool comparison: advanced-technique selections 7/20 (35%) at pool size 3 versus 14/20 (70%) at pool size 5; mean generation time 463.43 ms versus 697.63 ms.
- Decision: retain the current candidate-count policy and corrected trace scoring; do not add a new technique bonus or ranking tie-breaker. Browser Worker and Android profiling remain outstanding.

## v1.21.0 release summary

- Corrected line-pattern proof-depth attribution so each rejected candidate reports the deepest proof layer actually used. Configured depth is no longer mistaken for actual depth.
- Added per-rejected-branch `proofDepth` and `nestedProofPatternsRejected`, per-event `nestedProofCount`, and per-event nested probe counts. Difficulty analysis now counts actual nested proof branches.
- Changed advanced-technique trace work counters to event-local deltas for three-, four-, five-line, paired-line and grouped-band reasoning. Four-/five-line axis checks and removal counters are event-local too.
- Regenerated the 440-sample engine-relative difficulty reference (40 deterministic puzzles at each size 5×5–15×15) using the corrected analyser; 440/440 samples passed. This remains engine-relative, not human-calibrated.
- Added a deterministic 160-case trace audit across 8×8–15×15. It recorded 7,461 trace steps and 19,572 deductions, with zero false contradictions, incorrect commitments, duplicate cell attributions, forced-cell trace mismatches, pattern-removal attribution mismatches or per-event work overcounts.
- No new reasoning technique, player-facing feature, save migration, progress-key change or player-model schema change. Progress key v6 and schema 12 remain unchanged. Service-worker shell advances v27→v28.

## v1.20.0 release summary

- Added a deterministic 100-case hybrid adversarial stress benchmark across 11×11–15×15, covering checkerboard, vertical-stripe, diagonal, quadrant and seeded-random structures at 0%, 8%, 20% and 40% reveal rates.
- All 100 cases completed with zero false contradictions, zero incorrect commitments and zero paired/three/four/five/grouped proof-budget overruns. 66 solved and 34 safely stalled.
- Maximum observed hybrid re-propagation rounds: 1. Maximum line candidate count: 495. Total grouped-band checks: 109,719; maximum single-case grouped work: 42,396/50,000.
- Added a 25-case deterministic adversarial regression test and `npm run bench:hybrid-stress`. The current Node/Linux run measured mean 4.398 ms, median 0.145 ms, P90 9.055 ms and maximum 52.359 ms; cold-start/JIT effects make these measurements highly skewed.
- Repeated timing probes show large first-run warm-up effects. Node/Linux results are synthetic and do not replace browser Worker, Android, low-end-device or human-play testing.
- No solver algorithm, reasoning technique, player-facing feature, save migration, progress key, player-model schema or service-worker cache changed. Progress key v6, schema 12 and shell v27 are retained.

## v1.19.0 release summary

- Added bounded grouped-band consistency over pairs of complete contiguous row or column groups. Groups are joined across their boundaries and tested against every perpendicular clue domain; they are not independent mini-puzzles.
- The layout uses 5+3+3 at 11×11, 5+4+3 at 12×12, 5+5+3 at 13×13, 5+5+4 at 14×14 and 5+5+5 at 15×15.
- A band pair is only scanned when its full worst-case Cartesian product × perpendicular-line count fits the remaining 0–50,000 checks. Over-budget pairs are skipped without pruning. Pairwise support is a necessary-consistency filter, not a complete global CSP proof.
- Targeted 11×11 and 15×15 partial-board fixtures show additional sound deductions relative to the existing enabled reasoning stages. The matched 220-case known-solution sample found grouped pruning in 2/220 cases, with zero false contradictions and zero incorrect commitments.
- Added grouped-band readiness as technique level 8. It is enabled only in the background Worker after global mastery ≥0.995 and repeated five-line readiness; subsequent budget depends on the grouped-band posterior. Foreground and standalone budgets remain zero.
- Player-model schema 12 and progress key v6 remain unchanged. The new posterior is added by save normalisation without discarding existing evidence.
- Service-worker shell advances from v26 to v27 to cache `line-group-scheduler.js`.

## Historical release record

## v1.18.0 release summary

- Replaced per-technique candidate-domain reconstruction with one solver-invocation-scoped, monotonically shrinking set of row and column line domains shared by three-line, four-line, five-line and paired-line consistency.
- Candidate eliminations are retained across reasoning stages. New board deductions filter the shared domains but never reintroduce a previously eliminated candidate. Row/column consensus is committed only when every remaining pattern in the corresponding line agrees; an empty domain or conflicting row/column consensus remains a contradiction.
- When an advanced technique removes patterns without immediately forcing a board cell, the solver reruns its ordered reasoning ladder against the retained domains. This lets separate bounded techniques cooperate to a propagation fixed point without adding a six-line technique.
- Both independently unique 8×8 five-line fixtures now solve from a blank board using the combined three-/four-line stages with `maxFiveLineChecks: 0`. Their frozen v1.17 post-four-line-stall states remain as isolated five-line regressions, preserving direct proof coverage for both row-primary and column-primary axes.
- Added `hybridDomainPrunings`, `hybridBoardFilterRemovals` and `hybridPropagationRounds` result diagnostics, plus a deterministic 220-case known-solution partial-board benchmark across 5×5–15×15.
- Hybrid benchmark: 220 cases; 159 solved, 61 safely stalled; zero false contradictions and zero incorrect commitments; 617 shared-domain pattern prunings, 769 board-filter removals and nine re-propagation rounds. Node solver time 332.96 ms total, 22.91 ms maximum case.
- Synthetic Worker-preload shared-core stress: 12×12 ran 8/8 batches and evaluated 40 candidates; one candidate used 49,858 five-line checks but removed no patterns; median 323.59 ms, max 402.94 ms. 15×15 ran 8/8 batches and evaluated 40 candidates with no five-line activation; median 590.45 ms, P90/max 2,016.59 ms. These are Node measurements, not browser Worker or Android tests.
- No new technique, model migration, progress-key migration or player-facing feature. Player-model schema 12 and progress key v6 remain unchanged. Service-worker shell advances v25→v26.

## v1.18.0 verification snapshot

- Automated tests: 179/179 passed after the final v1.18 release-integrity assertion was added.
- JavaScript and `.mjs` syntax checks: passed.
- Hybrid-domain benchmark: 220/220 known-solution cases; zero false contradictions and zero incorrect commitments.
- Targeted shared-hybrid fixtures: both independently unique 8×8 fixtures solve from blank using three-/four-line reasoning with zero five-line checks.
- Isolated five-line regression: row-primary and column-primary post-v1.17 stall states still force their two independently oracle-verified cells within their bounded proof budgets.
- Independent exact uniqueness corpus: 126/126 completed with no node-cap exhaustion.
- Existing proof-soundness corpus: 300/300 passed with zero false contradictions and zero incorrect commitments.
- Three-line and four-line soundness corpora: 220/220 each.
- Synthetic Worker-preload shared-core stress: 12×12 and 15×15 each completed 8/8 batches and evaluated 40 candidates with zero failures. Node measurements do not establish browser Worker isolation, Android performance or low-end device suitability.
- Full `bench:all` aggregate was not used as a release claim. Release-critical components were run individually because the aggregate chain can exceed the command environment limit.
- Final frozen ZIP: `zip -T` passed; final fresh extraction verified the internal manifest **418/418**, passed 179/179 tests and syntax checks, and reran the hybrid, five-line and independent-oracle benchmarks successfully.

## Verification boundaries

The shared-domain implementation is supported by targeted fixtures and finite randomized known-solution samples; these do not constitute a formal proof for every puzzle or execution path. The two 8×8 fixture results demonstrate one concrete cooperation improvement, not a broad distribution of human difficulty. Engine scores and technique traces are not human difficulty. Node benchmarks do not replace physical Android, low-end-device, browser Worker or offline lifecycle testing. No real-player calibration study was performed.

## v1.17.0 release summary

- Added a complementary row-primary five-line fixture derived by transposing the v1.16 independently unique column-primary fixture. The independent row-mask oracle re-derived clues and confirmed exactly one solution (2,449 DFS nodes).
- The four-line baseline stalls on the row fixture after 49,708 checks. Row-only five-line consistency uses 11,303 checks, removes four candidate patterns, forces two cells and completes two propagation cycles. Independent opposite-value searches return zero completions (161 DFS nodes each). A 25,000-check row-only run solves the full 8×8 fixture in 21,934 checks. Column-only reasoning does not claim the row-primary proof.
- Added candidate-by-candidate Worker-preload diagnostics: seed, checks, pattern removals, engine score, engine-relative percentile and whether the candidate was selected. Batch five-line checks, active-candidate count and max per-candidate checks are also returned. This observability does not change candidate ranking or the user interface.
- Added a reproducible synthetic fully-ready Worker-preload shared-core stress benchmark. Eight 12×12 batches evaluated 40 candidates with zero failures; one candidate consumed 49,912/50,000 five-line checks and removed two patterns. Median batch latency 314.02 ms, P90/max 378.01 ms, maximum transient heap increase 13,649.13 KiB, post-GC retained heap delta 168.97 KiB and RSS delta 31,016 KiB.
- Eight 15×15 batches evaluated 40 candidates with zero failures and no five-line activation; median 568.70 ms, maximum 1,798.20 ms, maximum transient heap increase 22,067.52 KiB, post-GC retained heap delta 342.34 KiB and RSS delta 24,820 KiB. These Node measurements invoke the shared Worker-preload core; they are not browser Worker or Android measurements.
- The 12×12 active-work candidate was independently checked as unique (one solution, 946,352 DFS nodes). Five-line work removed two patterns but was not necessary for the production solver to solve that candidate; the 8×8 fixture remains the targeted demonstration of additional forced cells beyond four-line reasoning.
- No reasoning technique or player-model migration was added. Schema 12 and progress key v6 are unchanged. Service-worker shell advances v24→v25.

## v1.17.0 verification snapshot

- Automated tests: 174/174 passed after final documentation and release-integrity updates.
- JavaScript syntax checks: passed.
- Five-line benchmark: 220/220 known-solution partial-board cases, zero false contradictions and zero wrong deductions; activation by size: 8 cases across all sizes, with no claim of representative activation frequency.
- Independent exact uniqueness corpus: 126/126 completed across 5×5–15×15; zero cap-exhausted cases.
- Existing randomized proof-soundness corpus: 300/300; zero false contradictions and zero wrong commitments.
- Complementary row-primary fixture: exact uniqueness, four-line stall, two forced cells, four pattern removals and completed opposite-value searches; column-primary fixture retained.
- Worker-core profile: 12×12 8/8 batches and 40 candidates with one active candidate; 15×15 8/8 batches and 40 candidates with no five-line activation; zero candidate failures in both.
- Full `bench:all` aggregate was not used as a release claim because it exceeded the command time limit in the prior run at the stress stage. Key benchmark components were run individually and their exact transcripts are included.
- Final ZIP freshly extracted: internal manifest 386/386, automated tests 174/174 and all syntax checks passed. Five-line, oracle, proof-soundness, four-line, active-candidate, expert-pool and 12×12/15×15 Worker-core stress components also passed individually; details and exact fresh-copy measurements are in `benchmarks/FRESH-ARCHIVE-RETEST-V1.17.0.md`.

## Verification boundaries

These fixtures and randomized cases are finite engineering evidence, not a formal proof for every puzzle. A synthetic mastery/readiness profile is not a human player. Engine scores and technique traces are not human difficulty. The Node shared-core benchmark does not measure browser Worker isolation, Android thermal behavior or low-end device memory. Real-player calibration and physical Android/browser QA remain outstanding.

## v1.16.0 release summary

- Added bounded `five-line-consistency` over complete tuples of five row or column candidate patterns. Each perpendicular clue domain must have at least one legal pattern supporting all five crossing states (32 possible states).
- A quintuple is considered only when all five domains have at most seven patterns and its entire Cartesian-product × perpendicular-line count fits the remaining 0–50,000 check budget. Incomplete groups are never pruned; unfit groups are skipped and budget exhaustion is not treated as contradiction.
- Added a deterministic, independently unique 8×8 partial-board fixture. The three-/four-line baseline stalls after 49,823 four-line checks. The targeted column quintuple spans columns 1, 2, 3, 4 and 7 with domain sizes 2, 4, 7, 4 and 3; the complete group requires 5,376 checks. The production pass forces two cells within a 6,000-check budget. An independent exact row-mask oracle finds exactly one solution after 2,449 DFS nodes and independently returns zero completions for each opposite cell assumption.
- Added tests for clue derivation, independent uniqueness, the four-line stall, column-only five-line deductions, row-only isolation, propagation, budget boundaries and 110 randomized known-solution partial boards.
- Added `bench:five-line`: 220 known-solution partial-board cases across 5×5–15×15 and budgets 1, 1,000, 6,000, 25,000 and 50,000. Result: zero false contradictions, zero wrong deductions, 23,663 committed known-solution cells and five-line pruning active in 8/220 cases. This is sampled assurance, not a formal proof.
- Added five-line-specific Bayesian readiness in player-model schema 12. First exposure requires mastery ≥0.97 plus at least two four-line observations at readiness ≥0.88; the first two five-line exposures use a 6,000-check window. Sustained work requires five-line readiness ≥0.90; a 1,500-check re-probe requires mastery ≥0.995. The budget is capped at 50,000.
- Kept five-line reasoning in the evidence-gated background Worker. The synchronous foreground fallback explicitly sets `maxFiveLineChecks: 0`; standalone difficulty analysis also defaults to zero. No new player-facing control was added.
- Preserved progress key v6 and prior Bayesian evidence. Bumped the service-worker shell v23→v24.
- Added a bounded deterministic fixture search; its final run examined 42,724 partial boards, rejected 215 ambiguous cases and confirmed one unique fixture. Added the fixture, regression suite, benchmark, release-integrity coverage and documentation updates.

## v1.16.0 verification snapshot

- Automated regression tests: 168/168 passed after final integration updates.
- JavaScript syntax checks: passed, including `.mjs` research scripts.
- Five-line benchmark: 220/220 randomized known-solution checks; zero false contradictions and zero wrong deductions.
- Independent exact uniqueness corpus: 126/126 completed across 5×5–15×15 with no incomplete oracle case.
- Existing proof-soundness corpus: 300/300 passed with zero false contradictions and zero wrong commitments.
- Three-line soundness: 220/220; four-line soundness: 220/220.
- Expert candidate-pool smoke: 4/4 selected puzzles in each arm; 3-candidate arm 1/4 advanced-trace puzzles, 5-candidate arm 3/4. This is engine-trace evidence, not human difficulty.
- 15×15 stress: 8/8 runs, 24 candidate validations, zero failures; median 252.85 ms, P90/maximum 868.96 ms; maximum observed pre-GC heap increase 9,641.7 KiB, post-GC retained heap delta 189.3 KiB and RSS delta 23,364 KiB on Node v22.16.0 Linux/x64. The synthetic stress profile had mastery 0.95, below the new five-line gate, so it is not a five-line-active stress measurement.
- The aggregate `bench:all` ran through expert-pool smoke and then exceeded the 300-second command limit after entering stress; stress passed separately at 8/8 and all other benchmark components completed. The final ZIP must still pass a clean extraction retest before release.

## Verification boundaries

The unique 8×8 fixture demonstrates one additional five-line deduction beyond the four-line baseline; it does not show that most generated puzzles use five-line reasoning. Five-line pruning activated in eight of 220 randomized cases. Sampled known-solution checks are not a formal proof over every clue set, every proof path or every browser runtime. Engine-relative difficulty remains uncalibrated against real human play. The Node/Linux stress figures do not establish Android, browser Worker or low-end device suitability. Real-player testing and physical-device profiling remain outstanding.

## v1.15.0 historical release summary

- Added axis-specific four-line diagnostics: total, row-primary and column-primary crossing checks and pattern removals are reported separately.
- Added a test-only `fourLineAxisFilter` (`both`, `rows`, `columns`) so the row-primary and column-primary propagation paths can be exercised independently. Production behavior remains `both` by default.
- Confirmed the existing 11×11 proof fixture's two forced cells are produced by the column-primary pass alone. The isolated column pass removes five patterns, forces both cells and reaches two propagation cycles; the isolated row pass removes no patterns.
- Added regression coverage for column-primary proof, multi-cycle propagation, axis-counter reconciliation and budget caps across seven budgets from 1 to 50,000.
- The 11×11 both-axis fixture records three propagation cycles, six removed patterns, two forced cells and 49,996 checks; the column-only path records two cycles, five removals, two forced cells and 49,994 checks.
- Added a seven-point budget sweep. At budgets 1, 100, 1,000 and 12,000, no four-line pattern is pruned; at 25,000, 49,984 and 50,000, the same two target cells are forced using only fully checked tuples. Every run stays within its cap.
- Kept the solver algorithm, Bayesian thresholds, player-model schema and progress storage key unchanged. Four-line reasoning remains Worker-only; the synchronous foreground budget remains zero.
- Bumped the service-worker shell to v23 for reliable cache refresh.

## Verification boundaries

The added axis regression verifies the column path on a concrete 11×11 partial state and independently rejects the opposite values with a separate exact row-mask oracle. The budget sweep and existing randomized soundness tests provide bounded sample evidence, not a formal proof over every clue set or execution path. Human difficulty remains uncalibrated. Physical Android/browser Worker profiling and real-player playtesting remain outstanding.

## v1.14.0 historical release summary

- Added opt-in `four-line-consistency`, which evaluates complete tuples of four row or column candidate patterns against every perpendicular clue domain.
- Four-line tuple groups are only started when their full worst-case crossing-check count fits the remaining 0–50,000 budget. An incomplete quadruple is never pruned.
- Added an 11×11 hand-reviewed partial-state fixture where the three-line solver stalls and four-line consistency forces two additional cells. An independent row-mask DFS separately rejects both opposite cell values under the same initial marks.
- Added a generated, independently unique 15×15 puzzle that stalls with four-line reasoning disabled but is solved with the new technique: eight patterns removed, three cells forced, and the independent column-first oracle completed at 492,954 nodes.
- Added 220 deterministic known-solution partial-board soundness cases across 5×5–15×15 and four proof budgets. The run recorded zero false contradictions and zero incorrect commitments; the technique activated in 11 random cases. A separate 60-seed 15×15 generation sweep produced 60/60 valid puzzles and activated four-line reasoning in one case (maximum observed generation time 1,086.80 ms in the final rerun; earlier run: 945.61 ms).
- Added a four-line-specific Bayesian readiness posterior in player-model schema 11. Existing global/technique evidence, outcomes and feedback are preserved; the new technique starts with zero observations. The 50,000-check first-exposure window opens at mastery ≥0.90 and remains available until two completed-puzzle observations; later sustained work requires readiness ≥0.86, with a 5,000-check low-readiness re-probe only at mastery ≥0.96.
- Enabled four-line proof work only in the background Worker for very experienced profiles with its own readiness evidence. The synchronous foreground fallback explicitly sets the budget to zero.
- Bumped the service-worker shell to v22; progress storage key v6 is unchanged.

## Verification boundaries

The randomized 220-case sample is bounded soundness evidence, not a formal proof. The targeted fixture demonstrates two additional logically forced cells in one partial-board state; it does not establish that all generated puzzles need four-line reasoning. The technique is introduced only for advanced profiles, and engine trace difficulty remains uncalibrated against human players. Physical Android/browser Worker latency and memory testing remain outstanding.

## Retained historical verification

The v1.10.0 milestone verified 126 deterministic generated puzzles across 5×5–15×15 using the independent row-mask oracle, with a 5,000,000-node cap at 11×11–15×15. The exact 126-case corpus and its per-size node caps remain in the archive as historical evidence.

The v1.13.0 three-line benchmark and v1.10.0 independent uniqueness corpus remain preserved as historical release evidence. They are not presented as rerun unless their corresponding commands are included in the v1.14.0 release report.
