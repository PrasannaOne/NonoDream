# NonoDream decision log

## D-001: Product name

**Decision:** Name the product NonoDream.

**Reason:** A friendly product identity for an adaptive Nonogram experience.

## D-002: One fully adaptive journey

**Decision:** Remove manual Easy / Normal / Hard selection. Do not expose difficulty toggles in the game.

**Reason:** The game should learn the player's demonstrated ability and choose the next challenge itself.

## D-003: Grid-size target

**Decision:** Start new players at 5×5 and support an initial range up to 15×15.

**Reason:** Small boards provide a gentle start; larger boards allow room to grow. Grid size alone will not be treated as the complete difficulty measure.

## D-004: Human-first expert ceiling

**Decision:** The first expert target is deterministic human logic. Do not intentionally require guesses to finish a puzzle.

**Reason:** NonoDream is designed to challenge human reasoning, not to inflate difficulty with arbitrary search or guessing.

## D-005: Bayesian model first

**Decision:** Use a local Bayesian player model for the current phase. Do not build a neural network yet.

**Reason:** The project does not currently have a large, high-quality, consented human gameplay dataset. A simple interpretable learner gives us a testable baseline.

## D-006: No telemetry upload in this phase

**Decision:** Keep gameplay measurements and the Bayesian player profile on-device. Do not connect Cloudflare D1/R2 or upload research data now.

**Reason:** The immediate product objective is to complete and validate the adaptive experience. Any future collection needs its own explicit consent and privacy design.

## D-007: Repository creation deferred

**Decision:** Do not create or rename the GitHub repository until the product work is complete.

**Reason:** Keep the working project self-contained while the engine, game and release criteria are being finalised.

## D-008: Research novelty language

**Decision:** Treat NonoDream's exact combination as a potential differentiator, not a verified world-first claim.

**Reason:** Nonogram difficulty scoring and adaptive puzzle models in adjacent genres already exist. A stronger prior-art review is required before making a public originality claim.


## D-009: Bounded adaptive candidate ranking

**Decision:** Generate three validated candidates for a new puzzle, score them with the current deterministic reasoning trace, then select a target percentile based on Bayesian mastery.

**Reason:** Grid size alone cannot express all challenge. A small candidate batch gives the adaptive controller an initial way to vary reasoning pressure without introducing a neural network or external service.

**Guardrail:** The current score and mastery-to-percentile mapping are provisional. Keep all selected puzzles uniquely solvable and solvable by the current no-guess logic. Do not describe the result as human-calibrated difficulty until tested with people.

## D-010: Bounded single-cell contradiction proof

**Decision:** Permit a limited proof step when ordinary row/column deductions stall. The solver may temporarily test one unknown cell value, run only the ordinary deterministic line solver, and reject the tested value only when that hypothetical state produces a contradiction.

**Reason:** This adds a human-understandable form of proof by contradiction without turning generation into unrestricted guessing or search.

**Guardrails:** The proof budget is bounded. A tested assumption is never accepted as a solution. The feature remains an early human-technique milestone, not evidence that the solver already supports a complete expert technique catalogue. Every generated puzzle must still pass exact uniqueness validation and the currently implemented deduction solver.


## D-011: Bayesian-scaled reasoning budget

**Decision:** Scale the generation-time single-cell contradiction-proof budget as `round(mastery × 16)`, bounded from 0 to 16.

**Reason:** New players should encounter puzzles solved by simpler reasoning more often. As independent-solving evidence grows, the generator may consider puzzles that need a deeper bounded contradiction proof. Grid size is not the only difficulty control.

**Guardrails:** A probe never commits an assumed cell value. It only forces the opposite value when ordinary deterministic line propagation proves the assumption contradictory. The current budget is an engineering control, not a validated difficulty label.

## D-012: Reuse solver results and cache line patterns

**Decision:** Cache line masks in a bounded 4,096-entry LRU, use bitwise intersection/union for forced-cell consensus, and reuse the validation trace when the adaptive analyser scores a candidate.

**Reason:** The 15×15 benchmark identified repeated line-pattern and solver work as the main generation cost. The analyser no longer needs to solve each accepted candidate a second time.

**Guardrail:** Keep seeded replay, exact uniqueness, clue consistency and no-guess solver tests as required regression checks. Do not weaken acceptance validation to chase speed.


## D-013: Bounded two-cell forcing proof

**Decision:** Add a human-readable two-cell forcing technique after line consensus and single-cell contradiction proof. For a selected pair of unresolved cells, test all four possible assignments with ordinary deterministic line propagation. A state is eliminated only when the resulting board creates a proven line contradiction. Commit only cell values that are identical across every non-contradictory case.

**Reason:** Some puzzles require understanding relationships between two unresolved cells that cannot be resolved by testing either cell independently. Exhaustively checking the four cases provides an explainable proof without treating one guessed branch as the answer.

**Guardrails:** Pair selection is bounded, only pairs sharing a row or column are considered, each probe runs without nested contradiction or pair probing, and the technique must remain behind a small adaptive budget. Regression tests must verify the all-four-cases rule and confirm that the same puzzle stalls without the technique. This is not a complete expert solver.

## D-014: Responsive 15×15 layout

**Decision:** Fit the complete grid and clue margins to the measured board container, support square cells through 15×15, respect mobile safe areas and move the tool buttons into a vertical side rail on short landscape screens.

**Reason:** A game intended for phones, tablets, laptops and desktops must respond to both available width and height, including orientation changes and short viewports.

**Guardrails:** Do not claim universal device compatibility based only on CSS or desktop emulation. Keep real Android, iOS, tablet and desktop checks, viewport scaling outside the board, keyboard accessibility and touch-stroke checks on the release checklist.


## D-015: Bounded contradiction proof trails

**Decision:** When trace capture is enabled, preserve the deterministic line deductions that lead from a temporary assumption to a contradiction. Include the final conflicting row or column. For two-cell forcing, retain the proof summary for each rejected combination.

**Reason:** A technique label alone is not enough to explain why a move is forced. A future in-game explanation should be able to show which deductions followed from the temporary assumption and exactly where that assumption became impossible.

**Guardrails:** Limit each retained branch to 24 trace steps, include an explicit direct-conflict step when the assumption immediately invalidates a line, and never display an incomplete trail as a full formal proof certificate.

## D-016: Hand-reviewed reasoning regression pack

**Decision:** Maintain a small, versioned set of hand-reviewed Nonogram fixtures for line consensus, single-cell contradiction and two-cell forcing. Keep the fixtures in source control with uniqueness and solution checks.

**Reason:** As the reasoning engine grows, seeded generated puzzles alone are not enough to prove that a particular technique still works or that the trace explains it correctly.

**Guardrails:** The fixtures demonstrate engine correctness only. Do not label them as validated beginner/expert difficulty until people have reviewed and played them.


## D-017: Browser zoom over the puzzle board (superseded)

**Previous decision:** Keep browser pinch-zoom available over the puzzle board.

**Status:** Superseded by D-018 after the product owner clarified that the board is intentionally an app-like drawing surface and browser pinch/pan must not interrupt strokes.

## D-018: App-like board gesture contract

**Decision:** Keep `touch-action: none` on the board and its cells. Do not allow browser pan or pinch-zoom gestures to take over the puzzle surface. Keep the surrounding page viewport metadata zoom-capable and do not globally set `user-scalable=no` or a restrictive maximum scale.

**Reason:** The board's interaction should feel like a focused native puzzle app. Single-finger painting and axis-locked strokes must remain predictable.

**Guardrails:** Preserve the current decision unless the product owner explicitly changes it. Verify touch painting, scrolling outside the board, keyboard input and assistive zoom alternatives on real Android and iOS devices. Do not call this universal accessibility or device support until tested.

## D-019: Technique-specific Bayesian readiness

**Decision:** Keep the global Beta-Bernoulli independence estimate and add a separate posterior for each implemented human reasoning technique. Only update a technique posterior when that technique appears in the validated solver trace for a first-time completed puzzle.

**Reason:** A player can be comfortable with line overlap but unfamiliar with deeper contradiction reasoning. A single global score hides those differences.

**Guardrails:** Solver exposure is only a readiness proxy, not proof of what strategy a person used. Use small evidence weights, account for hints/mistakes/restarts, keep unseen skills neutral, migrate old saves without losing global evidence, and label the settings indicators as estimates.

## D-020: Technique-specific first exposure and generation budgets

**Decision:** For advanced techniques, allow a small first exposure only after the player's overall mastery reaches a conservative threshold. Once observed, use that technique's own posterior together with global mastery to scale further proof budgets.

**Reason:** A player cannot demonstrate readiness for a technique they have never encountered. At the same time, advanced proof work should not dominate a beginner's early puzzles.

**Guardrails:** Keep first exposure bounded, do not penalise an unseen technique, and preserve exact-one-solution plus no-guess solver validation for every candidate.

## D-021: Gradual recovery and hysteresis

**Decision:** Use recent completed-puzzle evidence to bias the next grid size down by at most one step after a repeated assisted/error-heavy streak. Apply hysteresis near borderline estimates to reduce repeated size reversals.

**Reason:** The adaptive journey should respond to a struggle without abruptly collapsing difficulty or oscillating on every small posterior update.

**Guardrails:** Keep all size changes capped at one step per completion. Incomplete puzzles do not count as failures. Human playtesting must verify that this behaviour feels supportive rather than punitive.

## D-022: Provisional difficulty decomposition

**Decision:** Report puzzle size cost and logical reasoning cost separately, and keep the combined score explicitly uncalibrated.

**Reason:** A larger grid is not necessarily harder than a smaller grid requiring more sophisticated reasoning.

**Guardrails:** Do not publish difficulty bands as objective human difficulty until scores have been compared with real completion times, hints, errors and player feedback.

## D-023: Local learning-profile transparency and reset

**Decision:** Show approximate reasoning-readiness indicators in Settings and provide a control to reset the learning model without deleting puzzle progress.

**Reason:** Players should understand that the game is adapting, and should be able to start the learning journey over without losing their saved game.

**Guardrails:** Explain that the indicators are estimates based on the game's validated reasoning trace and assistance/error signals. Do not imply that NonoDream directly observes a player's internal reasoning.


## D-024: Full supported-grid benchmark

**Decision:** Benchmark every supported puzzle size from 5×5 through 15×15, not only the largest grids. Use seeded samples for newcomer, careful-learner and experienced synthetic profiles, and keep generation validity checks separate from timing measurements.

**Reason:** Smaller grids can still expose generator failures, unusual solver paths and disproportionate overhead. A 15×15-only benchmark cannot establish that the full adaptive range is healthy.

**Guardrails:** Report runtime environment, sample count, mean, median, P90 and maximum. Treat Node.js/Linux timings as diagnostic, not as phone performance claims.

## D-025: Observable outcome evidence

**Decision:** Calculate global completion evidence using hint density per board area, mistakes per changed action, undo rate and restart count. Retain elapsed time and raw interaction counters in the local outcome history for later calibration, but do not penalise a player for taking longer.

**Reason:** Absolute mistake and hint counts naturally rise with larger boards, and raw completion time varies widely between careful and fast players. Rate-normalised signals are fairer first-pass indicators.

**Guardrails:** Do not claim direct observation of player reasoning. Keep technique readiness labelled as a solver-trace exposure proxy. Revisit these weights only with real human evidence. All records remain local.

## D-026: Separate learning and full-game resets

**Decision:** Provide two explicit Settings actions. “Reset learning only” resets the Bayesian model while preserving the current board, completed levels, points, journey seed and theme. “Reset entire game” starts a new journey and clears the current board, completed levels, points and learning model while preserving theme preference.

**Reason:** Restarting adaptation and restarting a game are different intents. A player should not lose puzzle progress merely to let the adaptive model begin learning again.

**Guardrails:** Both actions require confirmation. Invalidate any background-preloaded puzzle generated under the previous learning state. The complete reset must create a new journey seed and remove known legacy progress keys so old saves cannot be migrated back into the fresh journey.


## D-027: Journey-level solution-pattern diversity guard

**Decision:** Store a bounded history of the latest 32 completed binary solution-grid signatures and reject exact rotational/reflection repeats across all supported grid sizes. For 8×8 and larger, also reject narrowly defined near-identical bitmaps within `max(2, floor(size² × 0.04))` cells of Hamming distance. Treat different grid sizes independently.

**Reason:** Fingerprint-only prevention blocks exact binary duplicates but does not catch a mirrored, rotated or almost identical filled-cell arrangement. The adaptive journey should preserve solution-pattern variety without relying only on semantic content or a hand-authored catalogue.

**Guardrails:** Canonical signatures are local and compact. Existing saves migrate with an empty history. The active puzzle is included in the next-puzzle preload plan. Diversity is not difficulty: the reasoning score remains the primary ranking signal and pattern novelty only breaks equal-score ties. The guard is not object/image recognition; it cannot guarantee that different binary arrangements remain different solutions regardless of what a person might imagine they resemble. Keep the threshold conservative, especially on small grids, to avoid starving generation.


## D-028: Clue-rhythm diversity is a late candidate tie-breaker

**Decision:** Add a 34-feature clue signature plus a multiset of canonical per-line clue tokens derived only from row and column Nonogram clues. Normalise run counts and run lengths by line length, aggregate rows and columns for orientation invariance, quantise values, and retain up to 32 recent signatures locally. Blend aggregate-feature distance (55%) and token-multiset distance (45%) when comparing across grid sizes.

**Selection policy:** Rank candidates by provisional logical reasoning score first, solution-grid novelty second and clue-rhythm novelty third. Clue-rhythm novelty must never reject a puzzle or change its logical difficulty band.

**Reason:** The same player can encounter repetitive clue structures even when the underlying filled-cell arrangement differs. Comparing abstract clue statistics gives the generator another low-cost variety signal while keeping NonoDream a conventional Nonogram.

**Guardrails:** The descriptor is compact; aggregate features omit detail and the line-token multiset does not encode each line's spatial position. It is not semantic recognition. Keep it a tie-breaker until human judgement data shows whether the score tracks perceived variety. Migrate v0.8 saves safely with empty clue history.


## D-029: Bounded nested line-pattern contradiction proof

**Decision:** Allow a line-pattern assumption to be tested by a solver that itself may use one additional bounded line-pattern proof layer. Maximum depth is two. At depth two, each parent candidate may invoke a child solver with at most two line-pattern probes; no deeper recursion is allowed.

**Reason:** A hand-reviewed unique 7×7 puzzle stalls when the solver is restricted to one line-pattern proof layer but is solved with a second layer. This extends the existing complete-pattern contradiction method without accepting a guess.

**Soundness guardrails:** A complete line pattern is rejected only when the child solver proves a contradiction. Patterns not tested within the budget remain viable. Forced cells must agree across every remaining viable pattern. Every generated puzzle still passes exact uniqueness validation. The feature is gated by global Bayesian mastery and the technique-specific line-pattern readiness estimate. Depth two requires repeated exposure and a high posterior; unseen skills remain conservative.

**Trace guardrails:** Keep nested child deduction chains in the proof trace, cap trace branches and depth, expose elimination-only steps as zero-cell actions, and never label a truncated proof tree as exhaustive. Nested reasoning is not unrestricted backtracking and not a claim of universal human technique coverage.


## D-030: Optional human difficulty feedback

**Decision:** After completing a puzzle, offer three optional ratings: Too easy, About right and Too hard. Store the latest twelve locally, keyed by level and puzzle fingerprint. Re-rating the same puzzle replaces its prior rating. Use a recency-weighted bounded adjustment (maximum ±0.27) on candidate-selection percentile. Two or more consistent ratings among the latest three may also nudge the next grid-size target by one step.

**Reason:** Completion time, mistakes, hints and solver exposure do not fully express perceived challenge. A direct self-report provides a useful human signal without needing accounts or remote analytics.

**Guardrails:** Feedback never blocks the Next action, does not alter the mastery posterior; any grid-size nudge requires repeated ratings and remains capped at one step per completion, and remains on-device. Recent feedback is part of the background preload key; a rating invalidates a result generated under the old target. Treat the weights as provisional until human testing.

## D-031: Advertise only implemented solver techniques

**Decision:** The public human-technique catalogue and Bayesian technique registry must contain the same implemented technique keys. Do not include experimental or no-op methods as supported techniques.

**Reason:** Candidate scoring, learning indicators and technical documentation rely on the technique list as a contract. A technique that has no actual solver implementation would mislead the player model and future contributors.

**Guardrails:** Add a registry-integrity regression test. An unproductive experiment may be documented as rejected research, but must not be counted as shipped capability.


## D-032: Repeated explicit challenge ratings create a one-shot grid nudge

**Decision:** A single difficulty rating affects candidate-percentile selection only. When at least two of the latest three ratings are consistently “Too easy” or consistently “Too hard”, create a pending one-step grid-size adjustment. Apply it to the next newly generated puzzle only, then consume it. Mixed ratings create no direct grid-size adjustment. The recency-weighted percentile preference remains a separate, softer signal.

**Reason:** Repeated explicit feedback should affect the next puzzle visibly, but must not keep pushing every later puzzle when the player has stopped rating. A long-term mastery target must not override an explicit recent cluster for this one transition.

**Guardrails:** Preserve the one-step-per-transition cap and 5×5/15×15 bounds. Consume the pending nudge only after a new puzzle has been generated, saved and rendered successfully; saved/incomplete puzzles, replay and failed generation do not consume it. Subjective ratings never alter global or technique-specific Bayesian posteriors. Malformed feedback records are discarded. Keep the signal local and treat its weights as provisional until real human playtesting.


## D-033: Paired-line consistency is a sound, budgeted solver deduction

**Decision:** Compare candidate domains for pairs of rows and pairs of columns. A pattern pair is compatible only when every perpendicular line domain contains at least one candidate supporting both crossing cell values. Remove a pattern only after its complete partner domain is examined. Derive forced cells only from the remaining complete candidate domains.

**Reason:** Single-line consensus reasons about each line independently. Paired-line consistency can detect that two full line arrangements cannot coexist even when each crossing cell value is individually supported. This provides an additional deterministic human-usable deduction without treating a guess as a solution.

**Soundness guardrails:** Every actual solution must include a compatible partner pattern, so a candidate may be removed only after exhaustive partner checking shows no support. A strict probe budget, maximum line-domain size and bounded propagation cycles limit work. If a scan is interrupted, the current and all untested patterns are retained. Add partial-budget and deterministic fuzz regressions before changing the algorithm.

**Learning guardrails:** Register the technique in both the public solver catalogue and Bayesian model. A first small exposure is permitted only for a high-mastery player; subsequent generation budgets depend on the technique's own readiness estimate and overall mastery. Technique readiness remains a trace-exposure proxy, not direct access to a player's thoughts.

## D-034: Versioned reference corpus is a regression instrument, not human calibration

**Decision:** Keep a fixed-seed reference corpus with five puzzles at each supported grid size from 5×5 through 15×15. Store solution, clues, generation attempt and validation budgets; independently recheck clue consistency, exact uniqueness and solver reconstruction in tests.

**Reason:** The engine needs stable regression cases that expose changes in generation, uniqueness, solving and reasoning budgets across the entire supported range. Random benchmark runs alone are not reproducible enough for release-to-release comparison.

**Guardrails:** Label the corpus machine-validated. Do not describe it as human-reviewed or use it to claim subjective difficulty calibration. Keep targeted manually authored reasoning fixtures separately identified.


## D-035: Foreground-only solve time

**Decision:** Measure solve duration as accumulated visible/foreground time using a monotonic clock. Pause and persist on document hidden, window blur, pagehide and freeze; resume on visible/focus/pageshow/resume. A 15-second foreground autosave preserves idle thinking time while the game is visible. Never derive a solve duration from `Date.now() - startedAtMs`.

**Reason:** A player can switch to another site/app while a puzzle remains open. Wall-clock timing then records hours of inactivity as solving time and would corrupt future adaptive decisions.

**Guardrails:** Persist the accumulated active duration in the current puzzle snapshot. Old saves with only a wall-clock timestamp must not infer historical active duration; default to zero known active milliseconds. Avoid negative deltas, cap corrupt values, and keep timer pause/resume idempotent.

## D-036: Separate fill, cross and line-completion telemetry

**Decision:** Track fill, cross and erase mutations separately; classify fill/cross marks as correct or incorrect against the puzzle solution; record newly completed rows and columns plus existing hints, undo, restart and mistake counts.

**Reason:** A Nonogram player's solving style is not captured by a single action or mistake count. Some players fill confirmed cells first; others systematically cross empty cells or alternate. Those behaviours and their accuracy can inform later adaptive modelling.

**Guardrails:** Count changed cells once per stroke; do not infer skill from a single interaction. Preserve counters through saves and migration. Keep data local. A correct cross is not a mistake; a cross placed on a solution-filled cell is an incorrect mark. Erasing a mark is an erase action, not a new mistake.

## D-037: Time is a future positive accelerator, never a slow-player penalty

**Decision:** v1.4.0 stores trustworthy foreground time but does not yet use raw elapsed duration to reduce skill. Future rapid progression may use time only relative to board area and measured reasoning difficulty, combined with clean accuracy, low hint dependence and recent player-specific pace.

**Reason:** Fast experienced players should avoid beginner-level grind, while slow careful players must not be punished. Raw seconds are not comparable across 5×5 and 15×15 boards or puzzles with different logical difficulty.

**Guardrails:** Exclude background time first. Never use absolute time alone. Require repeated clean evidence and confidence before skipping grid sizes; allow explicit Too easy/Too hard feedback to override uncertain pace. Keep an independent challenge track for players who prefer smaller but logically harder grids.


## D-038: Accuracy-gated fast-lane progression

**Decision:** Replace the fixed one-grid-step progression ceiling with a variable step derived from recent first-time puzzle outcomes. A very strong fast completion can advance three grid sizes; repeated strong fast completions can advance four. Accurate but slow or untimed completions advance one size. Fast but inaccurate or hint-heavy play does not unlock the fast lane.

**Reason:** Experienced solvers should not spend dozens or hundreds of puzzles proving they can handle larger boards. At the same time, slow and careful players should not be penalised or rushed.

**Signals:** Use foreground-only elapsed time normalised by grid area (seconds per cell), Bayesian completion evidence, hint pressure, mistake/action rate and fill/cross accuracy. Pace is a positive-only accelerator; slow or missing time never subtracts evidence. Recent quality gates the pace signal so speed alone cannot raise challenge.

**Guardrails:** Clamp sizes to 5×5–15×15. Keep puzzle reasoning difficulty separate from grid size. Increase candidate difficulty percentile by at most 0.20 from pace and suppress that automatic tempo boost after an explicit `About right` rating. Keep human feedback authoritative and on-device. Thresholds are provisional until human playtesting.

## D-039: Remember a comfortable grid size

**Decision:** The latest `About right` rating becomes a soft preferred grid size. Keep future puzzles at that grid size until the player changes the rating. Continue adapting candidate reasoning complexity within the chosen grid size.

**Reason:** A player may enjoy difficult 10×10 Nonograms and have no desire to progress to 15×15. Grid size is not a complete measure of puzzle difficulty and should not be a mandatory progression trophy.

**Guardrails:** `Too easy` or `Too hard` replaces the preferred-grid signal. The preference never changes Bayesian mastery, uniqueness validation or solver correctness. Keep the chosen size within the supported 5×5–15×15 range and include the preference through the rating in Worker preload identity.

## D-040: Pace-aware worker and foreground parity

**Decision:** Include the clamped pace signal in the deterministic preload key and send it through the Worker generation plan. Foreground generation and background generation must call the same candidate-percentile logic.

**Reason:** A player can rate or complete a puzzle while a preload is being prepared. A Worker result produced with stale pace could otherwise deliver a puzzle selected for a previous player state.

**Guardrails:** Reject malformed pace values, include pace in the plan key, invalidate and replace stale preloads after model/rating changes, and preserve foreground fallback when Workers are unavailable.


## D-041: Difficulty recovery must not take away grid progress automatically

**Decision:** When recent completion evidence is weak, keep the current grid size and ease the logical difficulty target through the existing Bayesian mastery/candidate percentile. Do not automatically reduce grid size because the player is slow, uses hints or makes mistakes. If the player completes three consecutive puzzles at the same size, allow a one-size graduation while retaining the gentler logical target. A smaller grid may be selected after repeated explicit `Too hard` feedback through the existing one-shot grid nudge.

**Reason:** Grid size and logical difficulty are independent. Automatically shrinking the board after a difficult streak can make the journey feel punitive and create oscillation such as 5×5 → 6×6 → 5×5. But holding forever can trap a persistent learner. The game should adapt reasoning challenge first, preserve earned grid progress, and permit slow graduation after repeated completions.

**Guardrails:** Keep the 5×5–15×15 bounds, keep the explicit feedback nudge one-shot, do not treat slow time as negative evidence, and require three consecutive completions at one size before low-evidence slow graduation. Test struggling, hint-dependent, slow-accurate and fast-inaccurate personas. The candidate difficulty scale remains provisional pending human calibration.


## D-042: Multi-size pace acceleration requires measured fill/cross accuracy

**Decision:** A fast completion can unlock multi-size progression or a tempo-based candidate-difficulty boost only when recent completion evidence is strong and the latest weighted combined fill/cross accuracy is at least 90%. If accuracy telemetry is missing (for example, on older saves), retain steady one-size progression and do not infer expertise from elapsed time alone.

**Reason:** Time and aggregate Bayesian evidence can be misleading when fill/cross accuracy is poor or unmeasured. An experienced player should advance quickly because the solve is both fast and accurate, not merely because the timer is short.

**Guardrails:** Weight fill and cross accuracy by the number of corresponding actions. Keep the 90% threshold provisional pending real human calibration. A failed accuracy gate disables both multi-size grid jumps and automatic tempo candidate-percentile boosts. It does not penalise slow players or block ordinary steady progression.


## D-043: One-time cold-start placement, not permanent difficulty modes

**Decision:** On a genuinely new journey only, offer starting grids 5×5, 7×7, 8×8 or 10×10. The choice is stored as a temporary placement prior. It must not become an Easy/Normal/Hard mode or a persistent grid lock. Existing journeys skip the dialog. Learning-only reset carries the current grid; full-game reset asks again.

**Reason:** A player with no local history cannot be confidently classified by the Bayesian model. Forcing an experienced player to clear many 5×5 boards creates unnecessary friction, while starting every newcomer at 10×10 would be unfriendly. A single starting-point estimate solves the cold-start problem while observed play quickly takes over.

**Guardrails:** Keep the stored Bayesian posterior unchanged. Use the self-assessment only for first-board size and initial candidate-generation strength. After the first completed puzzle, ignore the self-report and use actual outcome evidence. The user must be able to choose a gentle start; returning profiles must never be interrupted by the dialog.

## D-044: Per-size engine-relative difficulty calibration

**Decision:** Maintain a deterministic reference distribution of solver reasoning scores separately for each grid size. Map a candidate's score to an engine-relative percentile and use this for candidate ranking before pattern/clue novelty tie-breakers.

**Reason:** A raw reasoning score can have different ranges across grid sizes. Comparing it against a per-size distribution provides a reproducible normalisation and improves candidate targeting without conflating board area and logical work.

**Guardrails:** Label this as engine-relative only. It is not human difficulty calibration. Keep the deterministic seed list, all sample records, regeneration script and validator in the archive. The reference must be rebuilt when the solver scoring semantics change. Never describe synthetic calibration as measured human skill.


## D-045: Independent differential oracle for solver correctness

**Decision:** Keep a separate row-mask enumerator in the development-only benchmark layer. Use it to independently verify exact uniqueness on deterministic small-grid samples, then compare the production human-logic solver's completed board with the generated solution.

**Reason:** Tests that rely only on the production uniqueness counter and production solver can share a defect. A second implementation with a different search representation reduces correlated validation risk and gives a reproducible regression gate.

**Guardrails:** The oracle must not import production solver/uniqueness helpers. Keep the sample bounded to 5×5–7×7 until larger-grid runtime is measured. Report sample scope and runtime separately. Passing this test is not a universal proof and is not human-difficulty calibration.


## D-044: Neutral 7×7 natural cold start; no self-placement

**Status:** Current. Supersedes the earlier starting-size decisions in D-003 and D-043 for new journeys.

**Decision:** A genuinely new or reset journey starts immediately on a neutral 7×7 puzzle. Do not ask the player to choose a starting size, experience level or difficulty. The first puzzle is an observation point, not a permanent assignment. Returning players resume their saved board.

**Reason:** The product motto is to infer ability from actual play rather than ask players to classify themselves. A neutral mid-small board avoids forcing experienced players through a long tiny-grid ladder while remaining approachable to newcomers.

**Guardrails:** Keep grid size independent from logical reasoning difficulty. Use completed-play evidence to adapt subsequent puzzles; fast progression requires accuracy, and slow time is never a penalty. Synthetic cold-start benchmarks are controller tests, not evidence of real-world novice/expert recognition. Preserve legacy active-puzzle restoration and migrate obsolete v1.6 self-placement metadata without carrying the old prompt forward.


## D-046: Bounded solver work must expose exhaustion without claiming contradiction

**Status:** Current.

**Decision:** Preserve the established solver `status` values for compatibility, and add `stopReason` plus `proofBudgetExhausted` metadata. A stalled run that reaches a configured proof budget must identify that limit explicitly. It must remain a stall, never a contradiction.

**Reason:** A proof search that did not finish has not disproved a candidate. Diagnostics, generator decisions and future difficulty analysis need to distinguish “no enabled deduction exists” from “the enabled proof budget ran out.”

**Guardrails:** Only a fully established contradiction may reject a tested state. Unvisited candidates remain viable. Keep the additional fields diagnostic and do not change player-facing behavior or save formats in this release.

## D-047: Expand independent exact-oracle coverage incrementally

**Status:** Initial 8×8–10×10 stage completed in v1.9.0; scope extended by D-048.

**Decision:** Extend the independent row-mask oracle to 8×8–10×10 using deterministic generated cases and a 2,000,000 DFS-node cap per case. A cap-exhausted search is incomplete and cannot be counted as a uniqueness result.

**Reason:** The earlier independent sample stopped at 7×7. Measurements showed the selected 8×8–10×10 cases fit comfortably within a bounded node budget, allowing larger-grid cross-checks without an unbounded worst-case test.

**Guardrails:** The oracle remains separate from production solver and uniqueness helpers. Keep runtime and sample count visible. Do not generalise the initial result to all puzzles, 11×11–15×15 or human difficulty.


## D-048: Extend bounded independent oracle coverage through 15×15

**Status:** Current.

**Decision:** Keep the independent row-mask oracle test/benchmark-only and expand the deterministic differential sample to all supported grid sizes. Retain 20 cases per size for 5×5–7×7, 12 per size for 8×8–10×10 and add six per size for 11×11–15×15. Use a 2,000,000 DFS-node cap per case through 10×10 and 5,000,000 nodes at 11×11–15×15.

**Reason:** The earlier oracle stopped at 10×10. Measured experiments on the deterministic larger-grid sample fit within a bounded test budget, allowing coverage of the complete supported dimension range.

**Guardrails:** Only a completed independent search returning exactly one solution counts as a uniqueness check. Budget exhaustion fails the test. This is bounded sample evidence, not a universal proof or human-difficulty study.

## D-049: Adversarial low-budget solver soundness regressions

**Status:** Current.

**Decision:** Exercise every bounded proof family under low budgets against known-valid generated puzzles. Check that the solver never returns contradiction for those fixtures and that every committed cell agrees with the known solution.

**Reason:** A bounded solver must distinguish lack of proof budget from proof of impossibility. Tests should target the exact failure mode rather than only assert that diagnostics were set.

**Guardrails:** Cover ordinary line deductions, single-cell contradiction probes, forcing pairs, line-pattern proofs, paired-line checks and combined budgets at multiple grid sizes. This finite regression sweep is not a formal soundness proof for all clue sets or all proof paths.

## D-050: Separate process performance evidence from device performance claims

**Status:** Current.

**Decision:** Add a repeatable Node stress benchmark for experienced-profile 15×15 candidate batches. Record latency distributions plus heap-used, post-GC retained-heap, external-memory and RSS deltas.

**Reason:** Previous generation timings did not measure memory. A repeatable process-level diagnostic can reveal gross allocation or retention regressions before representative device testing is available.

**Guardrails:** Explicitly label Node measurements as development-host observations. They are not browser heap peaks, Android memory data or proof of low-end-device suitability. Keep physical-device QA as an outstanding release validation item.


## D-045: Randomized known-solution proof-soundness checks

**Decision:** Add deterministic randomized property tests that derive clues from known binary solutions, reveal a subset of correct cells, and assert that bounded solver deductions preserve all known values and never commit values that disagree with the known completion.

**Reason:** Independent uniqueness samples and hand-picked adversarial fixtures are valuable but sparse. A broad, reproducible set of partial-board states can probe the soundness of the combined reasoning paths without pretending to prove all possible cases.

**Guardrail:** A safely stalled result is acceptable. The test does not require every puzzle to be solved, does not establish uniqueness and is not human-difficulty calibration. Keep targeted hand-reviewed fixtures for techniques that random generation does not naturally exercise, including forcing-pair proofs.


## D-051: Expand expert candidate-pool width only in background preloading

**Status:** Current; introduced in v1.12.0 and subject to real-device and player validation.

**Decision:** Use five candidates for background preload only when the local model has sufficiently strong mastery or technique-specific evidence. Retain three candidates for profiles without that evidence and always retain three candidates in the synchronous foreground fallback.

**Reason:** Paired deterministic 15×15 experiments showed that a wider candidate pool can increase the chance that the selected puzzle's validated solver trace includes an advanced technique. Keeping the expansion in the Worker path avoids enlarging the foreground fallback when background generation is unavailable.

**Guardrails:** Include candidate count in preload identity. Keep generation attempts bounded. Measure latency and generator success rates. Do not call engine trace coverage human difficulty, and do not assume extra background work is harmless on low-end devices. Revisit thresholds using real-player and physical-device evidence.


## D-052: Bounded three-line consistency for advanced reasoning

**Status:** Current; introduced in v1.13.0.

**Decision:** Add a three-line consistency pass that evaluates complete tuples of three row or column candidate patterns against every perpendicular line domain. Remove candidate patterns only after the entire tuple product for that triple has been checked and viable tuples are known.

**Reason:** Pairwise consistency can leave some higher-order combinations unresolved. A three-line constraint can expose contradictions or shared cell values that are invisible to individual line overlap and pairwise line support.

**Guardrails:** Skip primary domains above eight patterns. Start a triple only when its complete worst-case crossing-check count fits the remaining 0–50,000 budget. Never prune a triple after a partial scan. Add a technique-specific Bayesian readiness posterior in schema 10. Enable it only in background Worker generation for sufficiently evidenced profiles; the synchronous foreground fallback sets the budget to zero. Validate against known-solution partial boards and an independent hand-reviewed fixture. These tests are sampled evidence, not a formal proof or human difficulty calibration.


## D-053: Bounded four-line consistency for expert reasoning

**Status:** Current; introduced in v1.14.0.

**Decision:** Add a four-line consistency pass over complete quadruples of row or column candidate patterns. A tuple survives only when every perpendicular clue domain has at least one candidate supporting all four crossing states.

**Reason:** The v1.13 solver could stall on a concrete 11×11 partial state where four-line consistency forced two additional cells after removing six candidate patterns. This demonstrates a specific higher-order deduction unavailable to the existing three-line pass.

**Guardrails:** Skip primary domains above seven patterns. Start a quadruple only when its full worst-case crossing-check count fits the remaining 0–50,000 budget; never prune an incomplete quadruple. Add a four-line-specific Bayesian readiness posterior in schema 11. Open a 50,000-check sampling window at mastery ≥0.90 and keep it open until two completed-puzzle observations exist. After that, sustained exposure requires readiness ≥0.86; low-readiness re-probes are capped at 5,000 checks and require mastery ≥0.96. Enable only in background Worker generation; synchronous foreground budget is zero. Validate the fixture by independently rejecting opposite cell values with an exact row-mask DFS, and add randomized known-solution soundness checks. These checks are sampled evidence, not a formal proof or human difficulty calibration.


## D-054: Isolate and report four-line propagation axes for proof assurance

**Status:** Current; introduced in v1.15.0.

**Decision:** Keep four-line reasoning enabled across both primary axes in production, but report row-primary and column-primary checks/removals separately. Add a diagnostic-only `fourLineAxisFilter` so tests can run either primary axis independently.

**Reason:** The v1.14.0 11×11 fixture's forced cells were generated by column-primary consistency, but the earlier aggregate trace did not expose that distinction. Isolating each path makes axis-specific regressions detectable and allows propagation-cycle and budget behavior to be tested without changing the normal app path.

**Guardrails:** Default the filter to `both`; do not expose it as a player setting. Keep the existing 0–50,000 all-or-nothing tuple budget. Every tuple group must fit its complete worst-case crossing work before it begins. Independent exact-oracle checks must reject the opposite forced values. The tests are bounded evidence, not a formal proof or human-difficulty calibration.

## D-055: Bounded five-line consistency for advanced reasoning

**Status:** Current; introduced in v1.16.0.

**Decision:** Add a five-line consistency pass over complete quintuples of row or column candidate patterns. A tuple is viable only if every perpendicular clue domain contains at least one legal candidate supporting all five crossing states.

**Reason:** A deterministic 8×8 partial board stalls with existing three-/four-line reasoning. A column-primary quintuple across columns 1, 2, 3, 4 and 7 has domain sizes 2, 4, 7, 4 and 3; the complete tuple product × eight crossings is 5,376. The production pass forces two additional cells within a 6,000-check budget. An independent row-mask exact oracle confirms exactly one solution and rejects both opposite cell assumptions with completed searches.

**Guardrails:** Limit each primary domain to seven candidate patterns. Start a quintuple only when the full product of all five domain sizes multiplied by the perpendicular-line count fits the remaining 0–50,000 budget. Never prune after a partial scan. A group that cannot fit is skipped; proof-budget exhaustion must never be labelled contradiction. Add a five-line-specific Bayesian readiness posterior in schema 12. Introductory exposure requires mastery ≥0.97 and at least two four-line observations at readiness ≥0.88; keep the first two five-line exposures at 6,000 checks. Sustained work requires five-line readiness ≥0.90; a 1,500-check re-probe is allowed only at mastery ≥0.995, and no budget exceeds 50,000. Enable only in background Worker generation; synchronous foreground and standalone analysis budgets are zero. Validate with exact independent uniqueness, opposite-value searches, axis isolation, budget boundaries and known-solution randomized checks. These are bounded samples, not a formal proof or human-difficulty calibration.



## D-056: Verify both five-line primary axes and expose batch-level proof work

**Status:** Current; introduced in v1.17.0.

**Decision:** Keep five-line consistency enabled across both row-primary and column-primary paths, and retain explicit independent fixtures for each axis. Add immutable per-candidate Worker-preload diagnostics for checks, pattern removals, engine score, engine-relative percentile and selected status, plus batch totals.

**Reason:** The v1.16 fixture demonstrated only a column-primary five-line deduction. Its transpose gives a separately isolated row-primary proof on an independently unique puzzle. Candidate-level counters also reveal expensive work spent on candidates that were not selected; selected-only counters could hide that cost.

**Guardrails:** The row fixture must have completed independent uniqueness and opposite-value searches. Do not infer general puzzle difficulty from one transpose pair. Per-candidate metrics are diagnostic only and must not alter candidate ranking or become player-facing skill claims. Keep the five-line proof budget all-or-nothing and Worker-only; foreground and standalone analysis budgets remain zero. Label Node shared-core measurements accurately and keep Android/browser Worker QA outstanding.


## D-057: Share monotonic candidate domains across advanced reasoning stages

**Status:** Current; introduced in v1.18.0.

**Decision:** Keep one solver-invocation-scoped set of row and column line-pattern domains shared by three-line, four-line, five-line and paired-line consistency. Retain only candidates removed by complete, budget-valid proofs. Filter the shared domains when proven board cells are added, derive cell consensus only from complete remaining domains, and rerun the ordered reasoning ladder when domains shrink without immediately forcing cells.

**Reason:** Before v1.18, each advanced pass reconstructed its candidate domains from the board. A sound pattern elimination that did not yet force a cell could be discarded before the next reasoning pass, preventing separate techniques from cooperating. The shared-domain fixtures show both previously five-line-dependent 8×8 examples can be solved from blank using combined three-/four-line propagation with five-line work disabled.

**Guardrails:** Shared domains are scoped to one solver invocation; hypothetical probes own independent domains and cannot leak assumptions. Domains may only shrink. No candidate is removed from an incomplete tuple group or after proof-budget exhaustion. Empty domains and conflicting row/column consensus remain contradictions. The board is updated only from values shared by every remaining pattern. Preserve the existing per-technique budgets and Worker-only gates; do not add six-line or higher tiers without a reproducible unique fixture and measured benefit. Keep counters diagnostic, not player-facing difficulty claims. Validate with exact uniqueness fixtures, opposite-value checks, randomized known-solution partial boards, budget boundaries and fresh-extraction regression tests. Schema 12 and progress key v6 remain unchanged.


## D-058: Add evidence-gated grouped-band consistency

**Status:** Current; introduced in v1.19.0.

**Decision:** Add a bounded whole-band join that evaluates pairs of complete row or column bands together. Each candidate assignment must have at least one supporting pattern in every perpendicular clue domain. The default scheduler caps bands at five lines and uses 5+3+3 for 11, 5+4+3 for 12, 5+5+3 for 13, 5+5+4 for 14 and 5+5+5 for 15.

**Reason:** The previous line-count consistency stages can leave useful compatibility information undiscovered across complete bands. Targeted 11×11 and 15×15 partial-board fixtures show additional sound deductions beyond the existing reasoning budget. The matched 220-case random benchmark shows grouped pruning is rare (2/220), so the feature is treated as a specialist tool, not a general speed or solving-rate improvement.

**Guardrails:** Enumerate only complete Cartesian products whose worst-case crossing work fits the remaining 0–50,000 budget. Never prune from a partial scan. Keep group pairs coupled through the same row/column candidate domains; they are not independent mini-puzzles. Treat pairwise support as a necessary-consistency filter, not a complete global CSP solution. Require mastery ≥0.995 and at least two five-line observations at readiness ≥0.92 before the first 5,000-check Worker exposure. Subsequent work depends on its own posterior; cap at 50,000. Foreground fallback and standalone analysis budgets remain zero. Keep player-model schema 12 and progress key v6; older schema-12 saves gain a neutral default posterior. Preserve tests that compare every commitment against known solutions, and retain the caveat that randomized samples are not formal proofs or human difficulty calibration.
