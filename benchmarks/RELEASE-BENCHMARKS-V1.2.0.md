# NonoDream v1.2.0 release benchmark report

**Environment:** Node.js v22.16.0, Linux x64. These are repeatable local development diagnostics, not phone performance estimates. All profiles are synthetic. They test software behaviour and generation validity, not human puzzle difficulty.

## Automated validation

- `npm run check`: JavaScript syntax checks across application, tests, benchmarks and simulations.
- `npm test`: 83 automated regression tests pass on the final source and clean archive extraction.
- All 11 supported sizes (5×5 through 15×15) are included in seeded generation diagnostics.
- The one-shot challenge nudge is consumed only after the newly generated board has been saved and rendered. Failed generation, saved/in-progress boards and replay do not consume it.

## Full adaptive candidate generation

The benchmark uses 3 samples for each of 3 synthetic profiles and each of 11 grid sizes. Every selection compares 3 candidates. Each candidate is checked for generation validity, uniqueness and completion by the enabled human-logic solver before ranking.

- 99/99 adaptive batches completed.
- 297/297 candidate validations completed.
- 0 candidate rejects in this deterministic sample set.
- 0 generation failures.
- New-player 15×15, 3-candidate batch: mean **35.78 ms**, max 54.50 ms.
- Careful-learner 15×15, 3-candidate batch: mean **42.20 ms**, max 63.58 ms.
- Experienced 15×15, 3-candidate batch: mean **243.10 ms**, median 217.98 ms, P90/max 396.65 ms.

These measurements include generation, uniqueness and logical validation, trace collection, difficulty analysis, diversity comparisons and candidate selection. They are three-sample snapshots, not service-level guarantees.

The complete 33-row table is in [`GENERATION-V1.2.0-ALL-GRIDS.md`](GENERATION-V1.2.0-ALL-GRIDS.md).

## Human-reasoning fixtures

- 5/5 reviewed regression fixtures passed: line consensus, single-cell contradiction, two-cell forcing, line-pattern contradiction and nested line-pattern proof.
- The nested proof benchmark repeats one hand-authored unique 7×7 case 40 times per depth. Depth 1 stalls (mean 0.638 ms); depth 2 solves (mean 0.670 ms). This demonstrates a targeted deduction on that fixture only, not a universal human difficulty ordering.

See [`REASONING-V1.2.0.md`](REASONING-V1.2.0.md) and [`NESTED-LOGIC-V1.2.0.md`](NESTED-LOGIC-V1.2.0.md).

## Diversity diagnostics

- Solution-pattern journey test: 132 puzzles, 12 sequential puzzles at every size from 5×5 to 15×15, with rolling history of 32 signatures. Zero exact repeats, zero near-repeat violations and zero generation failures.
- Clue-rhythm benchmark: 99/99 selected puzzles across all 11 sizes and 3 synthetic profiles. It remains a tertiary tie-breaker only.

See [`DIVERSITY-V1.2.0.md`](DIVERSITY-V1.2.0.md) and [`CLUE-DIVERSITY-V1.2.0.md`](CLUE-DIVERSITY-V1.2.0.md).

## Human-feedback controller diagnostic

The feedback diagnostic verifies bounded candidate-percentile adjustments for newcomers, steady players, experienced profiles and mixed ratings. At least two consistent ratings among the latest three create a pending one-shot grid nudge. The nudge moves one size step in the requested direction and is consumed only after the next new board successfully loads. A single rating affects candidate percentile only; mixed ratings do not force a size change. Subjective ratings never modify Bayesian mastery or technique posteriors.

See [`FEEDBACK-V1.2.0.md`](FEEDBACK-V1.2.0.md).

## Synthetic journey sanity check

Newcomer, careful learner, fast experienced and hint-dependent profiles were simulated. The output is a deterministic controller sanity check, not a proxy for real player research. See [`SIMULATION-V1.2.0.md`](SIMULATION-V1.2.0.md).

## Interpretation and limitations

- Difficulty scoring and feedback weights are provisional; they are not calibrated on a representative human sample.
- Technique readiness is inferred from solver traces and outcome proxies, not directly observed from a player's reasoning.
- Three-sample timing sets are small and machine-specific. Experienced 15×15 batches take longer because they permit more bounded proof work.
- Physical-device and cross-browser QA are intentionally deferred. No universal device-performance claim is made.
- A successful seeded sample does not prove every possible seed/profile will generate without the bounded retry and fallback path.
- Synthetic personas are useful for regression, not replacements for human experience data.

## Reproduction

Run `npm run check`, `npm test` and `npm run bench:all`. The full stdout of the latest all-in-one benchmark run is retained in [`RAW-RUN-V1.2.0-2026-11-22.md`](RAW-RUN-V1.2.0-2026-11-22.md).
