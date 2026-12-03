# NonoDream architecture · v1.24.2 · Minimal Action Dock

## Product behaviour

NonoDream is one adaptive, offline-first Nonogram journey. A new journey starts immediately on a neutral 7×7 board. There is no onboarding, self-classification or starting-size choice; observed play drives adaptation from the first completed puzzle. Supported square grids run through 15×15. It does not offer manual Easy / Normal / Hard selection. Bayesian mastery, technique readiness, recent outcomes, foreground pace, explicit challenge ratings and a preferred-grid signal guide adaptive progression. Strong accurate fast players can skip several grid sizes; careful accurate players advance steadily.

The player sees only the conventional Nonogram interface: a grid plus row and column number clues. The action dock contains Fill and Cross only; there are no undo/redo controls, keyboard shortcuts or board move-history stacks. The project does not need photo imports, artwork, object recognition or semantic picture analysis. The final filled-cell grid is the puzzle solution, as in a standard Nonogram.

## Generation and validation

`puzzle-engine.js` creates a seeded binary solution, derives row/column clues, applies cheap shape/density checks, runs the enabled deterministic human-logic solver and then requires exactly one solution. Seeds and accepted attempt indices preserve deterministic restoration. The generator supports 5×5 through 15×15.

The line-mask LRU cache reuses legal line arrangements. Solver trace output from candidate validation is reused by the difficulty analyser rather than solving accepted candidates a second time. Candidate generation stays bounded and deterministic.

## Human reasoning engine

The current bounded catalogue contains:

1. Single-line pattern: one legal arrangement remains.
2. Line overlap: all remaining arrangements agree on one or more cells.
3. Single-cell contradiction proof: a cell assumption is rejected only when ordinary line propagation proves it impossible.
4. Two-cell forcing proof: all four assignments are checked; only values shared by every non-contradictory case are committed.
5. Line-pattern contradiction proof: complete legal arrangements are tested and only propagation-proven contradictions are removed.
6. Bounded nested line-pattern proof: for experienced profiles, a tested line arrangement may be checked using one additional line-pattern proof layer. The maximum depth is two; every branch must end in a proven contradiction before its assumption is rejected.
7. Three-line consistency: test complete tuples of three row or column candidates. A tuple survives only when each perpendicular line domain has at least one candidate supporting all three crossing cell states. Prune the participating line domains only after the complete Cartesian product has been checked; if the configured budget cannot complete the triple, leave that triple unchanged.
8. Four-line consistency: test complete tuples of four row or column candidates. A tuple survives only when each perpendicular line domain has at least one candidate supporting all four crossing cell states. Prune participating line domains only after the complete Cartesian product is checked; if the configured budget cannot complete the quadruple, leave it unchanged.
9. Five-line consistency: test complete tuples of five row or column candidates. A tuple survives only when every perpendicular line domain has at least one legal pattern supporting all five crossing cell states (32 possible states). Remove participating line patterns only after every tuple and crossing has been checked; an incomplete quintuple is never used for pruning.
10. Grouped-band consistency: join two complete line bands and test each combined assignment against every perpendicular clue domain. A pair is pruned only after its entire Cartesian product × perpendicular-line count is checked.
11. Paired-line consistency: compare complete candidate domains for two rows or two columns. A pair remains viable only when every crossing line has at least one legal pattern supporting both crossing values. Remove a line pattern only after all partner candidates are examined; derive cells only from the remaining complete domains.

These are bounded constraint-propagation and proof techniques implemented by this engine. The line-pattern proof family is an engine reasoning method, not a claim that all human solvers use this exact procedure. They are not a claim to cover every standard human Nonogram strategy. Guesses are never accepted as deductions. Three-line consistency is bounded by `maxThreeLineChecks` (0–50,000), skips primary line domains above eight candidates, and checks only triples whose complete Cartesian product fits the remaining budget. The solver precomputes the eight supported crossing states for each perpendicular line. A budget-incomplete triple is not pruned. The first adaptive exposure is 1,500 checks after mastery reaches 0.86; later budgets depend on the three-line technique posterior and global mastery. Four-line consistency is bounded by `maxFourLineChecks` (0–50,000), skips primary line domains above seven candidates, and starts only quadruples whose full worst-case crossing work fits the remaining budget. It precomputes the sixteen supported crossing states for each perpendicular line. A budget-incomplete quadruple is never pruned. The first 50,000-check sampling window opens at mastery ≥0.90 and remains open until two completed-puzzle observations exist, preventing a single low-readiness sample from permanently closing the gate. After two observations, sustained work requires readiness ≥0.86; a low-readiness profile can receive a 5,000-check re-probe only at mastery ≥0.96. It is Worker-only; the synchronous fallback sets its budget to zero. The paired-line pass is bounded by `maxPairedLineChecks` (0–50,000), skips line domains above 64 candidates, and stops after a bounded number of propagation cycles. When budget is exhausted mid-scan, untested candidates are retained. The adaptive first-exposure budget is 160 checks after high global mastery; later budgets depend on paired-line readiness and overall mastery. Difficulty scores remain provisional until compared with real player sessions.

The paired-line technique is recorded in the validated reasoning trace and has its own Beta posterior, introduced with player-model schema 7 and retained by current schema 12. The three-line technique adds its own readiness posterior in schema 10; four-line consistency adds its own readiness posterior in schema 11; five-line consistency adds its own readiness posterior in schema 12; grouped-band consistency adds a neutral schema-normalised posterior while retaining schema number 12. Older saves receive the new neutral prior without losing existing evidence. Older global and technique evidence is migrated forward; new technique evidence begins with zero observations.


## Grouped-band consistency · v1.19.0

The `line-group-scheduler.js` layout partitions each axis into contiguous bands no larger than five lines. The production layouts include 11→5+3+3, 12→5+4+3, 13→5+5+3, 14→5+5+4 and 15→5+5+5. For every pair of bands on one axis, the solver combines all candidate patterns from the selected lines into complete tuples. Each perpendicular clue domain is reduced to the set of crossing-state signatures its patterns can support. A tuple is retained only when every perpendicular clue has at least one pattern supporting the tuple's complete state across the selected lines.

This is a necessary-consistency relation. It is stronger than checking individual lines separately, but pairwise group support is not a complete simultaneous solution of every band pair and every remaining line. It may retain combinations that later constraints reject. It never rejects a real solution: any completed grid must provide a legal perpendicular pattern supporting every selected crossing state. Rows and columns are processed in alternating fixed-point cycles over the solver's shared monotonic domains.

The complete worst-case work estimate is the product of all selected line-domain sizes multiplied by the number of perpendicular clues. The whole pair must fit the remaining `maxGroupedLineChecks` budget (0–50,000) before enumeration begins; otherwise it is skipped without pruning. An empty supported set after a complete scan is a proven contradiction. Budget exhaustion is distinct from contradiction. The technique is level 8 and Worker-only. Its budget requires mastery ≥0.995 plus two five-line observations at readiness ≥0.92. The first grouped exposure uses 5,000 checks; after two grouped observations, sustained work requires grouped readiness ≥0.90. A low-readiness 1,000-check re-probe is reserved for mastery ≥0.999. Foreground fallback and standalone difficulty analysis explicitly set the budget to zero.

Targeted 11×11 and 15×15 partial-board fixtures demonstrate additional deductions while preserving every known-solution cell. In the paired 220-case known-solution sample, grouped pruning activated in 2/220 cases, with zero false contradictions and zero incorrect commitments. Its rarity in this random sample is why the technique remains tightly gated. The sample is finite assurance, not a formal proof, exact uniqueness corpus or human-difficulty calibration. Node/Linux timing does not establish browser Worker or Android performance.

## Shared hybrid-domain propagation · v1.18.0

The three-line, four-line, five-line and paired-line consistency passes share a single row/column candidate-domain state for the lifetime of one `solveLogically` invocation. The shared state is initialized from clue-compatible patterns and the current board. It is solver-local: recursive contradiction, forcing-pair, line-pattern and nested hypothetical probes create their own solver invocation and cannot leak candidate eliminations back into the parent call.

Each advanced pass may only remove patterns that fail its complete, budget-valid support proof. Those removals are retained for later passes. After a technique commits board cells, the shared domains are filtered to those cells; filtering can only remove patterns and never restore one. At the end of the reasoning ladder, row and column domains are checked for empty sets and for consensus. A cell is committed only if every remaining row pattern agrees and every remaining column pattern agrees. Conflicting axis consensus or an empty line domain is reported as contradiction; a budget-incomplete tuple is never used to prune.

If domains shrink but no cell is immediately forced, the ordered reasoning ladder restarts against the reduced shared domains. Since domains only shrink and line-pattern sets are finite, these re-propagation rounds progress monotonically. The result exposes `hybridDomainPrunings`, `hybridBoardFilterRemovals` and `hybridPropagationRounds` for reproducible diagnostics. These counters report engine work; they are not a human-skill or difficulty label.

In two independently unique 8×8 fixtures previously used to demonstrate five-line deductions, the v1.17 three-/four-line path stalled. With shared domains, the combined three-/four-line stages solve both from a blank board while the five-line budget is zero. The saved v1.17 post-four-line-stall boards remain in the fixture set so each five-line axis can still be tested in isolation. This is a targeted regression result, not evidence that five-line reasoning is generally unnecessary or that human difficulty has been calibrated.

A 220-case known-solution partial-board benchmark across 5×5–15×15 recorded zero false contradictions and zero incorrect commitments. It is finite sampled evidence, not formal proof over every clue set or runtime. The synthetic Worker-preload measurements remain Node shared-core measurements, not actual browser Worker isolation or Android profiling. No save/model schema migration is required: schema 12 and progress key v6 remain unchanged. The offline shell cache advances v25→v26 in v1.18, v26→v27 in v1.19 and v27→v28 in v1.21 for the updated solver/analyser modules.

## Five-line consistency · v1.16.0

The `five-line-consistency` pass evaluates five candidate rows or columns together. For each complete quintuple, the solver precomputes a 32-state support mask for every perpendicular clue domain. A quintuple is supported only if every perpendicular clue has at least one legal candidate pattern matching all five crossing states. The solver keeps a union of participating candidate masks across fully supported tuples, then removes only patterns that occur in no supported tuple. Cells are forced only when every remaining candidate in a row or column agrees.

A primary domain above seven candidate patterns is skipped. The complete work estimate is `product(domain sizes) × perpendicular line count`; the solver starts the quintuple only if that entire work fits the remaining `maxFiveLineChecks` budget (0–50,000). At 15×15, five domains containing seven patterns each would require 7⁵ × 15 = 252,105 crossing checks, so that group cannot fit the cap and is skipped. Five domains of five patterns each require 5⁵ × 15 = 46,875 and can fit a fresh 50,000-check budget. The 8×8 regression quintuple has domain sizes 2, 4, 7, 4 and 3, requiring 672 × 8 = 5,376 checks. An incomplete group never prunes candidates; a skipped group can make the solver report proof-budget exhaustion, which is distinct from contradiction.

Under the pre-v1.18 per-technique domain architecture, the deterministic 8×8 fixture stalled with three-/four-line reasoning and then received two additional forced cells from the column-primary five-line pass. In v1.18 the retained v1.17 stall state is used to isolate and continue testing that five-line proof after shared hybrid propagation made the blank-board fixture solvable by the combined three-/four-line path. The independent row-mask oracle confirms one exact solution after 2,449 DFS nodes and rejects either opposite forced-cell assumption with a completed zero-solution search. The production pass used 5,647 checks within the 6,000-check introductory budget (the selected quintuple's complete work estimate is 5,376; the solver may inspect additional fully completed groups during propagation).

The technique has its own Bayesian readiness posterior in player-model schema 12. It is unlocked only in the background Worker after global mastery ≥0.97 and at least two four-line observations with readiness ≥0.88. The first two five-line observations use a 6,000-check window. Subsequent sustained work requires five-line readiness ≥0.90; a 1,500-check re-probe is allowed only at mastery ≥0.995. The hard ceiling is 50,000 checks per candidate. The synchronous foreground fallback sets `maxFiveLineChecks: 0`, and standalone difficulty analysis defaults to zero so that a non-Worker call cannot accidentally invoke the technique. Existing player evidence is preserved when schema 11 models migrate to 12; the new posterior begins with zero observations. Progress key v6 is unchanged. The offline shell cache is v24.

The 220-case randomized known-solution benchmark (5×5–15×15, budgets 1, 1,000, 6,000, 25,000 and 50,000) recorded zero false contradictions and zero wrong deductions; five-line pruning activated in eight cases. This is bounded sampled soundness evidence, not a formal proof, and not human-difficulty calibration.

## Four-line consistency · v1.14.0

The new `four-line-consistency` pass evaluates four candidate rows or columns together. For each selected quadruple, the solver precomputes a 16-state support mask for every perpendicular clue domain. It then checks the full Cartesian product of the four primary line domains and retains only patterns that occur in at least one tuple supported by every perpendicular clue. A row/column cell is committed only when all patterns remaining in that line domain agree. This is a sound necessary-consistency relation: every complete grid solution must provide a supported tuple for every selected quadruple.

The pass skips any primary domain above seven patterns. It starts a quadruple only if `domainA × domainB × domainC × domainD × perpendicularLineCount` fits the remaining `maxFourLineChecks` budget (0–50,000). If the remaining budget cannot cover the entire quadruple, it is not started and the solver reports proof-budget exhaustion if it later stalls. This all-or-nothing rule prevents partial scans from pruning candidates. The first 50,000-check sampling window opens at global mastery ≥0.90 and remains open until two completed-puzzle observations exist. After two observations, sustained work requires four-line readiness ≥0.86; a low-readiness profile can receive a 5,000-check re-probe only at mastery ≥0.96. It runs only in background Worker generation; `app.js` explicitly sets `maxFourLineChecks: 0` for synchronous foreground fallback.

A hand-reviewed 11×11 partial-state fixture stalls with three-line reasoning. Four-line consistency removes six patterns and forces two cells. An independent row-mask DFS rejects both opposite values under the same initial marks with completed searches. A generated 15×15 puzzle also stalls with four-line reasoning disabled but solves with it enabled, removing eight patterns and forcing three cells; an independent column-first exact oracle completed the uniqueness check at 492,954 nodes. The 220-case randomized known-solution benchmark recorded zero false contradictions and zero incorrect commitments; the technique activated in 11 random cases. A separate 60-seed 15×15 generation sweep produced 60/60 valid puzzles and activated four-line reasoning in one case (maximum observed generation time 1,086.80 ms in the final rerun; an earlier run measured 945.61 ms). This is bounded sampled evidence, not a proof for all inputs and not a human-difficulty study.

## Four-line axis diagnostics · v1.15.0

The production four-line pass continues to examine both row-primary and column-primary quadruples. `solveLogically` reports `fourLineRowChecks`, `fourLineColumnChecks`, `fourLineRowPatternRemovals` and `fourLineColumnPatternRemovals` in addition to the existing total counters. At v1.15, four-line trace entries exposed cumulative axis-specific check and removal counts. v1.21 corrects these fields to per-event deltas, so repeated trace events no longer repeat prior work.

A diagnostic-only `fourLineAxisFilter` accepts `both`, `rows` or `columns`; its default is `both`. The `rows` and `columns` filters exist to isolate each primary-domain implementation path in tests and benchmarks. The runtime app and Worker do not set this filter, so their behavior remains the existing two-axis propagation. The option is not a player setting and does not alter saved data.

The 11×11 partial-state regression now runs column-primary propagation alone. That pass removes five patterns, forces the two cells independently supported by exact-oracle checks, and requires two propagation cycles. The row-primary pass alone removes no patterns. The normal both-axis pass removes six patterns and requires three cycles. A seven-point proof-budget sweep checks caps from 1 to 50,000; all check counts remain within the configured cap and the tuple-level all-or-nothing rule remains unchanged.

These diagnostics improve implementation coverage and explain which axis performs work. They do not add a reasoning technique, establish formal solver soundness for all inputs, or calibrate difficulty against people.

## Three-line consistency · v1.13.0

The solver's new `three-line-consistency` technique is a bounded three-variable consistency pass over line-pattern domains. For each triple of rows (then each triple of columns), it enumerates the Cartesian product of their currently compatible line masks. For every perpendicular clue line, it precomputes an eight-state support mask representing the three crossing bits that at least one perpendicular candidate can realise. A candidate tuple is viable only if all crossing lines support its three-bit state. After the complete tuple product for a line triple has been examined, each of the three primary domains is restricted to patterns appearing in at least one viable tuple. Cells are committed only when all remaining patterns in a row or column domain agree.

The pass skips any primary domain above eight candidates. It starts a triple only if `candidateCountA × candidateCountB × candidateCountC × perpendicularLineCount` fits the remaining `maxThreeLineChecks` budget (0–50,000). If the remaining budget cannot cover the whole triple, the triple is not started and the solver reports budget exhaustion if it later stalls. This all-or-nothing rule avoids pruning from an incomplete tuple scan. The new technique is exposed to background Worker generation only after high mastery or its own readiness evidence; `app.js` explicitly sets `maxThreeLineChecks: 0` for synchronous foreground fallback.

A hand-reviewed unique 5×5 partial-board fixture is stalled by ordinary line logic and solved by this technique; its trace records 15 removed patterns and 13 forced cells. A deterministic benchmark checks 220 known-solution partial boards across 5×5–15×15 with budgets from 1 to 50,000. The measured run had zero false contradictions and zero incorrect commitments; three-line pruning activated in three cases. This is sampled soundness evidence, not a proof for all inputs and not a human-difficulty study.

## Candidate selection

Each candidate must first pass all generation gates: clue/shape prefilters, enabled human-logic solve and exact uniqueness. The surviving candidates are ranked by three ordered signals:

1. **Logical reasoning score:** the primary selection signal, derived from the validated solver trace.
2. **Solution-pattern novelty:** exact rotational/reflection repeats and very-close binary-grid arrangements are filtered; novelty is reported separately.
3. **Clue-rhythm novelty:** a compact, normalised summary of row/column clue structures, used only as a tertiary tie-breaker.

The novelty signals cannot override a worse/better logical score. They cannot make a puzzle count as harder, and clue-rhythm novelty never rejects a valid puzzle.

### Retained v1.12.0: evidence-triggered candidate-pool width

`getAdaptiveCandidateCount(mastery, skillProfile)` selects the batch width used by background preload plans. It returns five candidates when global mastery is at least 0.74; otherwise it requires either at least two observations with readiness ≥0.78 in line-pattern contradiction or paired-line consistency, or at least two advanced techniques each with at least three observations and readiness ≥0.82. Other profiles retain the three-candidate pool. Candidate count is included in deterministic preload identity, and the Worker receives that same value.

The synchronous `newBoardFor()` fallback deliberately remains at three candidates and explicitly sets `maxThreeLineChecks: 0`, keeping the new higher-order proof out of main-thread generation. The larger batch therefore uses background Worker time and does not increase the fallback's main-thread candidate loop if the Worker is unavailable or errors. Five candidates do increase background generation work and latency; that trade-off is measured by `benchmarks/expert-candidate-pool-benchmark.js`.

In the completed eight-seed synthetic expert 15×15 comparison, advanced solver-trace presence was 4/8 with three candidates and 7/8 with five. Mean engine-relative score rose from 59.692 to 79.979, while mean generation time rose from 579.84 ms to 882.88 ms. These numbers describe the current engine trace and generation costs. They are not human difficulty ratings, evidence of correct real-world skill recognition, or proof that players will enjoy the change. Revisit the thresholds when device and real-player evidence becomes available.

## Solution-pattern diversity

`puzzle-diversity.js` works only with square boolean solution grids. It canonicalises eight rotations/reflections into one signature. A bounded recent history rejects exact repeats at all sizes and conservative near-identical arrangements on 8×8 and larger. This is binary-grid comparison, not semantic object or picture recognition.

## Clue-rhythm diversity

`clue-diversity.js` accepts a validated set of square Nonogram clues from 5×5 through 15×15. It builds thirty-four features from all row and column clues combined:

- share of empty clue lines;
- share of lines containing one, two, three or four-plus runs;
- average filled fraction, longest-run fraction and shortest-run fraction;
- normalised run-count density;
- shares of one-cell, two-cell, short, medium and long runs;
- within-line run-length variation;
- clue-line fill-density buckets;
- normalised run-length distribution buckets;
- first/last run ratios; and
- adjacent-run difference and monotonic-sequence measures.

Each aggregate feature is normalised and quantised into 0–1000. The signature also stores a multiset of canonical per-line clue tokens, with run lengths quantised relative to line length and each token canonicalised against its reversal. Combining row and column lines makes the descriptor invariant to rotating/transposing a square puzzle. Normalising by line length enables comparisons across different grid sizes. The novelty score blends aggregate mean-absolute feature distance (55%) with token-multiset weighted-Jaccard distance (45%) and reports the nearest history match.

This descriptor is intentionally compact. It preserves clue-line patterns as a multiset but not each line's exact spatial position. Two different puzzles can have similar descriptors, and two puzzles with different descriptors can still feel similar to a human. It therefore acts only as a late tie-breaker, never a hard filter.

`progress.js` stores up to 32 clue signatures in the local journey save. Existing v0.8 storage migrates from key v5 to v6; current progress, current puzzle, points, Bayesian profile and prior solution-pattern history remain intact. The new clue history starts empty and accumulates as the player completes puzzles.

The active board's post-completion clue signature and history are included in the next-puzzle preload plan. Plan identity includes clue history; a result produced with stale history cannot be consumed. The worker calls the same adaptive generator as the foreground fallback.

## Adaptive player model

The local Bayesian model maintains an overall Beta-Bernoulli posterior plus separate readiness estimates for implemented techniques. Evidence is added only on first-time completion. Hints, mistakes, undo and restart activity reduce the strength of positive completion evidence after normalisation. Fill and cross accuracy are stored separately. Active foreground time is normalised by grid area and used only as a positive progression accelerator when recent evidence is strong; slow or missing time never reduces skill. Technique exposure is inferred from the engine's own validated trace, not observed private thought; UI labels therefore say “readiness estimate”.

## Fast-lane adaptive progression (v1.5.0)

`adaptive-controller.js` derives a `getProgressionProfile()` from the latest four first-time puzzle outcomes. For each outcome it computes seconds per cell from foreground-only `elapsedMs / gridSize²`. The raw pace signal is 0 at or above four seconds per cell and reaches 1 at one second per cell. Recent Bayesian evidence and the latest weighted fill/cross accuracy gate this signal: multi-size acceleration and the tempo-based difficulty boost require at least 90% measured accuracy. A fast but inaccurate or hint-heavy session cannot unlock fast-lane progression. Missing time or missing accuracy data yields no pace boost; legacy records without fill/cross counters remain on steady progression.

The controller selects a variable grid-size step. Clean but untimed/slow outcomes advance one size; clean moderately fast outcomes with at least 90% measured fill/cross accuracy can advance two; a strong fast completion meeting that accuracy gate can advance three; repeated strong fast completions can advance four. All sizes are clamped to 5×5–15×15. Poor recent evidence holds the current grid size and lets the mastery-based candidate percentile ease the logical challenge. The controller does not automatically shrink a player's board because they needed hints, made mistakes or solved slowly. If the player completes three consecutive puzzles at the same grid size, they graduate by one size even if the evidence is still developing; the candidate logic remains gentle. Repeated explicit `Too hard` ratings can still create a one-shot one-size decrease. This avoids progress bouncing (for example, 5×5 → 6×6 → 5×5) and keeps grid-size progression separate from puzzle complexity. The existing mastery estimate remains a slower baseline; the fast lane is a route to demonstrated challenge, not a replacement for the Bayesian record.

The same quality-gated pace signal is passed to `adaptive-generator.js`, where it can raise the target candidate difficulty percentile by at most 0.20. If the latest human rating is `About right`, the automatic tempo boost is suppressed so the controller does not keep ratcheting challenge above the player's chosen comfort point. Explicit `Too easy` / `Too hard` feedback retains its own bounded effect.

A latest `About right` rating also creates a soft preferred grid size. The next puzzle and subsequent puzzles remain at that grid until the player changes their rating. The generator continues varying logical reasoning score and candidate novelty independently of grid size. This is intentional support for players who prefer hard 10×10 puzzles to larger boards.

`paceSignal` is part of the deterministic Worker preload identity and is forwarded through `puzzle-preload-core.js` to the same adaptive candidate selector. This prevents a worker-prepared puzzle from using stale pace assumptions. The profile is derived from existing schema-7 recent outcomes; no additional persistent schema fields are needed.

The v1.5 synthetic benchmark asserts a fast expert route of 5×5 → 8×8 → 12×12 → 15×15, steady one-step growth for a patient accurate player, no fast lane for fast inaccurate play, a 10×10 hold after `About right`, stable grid size during a struggling streak, one-size graduation after three completions at the same size, and a 10×10 hold after `About right`. These are deterministic controller checks, not human calibration. The pace threshold and percentile boost remain provisional.

## Worker candidate proof-work observability (v1.17.0)

`adaptive-generator.js` now attaches a frozen `fiveLineCandidateWork` record for every candidate evaluated in a background preload batch. Each record contains the deterministic candidate seed, five-line checks, pattern removals, engine score, engine-relative difficulty percentile and a selected flag. The selection result also exposes the number of candidates with five-line work, total checks across the batch, maximum candidate checks and the per-candidate budget. Existing selected-candidate fields remain intact for compatibility with current diagnostics.

These values describe solver work, not human difficulty. The reporting is observational and does not change candidate ranking, Bayesian thresholds, puzzle seeds, board interaction or saved progress. The benchmark invokes `generatePreloadedPuzzle`, the shared core called by the Worker message handler; it is not a real browser Worker-thread or physical-device test. The synchronous foreground fallback remains five-line-disabled.

## Save and reset behaviour

The progress key remains `prasannaone.nonodream.progress.v6`; the current player-model schema is 12. Earlier migrations added challenge-rating history, paired-line readiness, foreground timing and separate fill/cross outcome fields. v1.7 removed the obsolete self-placement field while preserving Bayesian evidence, outcome history and active puzzle restoration. Unplayed legacy profiles normalize to the neutral 7×7 start. Legacy Nonogram progress keys and earlier progress formats are migrated by the repository; missing clue histories normalize as empty arrays.

- **Reset learning only:** reset the Bayesian profile while preserving current puzzle, completed levels, points, journey seed and theme. Invalidate and rebuild the next-puzzle preload.
- **Reset entire game:** clear the current board, completed levels, points, journey history, seed and learning model, while preserving the theme preference.

## Background generation and PWA

A new profile enters directly on a neutral 7×7 board; there is no first-run starting-size choice. Returning players resume their saved board. The foreground app queues a deterministic next-puzzle plan after the current board is safely painted. A module Worker performs the same validation/ranking path in the background. If Workers are unavailable or fail, the foreground path remains capable of generating a validated puzzle. The current service-worker shell is `prasannaone-nonodream-shell-v26` and precaches the current app modules.

## Current known limits

- Nested line-pattern reasoning is capped at depth two; the deeper path is gated by Bayesian readiness and a small nested probe budget. It is not unrestricted backtracking.
- Human difficulty scores are provisional; no representative human calibration set exists yet.
- Technique readiness is inferred from solver traces and gameplay outcomes, not the player's inner reasoning.
- Clue-rhythm features are aggregate statistics, not exact semantic or full-sequence matching.
- Solution-pattern and clue-rhythm histories each retain only the last 32 completed puzzles.
- Physical-device and cross-browser QA is deferred while engine work continues.
- The exact NonoDream combination may be distinctive, but a world-first claim requires broader literature, patent and product research.

## Key modules

| Module | Responsibility |
|---|---|
| `puzzle-engine.js` | Seeded generation, uniqueness and deterministic solver; bounded nested/paired proofs plus shared hybrid row/column candidate domains across advanced consistency stages |
| `puzzle-diversity.js` | Canonical solution-grid signatures and repeat filtering |
| `clue-diversity.js` | Normalised cross-size clue-rhythm signatures and novelty |
| `difficulty-analyzer.js` | Provisional size/reasoning score and solver trace analysis |
| `adaptive-generator.js` | Technique budgets, candidate validation and ranked selection |
| `bayesian-player-model.js` | Overall and technique-specific Bayesian readiness |
| `adaptive-controller.js` | Cold-start grid placement, fast-lane / steady grid progression, positive-only pace signal, hold-and-ease recovery and preferred-grid feedback |
| `progress.js` | Local journey saves, histories and migration |
| `app.js` | Gameplay, save, learning, settings and preload orchestration |
| `puzzle-preloader.js` / `puzzle-preload-core.js` | Deterministic background-preload plans |
| `service-worker.js` | Offline app shell and cache lifecycle |

## Optional human difficulty feedback · v1.2 controller semantics

After a puzzle is completed, the player may choose **Too easy**, **About right** or **Too hard**. This is optional and does not block Next. The most recent twelve ratings are stored locally and keyed by level plus puzzle fingerprint, so replaying the same puzzle replaces its earlier rating instead of duplicating it. Recent ratings adjust the next candidate percentile by a bounded value of at most ±0.27. They do not alter the Beta mastery posterior or technique-readiness posteriors. Two or more consistent ratings among the latest three create a pending one-shot adjustment. The next newly generated grid moves one size step in the indicated direction, bounded to 5×5–15×15, and this one-time explicit signal takes precedence over a distant mastery target for that transition. The pending adjustment is consumed only after the new puzzle state has been saved and rendered successfully; restoring an in-progress puzzle, replaying a puzzle or failing generation does not consume it. After consumption, older ratings cannot keep nudging every subsequent grid. A new rating event may create a new pending adjustment if the latest three still meet the threshold. Mixed ratings and a single rating never force a size change. A rating invalidates and replaces any background preload generated before the feedback was supplied.

The player-model schema was v5 in v1.2.0. In v1.3.0 it is v6: schema-5 global and technique posterior values plus recent feedback history are preserved, and the new paired-line readiness posterior starts with zero observations. The progress save key remains v6.


## v1.3 reference corpus and verification

`benchmarks/corpus/reference-corpus-v1.3.0.json` contains 55 fixed-seed puzzles, five at each supported square size. Each record stores the binary solution, clues, generation attempt, reasoning profile and solver budgets. The corpus test re-derives clues, requires exactly one solution and reconstructs the same board with the recorded deterministic solver configuration. It is machine-validated regression data, not human playtest evidence or difficulty calibration. The focused paired-line teaching fixture is separately hand-authored.

Commands: `npm run bench:paired` checks the targeted unique 5×5 deduction; `npm run bench:corpus` validates the 55 fixed puzzles; `npm run bench:all` includes both.


## Foreground timing and outcome telemetry (v1.4.0)

`app.js` owns an accumulated `activeElapsedMs` counter. It measures intervals with `performance.now()` when available, never by subtracting the original wall-clock start timestamp. `visibilitychange` to hidden, window `blur`, `pagehide` and document `freeze` pause and persist the timer; visible/pageshow/resume events restart the interval. The current puzzle snapshot stores only the accumulated total. A hidden-tab gap, app switch or sleep interval is therefore not added to solve time. A legacy snapshot with only `startedAtMs` has no reliable foreground-time history and migrates with zero known active time.

Cell mutations are classified as fill, cross or erase. Fill/cross placements are checked against the generated solution and tracked as correct or incorrect. Completed row and column counts are recorded when a line first becomes solved. Undo, restart, hints and mistakes remain separate fields. The Bayesian model retains these measures locally with foreground elapsed milliseconds and fill/cross accuracy. Slow elapsed time is not a negative skill signal. In v1.4.0 pace was only stored; v1.5.0 now uses foreground pace as a positive-only fast-lane input under a separate fill/cross accuracy gate.


## Natural cold start and engine-relative difficulty (v1.7.0)

A new profile starts directly on 7×7. This is a neutral first observation, not a skill classification. There is no prompt, questionnaire, experience selector or manual starting-size toggle. The initial generation prior remains the conservative Bayesian prior (0.30); the first completed puzzle updates the actual posterior using observed completion evidence, assistance, mistakes, accuracy and foreground time. The adaptive controller then selects subsequent grid size and logical challenge. Strong clean and accurate fast play can unlock multi-size acceleration; slow play is never penalised.

The model schema is v9. Legacy v1.6 `coldStartPlacement` metadata is ignored and removed. Unplayed schema-v8 saves start at the neutral 7×7 size; existing outcome history and active saved puzzles remain intact. Learning-only reset carries the current grid size into the fresh model. Full-game reset begins a fresh 7×7 puzzle immediately. Theme preference remains separate.

### Engine-relative difficulty reference

`difficulty-calibration.js` maps a puzzle's deterministic `reasoningScore` to an empirical percentile within its square grid size. The current table is derived from `benchmarks/cold-start-difficulty-calibration-v1.21.0.json`: 40 deterministic seeds at each of 11 sizes, 440 accepted unique and human-logic-solvable puzzles, zero failures. It was regenerated in v1.21 after the nested-proof trace correction so percentile references match the current analyser. The offline generator is `benchmarks/generate-difficulty-calibration.js`; validator is `benchmarks/difficulty-calibration-benchmark.js`.

`analyzePuzzleDifficulty()` returns `engineRelativeDifficultyPercentile`, the calibration version and sample count. `chooseCandidateByPercentile()` sorts by that percentile when present, then falls back to raw score for legacy/mock candidates, and finally uses solution-pattern and clue-rhythm novelty as tie-breakers. Candidate target percentile still depends on Bayesian mastery, recent explicit feedback and the clean active-time boost.

**Critical limitation:** this percentile is engine-relative, not human-calibrated. It measures a puzzle's position within the current solver's generated reference distribution. It is not evidence that a human will experience that percentile as equally difficult. The UI and documentation must preserve this distinction until real human data exists.

### Calibration modules

| File | Responsibility |
|---|---|
| `web-port/difficulty-calibration.js` | Static per-size percentile maps derived from the packaged deterministic sample. |
| `benchmarks/cold-start-difficulty-calibration-v1.21.0.json` | All 440 sample scores, per-seed reasoning metadata and quantiles. |
| `benchmarks/generate-difficulty-calibration.js` | Rebuild the deterministic 440-puzzle calibration dataset. |
| `benchmarks/difficulty-calibration-benchmark.js` | Validate sample counts, monotonic mappings and p50 anchors. |
| `benchmarks/cold-start-benchmark.js` | Validate the neutral 7×7 start and transition to measured first-completion evidence. |

Current release markers are service-worker shell v29, player-model schema v12 and progress storage key v6. The independent oracle is test/benchmark-only and does not alter runtime assets.


## Independent solver assurance · v1.8.0 (retained in v1.8.1)

The production engine already validates generated puzzles with its internal uniqueness counter and bounded logical solver. To reduce correlated-test risk, v1.8.0 adds a separate test/benchmark oracle in `benchmarks/independent-row-mask-oracle.js`. It enumerates line bitmasks independently and incrementally prunes crossing-line prefixes using only necessary run-length constraints. Since v1.12.0 it estimates the legal-pattern branching cost for both row and column clue sets and uses the lower-cost orientation as its primary DFS direction. It does not import or call production uniqueness, line-pattern, contradiction, or solver helpers.

`tests/independent-oracle.test.js` runs 60 deterministic generated cases across 5×5, 6×6 and 7×7. For each case it requires the independent oracle to find exactly one solution, then requires the production logical solver to solve and return the exact generated solution. `benchmarks/independent-oracle-benchmark.js` reports oracle and solver timings separately; run it with `npm run bench:oracle`.

**Scope boundary:** the independent oracle is exact for the cases it enumerates, but the sample is deliberately bounded to small grids for fast regression. It does not establish a formal proof for every 8×8–15×15 puzzle, and it says nothing about perceived human difficulty. Extend the independent oracle to larger grids only with a measured runtime budget and additional targeted fixtures.


## Solver result contract · v1.9.0

The production solver preserves the established `status` values for compatibility: `invalid`, `contradiction`, `solved` and `stalled`. It additionally returns `stopReason` and `proofBudgetExhausted`. `stopReason` distinguishes `invalid-input`, `proven-contradiction`, `all-cells-proven`, `no-available-deduction` and `proof-budget-exhausted`. A budget-limited run remains `status: stalled`; it is not promoted to contradiction and no untested candidate is rejected. This metadata is diagnostic and does not alter player-facing behavior.

The development-only independent row-mask oracle now checks deterministic generated puzzles from 5×5 through 10×10. It has a strict per-case 2,000,000 DFS-node cap. A capped search returns `exhausted: true` and `complete: false`; only a completed search that finds exactly one solution is accepted as an exact uniqueness check. The release sample has 96 cases: 20 each at 5×5, 6×6 and 7×7, plus 12 each at 8×8, 9×9 and 10×10. The oracle remains a bounded differential check, not a universal proof.


## Full-range independent verification and stress profiling · v1.10.0

The development-only independent row-mask oracle now covers 126 deterministic generated puzzles at every supported square size from 5×5 through 15×15: 20 cases each at 5×5–7×7, 12 cases each at 8×8–10×10 and six cases each at 11×11–15×15. It enumerates row bitmasks independently and incrementally prunes column prefixes; it does not import production solver or uniqueness functions. Each exact case must finish under its per-case DFS-node budget, return exactly one solution and agree with the production logical solver's completed board. The cap is 2,000,000 nodes through 10×10 and 5,000,000 nodes at 11×11–15×15. An exhausted search is incomplete and is never accepted as unique. In v1.12.0 the independent oracle also estimates legal-pattern branching for row and column clue sets and chooses the lower-cost orientation for primary DFS; the returned `orientation` is diagnostic and does not alter the exact counting contract.

A separate adversarial test executes 72 low-budget solver configurations on known-valid generated puzzles. It covers ordinary line logic, single-cell contradiction, two-cell forcing, line-pattern proof, paired-line consistency and all proof techniques together with very small budgets. It rejects a run if a valid puzzle is labelled contradictory or if any committed cell differs from the known generated solution. This is targeted regression evidence, not a formal proof across every possible input or proof path.

`benchmarks/performance-stress-benchmark.js` measures an experienced-profile 15×15 adaptive batch with three candidates. It uses the generator default 500-attempt bound, reports latency distribution and Node heap-used / post-GC retained-heap / external-memory / RSS deltas, runs eight samples in the integrated suite and supports a separate 20-sample run via `SAMPLES=20 npm run bench:stress`. Because this runs on Node rather than a representative browser and Android device, it cannot establish mobile performance, browser memory peaks or device compatibility.

Historical v1.18.0 used service-worker shell `prasannaone-nonodream-shell-v26`; the current shell is v31, with progress key v6 and player-model schema 12 retained. The hybrid-domain propagation change adds no posterior or save migration; existing local evidence is retained.


## v1.11.0 proof-soundness verification

The solver is now checked by a deterministic randomized property harness in addition to the independent exact uniqueness oracle and targeted proof fixtures. For each generated binary solution, the harness derives row/column clues, reveals a subset of cells whose values are known to be correct, and runs the production solver with bounded single-cell, forcing-pair, line-pattern and paired-line reasoning. It asserts that the solver does not report contradiction for a valid partial board, does not change revealed values, and never commits a cell that differs from the known completion. The benchmark is `benchmarks/proof-soundness-property-benchmark.js`, invoked with `npm run bench:soundness`.

This is sampled property-based evidence against known valid completions. It is not a formal proof over all possible clue sets, does not prove uniqueness, and does not calibrate human difficulty. The forcing-pair path continues to have a dedicated hand-reviewed fixture because it was not naturally exercised by this random partial-board sample.


## Reasoning-trace accounting · v1.21.0

Line-pattern proof depth describes the deepest nested proof layer actually used by a rejected candidate, not the configured maximum. Rejected branches retain their own proof depth and nested probe count. Difficulty analysis counts actual nested rejected-pattern branches. Advanced consistency trace counters are event-local deltas; they must not repeat cumulative solver totals. Trace forced-cell counts reconcile with solver deductions, and each committed coordinate is emitted once. Candidate-pattern removals reconcile per technique with solver counters and the shared-domain pruning total. The 160-case deterministic audit is sampled instrumentation assurance, not formal verification or human-difficulty calibration.

## v1.23 Worker lifecycle

The adaptive preloader terminates its dedicated Worker whenever a pending plan is invalidated. This prevents obsolete generation from continuing to consume CPU after replay, profile reset or difficulty-feedback changes. The next request creates a fresh Worker lazily. Node Worker-thread profiling is recorded in `benchmarks/NODE-WORKER-RUNTIME-PROFILE-V1.23.0.md`; it is not a substitute for browser or physical Android measurements.


## v1.24 interface integrity

The board view places major 5-cell separators only at true internal band boundaries; 5×5 and 7×7 boards remain continuous, while 10×10 and 15×15 retain their 5-cell bands. Clue runs are spaced for small-screen legibility. The bottom action dock uses consistent touch targets and visible labels. These are presentation changes only: the Nonogram solver, puzzle generation, adaptive controller, progress key v6 and player-model schema 12 are unchanged.
