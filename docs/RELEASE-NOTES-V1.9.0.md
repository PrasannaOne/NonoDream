# NonoDream v1.9.0 · Solver Assurance & Proof-Budget Hardening

**Date:** 2026-11-22  
**Progress key:** `prasannaone.nonodream.progress.v6` (unchanged)  
**Player-model schema:** 9 (unchanged)  
**Service-worker shell:** `prasannaone-nonodream-shell-v18`

## What changed

### Independent exact-oracle extension

The development-only independent row-mask oracle now validates 96 deterministic generated puzzles across 5×5 through 10×10:

- 20 cases each at 5×5, 6×6 and 7×7 (the prior v1.8 sample).
- 12 cases each at 8×8, 9×9 and 10×10 (36 new cases).
- Every case requires an independently enumerated exact solution count of one and production logical-solver agreement with the generated solution.
- Each oracle case has a 2,000,000 DFS-node cap. A cap hit is returned as `exhausted: true`, `complete: false`; it is not accepted as a uniqueness proof.

### Explicit proof-budget stop diagnostics

The production solver retains its existing `status` values to avoid breaking callers. It now also returns:

- `stopReason`: `invalid-input`, `proven-contradiction`, `all-cells-proven`, `no-available-deduction` or `proof-budget-exhausted`.
- `proofBudgetExhausted`: true only when the solver stalls after reaching an enabled proof budget.

A bounded-out run remains `status: stalled`. Untested candidates remain viable. This is diagnostic metadata only; no player-facing gameplay or save format changed.

## Verification results

- Automated tests: **127/127 passed**.
- JavaScript syntax check: passed.
- Complete `npm run bench:all`: passed.
- Human-reasoning fixtures: 6/6 passed.
- Paired-line consistency: unique solution retained; 79 pair checks; 16 patterns removed; reconstructed solution correct.
- Reference corpus: 55/55 passed.
- Solution-pattern diversity: 132/132 generated; zero exact or near-repeat violations.
- Clue diversity: 99/99 generated; zero generation failures.
- Synthetic progression: 7/7 assertions passed.
- Difficulty calibration: 440/440 reference samples; all 11 per-size distributions valid and monotonic.
- Independent oracle: **96/96 passed**, 47,207 total DFS nodes, 282.22 ms total oracle time in the full-suite run; the final isolated rerun took 288.62 ms with a 16.98 ms maximum case, 8.93 ms total production-solver time in the captured run.
- Persona simulation completed; synthetic only, not human research.

## Performance observations and limitations

The captured Node v22.16.0 Linux x64 generation benchmark reports an experienced-profile 15×15 mean of 326.52 ms and maximum of 561.31 ms across three samples. This is a development-host observation, not a mobile performance guarantee. Clue-diversity candidate batches on 15×15 also reached 544.856 ms in the same environment. Low-end Android profiling and memory measurement remain outstanding.

The oracle is independent of the production solver and uniqueness counter, but the 96-case sample is bounded. It does not prove all puzzles, all supported grid sizes or human-perceived difficulty. 11×11–15×15 remain outside the independent exact-oracle sample. Human playtesting and physical-device/browser QA have not been performed.

## Compatibility

- Progress storage key remains v6.
- Player-model schema remains 9.
- No save migration is required.
- Service-worker shell advances from v17 to v18 to refresh the changed runtime engine asset.
- No UI, onboarding, settings, grid progression or board gesture behavior changed.

## Reproducibility

Run `npm test`, `npm run check` and `npm run bench:all`. The complete transcripts are included in `benchmarks/`.
