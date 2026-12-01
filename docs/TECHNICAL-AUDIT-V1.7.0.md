# NonoDream v1.7.0 source audit

**Audit basis:** the complete `NonoDream-v1.7.0-Development.zip` archive, extracted and inspected before changes. This audit describes source behavior, not product assumptions. Baseline verification was run in Node.js v22.16.0 before v1.8.0 changes.

## Executive assessment

v1.7.0 is a substantial, coherent offline-first game rather than a thin puzzle demo. It already has a deterministic seeded generator, exact uniqueness validation, a bounded human-logic solver, per-size engine-relative difficulty ranking, solution/clue diversity, a local Bayesian player model, accuracy-gated progression, active foreground timing, save migrations, Worker preloading, and a PWA shell. The existing baseline passed **122/122 automated tests**, the JavaScript syntax check, and the complete `npm run bench:all` suite.

The largest remaining risks are not missing UI features. They are validation independence at larger grid sizes, the gap between engine-estimated and human-perceived difficulty, the limited speed of cold-start skill recognition, proof-budget edge cases, and the lack of physical mobile/browser QA.

## What currently works

- **Core Nonogram:** conventional row/column clues and filled/crossed/unknown cell interaction; no image-import or image-recognition path was found.
- **Supported sizes:** generator and layout support square 5×5 through 15×15 grids.
- **Generation:** deterministic seeded generation; cheap density/shape filters; exact uniqueness check; bounded human-logic validation; candidate ranking; solution-pattern and clue-rhythm novelty.
- **Reasoning:** single-line pattern and overlap deductions, single-cell contradiction proofs, two-cell forcing, line-pattern contradiction proofs with nested depth capped at two, and paired-line consistency.
- **Adaptive model:** local Beta-Bernoulli overall posterior and technique-specific readiness estimates. Evidence is only added on first-time completion. Fill and cross accuracy are separate; speed is a positive-only accelerator gated by accuracy and quality.
- **Progression:** grid size and logic target are separate. `About right` can hold a preferred grid size; struggling evidence generally holds size and eases logic rather than shrinking the board.
- **Cold start:** no experience-selection UI remains. A new player enters directly on 7×7. Existing saved puzzles and histories have migration/restore coverage.
- **Active time:** uses a monotonic clock when available and pauses on blur, hidden-page, pagehide and freeze lifecycle events; periodic save captures active elapsed time.
- **Offline and mobile foundations:** Worker preloading has a foreground fallback; service-worker cache naming and shell asset integrity are tested; layout tests cover responsive geometry and the intentional no-pinch board contract.
- **Baseline tests:** 122 tests passed before this run's added independent-oracle test.

## Incomplete or technically weak

1. **Cold-start recognition is necessarily delayed.** The first puzzle is a fixed neutral 7×7 probe. The benchmark reports target percentile 0.173 and zero contradiction/pair budgets for an unclassified player. The model cannot distinguish an expert from a novice before observing behavior. After the first completion, fast accurate play can unlock the synthetic fast lane, but the first board itself is deliberately gentle.
2. **Technique readiness is indirect.** The Bayesian model receives technique exposure from the engine's validated solver trace. That describes the techniques the engine used to solve the puzzle, not the exact reasoning path the person used. The code/documentation appropriately calls these readiness estimates, but they are not direct observation of human thought.
3. **Difficulty is engine-relative only.** The 440-record reference has 40 generated puzzles per size. It maps solver reasoning scores to within-size percentiles, but no representative human rating/solve-time dataset exists. Candidate percentile is a ranking signal, not a human difficulty guarantee.
4. **Independent correctness coverage was missing.** Most tests reused the production solver and uniqueness functions. A defect shared by those functions could evade correlated tests. v1.8.0 addresses part of this with a separate exact small-grid oracle, but larger sizes remain open.
5. **Proof search is deliberately bounded.** Nested line-pattern depth is capped at two; probe/check budgets are finite. A budget-exhausted search must remain a stall/unknown result, never a proof of contradiction. This needs broader adversarial tests across all proof types and budget boundaries.
6. **Generator diversity evidence is bounded.** The current diversity runs cover sequential samples and short histories; they do not prove broad long-run variety or eliminate all perceptually similar boards.
7. **Mobile performance is not established.** Node/Linux benchmarks show fast common cases, but 15×15 clue-diversity selection reached roughly 404 ms in the v1.7 benchmark output. This is not a mobile-device measurement, and worst-case worker/main-thread memory and responsiveness have not been measured on representative Android devices.
8. **Physical-device QA remains outstanding.** The archive has responsive layout and lifecycle tests, but no evidence of a completed Android browser/PWA matrix, real offline relaunch test, service-worker upgrade test on device, or cross-browser touch session.
9. **Telemetry has useful but imperfect proxies.** Cell mutation counters record attempts; undo and restart are separately tracked; hints are separately counted. They are not a complete model of deliberation or all interaction sequences. Timing is foreground active time, not total wall time.

## What limits logical challenge today

- The generator can only emit puzzles that the configured bounded solver can validate. This is intentional correctness protection, but it caps the difficulty ceiling.
- Technique budgets depend on overall mastery and technique-specific readiness. Since readiness observations are inferred from the engine trace, advanced techniques are introduced cautiously.
- Nested proof depth is fixed at two. Paired-line checks and contradiction probes have explicit budgets.
- Candidate batches are small (default three, maximum five). Percentile targeting therefore ranks a small sample, not a dense difficulty continuum.
- The calibration corpus is only 40 samples per size. Its tails are noisy and engine-version-specific.
- A puzzle can be logically advanced for this solver without being equally difficult for a human, and vice versa.

## What limits adaptation speed

- The cold-start model begins at mastery 0.30 and the first board is fixed at 7×7.
- The global posterior updates on first-time completion, not partial play. This avoids overreacting to abandoned puzzles but delays recognition.
- Technique readiness only updates for techniques present in the engine's solution trace and uses deliberately small weights.
- Speed only accelerates when measured fill/cross accuracy is at least 90%; slow or untimed play is not penalized. This is a sound safety gate but means players without enough classified actions do not enter the fast lane.
- The controller looks at only the latest four completed outcomes for its pace/quality profile.

## Baseline measured evidence (v1.7.0)

- `npm test`: **122 passed, 0 failed**.
- `npm run check`: passed.
- `npm run bench:all`: completed successfully.
- Reasoning regression fixtures: **6/6 passed**.
- Fixed reference corpus: **55/55** independently revalidated by the existing production checks.
- Sequential solution diversity: **132/132** generated, no exact or near-repeat violations in that run.
- Clue diversity: **99/99** selections generated, no generation failures.
- Nested proof fixture: depth one stalled; depth two solved, using a mean of 10 nested probes across 40 repetitions.
- Synthetic progression: **7/7** controller assertions passed.
- Engine-relative calibration: **440 samples**, 40 at each size, zero failures.
- Cold start: immediate 7×7; first completion transitions to measured Bayesian evidence.
- Synthetic personas are diagnostics only. These figures are not human playtest results.

## Prioritised next work

1. **Correctness assurance:** expand independent differential validation from 5×5–7×7 to 8×8–10×10 with strict runtime limits, then add targeted 11×11–15×15 fixtures. Keep independent code separate from production helpers.
2. **Proof soundness:** add adversarial tests for single-cell, pair, line-pattern, nested and paired-line proofs. Test every budget at zero, one, exhausted and sufficient limits. Confirm no untested branch is ever treated as disproven.
3. **Cold-start research:** use controlled, privacy-preserving human playtests to measure how quickly first-completion signals separate novice, careful, fast-accurate and fast-inaccurate behavior. Do not tune priors solely from synthetic personas.
4. **Performance:** instrument generation, solver, candidate ranking and Worker messaging separately; measure worst-case latency and memory on representative low/mid-range Android devices.
5. **Lifecycle/PWA:** validate hide/resume, app termination, restoration, offline cold launch, service-worker update and stale-cache cleanup on physical devices and multiple browsers.
6. **Calibration:** collect explicit human difficulty feedback only under a separately reviewed consent/privacy plan; recalibrate the 440-sample engine reference only when solver scoring semantics change.

## v1.8.0 action taken

The highest-value immediate engineering action was to reduce correlated solver-test risk without changing player-facing behavior. v1.8.0 adds a separate row-mask exact oracle and 60 deterministic differential cases across 5×5, 6×6 and 7×7. The oracle verifies exact uniqueness independently, then the production logical solver must return the generated solution exactly. This is a bounded validation improvement, not a universal proof or a human-difficulty improvement.
