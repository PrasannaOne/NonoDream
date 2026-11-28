# NonoDream v0.8.0 release notes · Journey Diversity

## Purpose

The seventh milestone improved progress evidence and validated all supported grid sizes. The v0.8.0 milestone adds a memory of recent filled-cell solution patterns, not merely exact puzzle fingerprints, so a long adaptive journey is less likely to show the same binary grid again in a different orientation or a nearly identical form.

## Player-facing result

- A completed puzzle is remembered in a compact solution-pattern history window.
- A rotated or mirrored version of a recent puzzle is treated as the same solution pattern.
- On grids 8×8 and larger, extremely close lookalikes are also filtered.
- The memory is local to the device and bounded to the latest 32 solution-pattern signatures.
- The current puzzle is included in the upcoming puzzle's exclusion history before the player completes it, so the next puzzle can be prepared safely in the background.
- Older save files load with an empty solution-pattern history window and keep their existing journey, points, current board, completion history and Bayesian profile.

## Technical changes

### Visual signatures

`web-port/puzzle-diversity.js` validates square boolean solution matrices from 5×5 through 15×15. It creates all eight orientation transforms (four rotations, each with and without a horizontal reflection), then stores the lexicographically smallest row-major bitmap as the canonical signature. The signature format is `size:bits`.

### Near-repeat detection

For signatures of equal size, the detector computes the minimum Hamming distance between the candidate's eight transformed bitmaps and the remembered canonical bitmap. Different grid sizes are not compared. Exact symmetry-equivalent solution grids are rejected at every size. Near-identical solution grids are rejected only for sizes 8–15 using `max(2, floor(size² × 0.04))` differing cells as the inclusive rejection threshold.

### Generator integration

The generator checks recent fingerprints and solution-pattern signatures before invoking the expensive reasoning and uniqueness validation steps. Within a candidate batch, accepted signatures are added to that batch's exclusion set, so the batch itself does not waste slots on solution-pattern repeats. The candidate's pattern novelty is measured independently from difficulty. Difficulty remains the primary ranking key; novelty is only a tie-breaker when provisional difficulty scores match.

### Persistence and preloading

`progress.js` persists at most 32 valid, unique solution-pattern signatures. The field is optional during migration, so v0.7 and older saves remain loadable. `app.js` includes the active puzzle in the upcoming worker plan, `puzzle-preloader.js` includes the signatures in the deterministic plan key, and `puzzle-preload-core.js` passes the same history to the worker-side generator. A stale preloaded result with a different history has a different plan key and cannot be taken as current.

## Files changed

- Added `web-port/puzzle-diversity.js`.
- Updated `web-port/puzzle-engine.js`, `adaptive-generator.js`, `progress.js`, `app.js`, `puzzle-preloader.js` and `puzzle-preload-core.js`.
- Updated `service-worker.js` to shell cache v8 and precache the new module.
- Added `tests/puzzle-diversity.test.js` and extended progress, preload and release-integrity tests.
- Added `benchmarks/diversity-benchmark.js` and its measured report.
- Updated README, changelog, architecture, decisions, check map and version marker.

## Validation

- 132 sequential puzzles generated across all 11 supported grid sizes.
- 12 puzzles per size; recent-history window of 32.
- 0 generation failures, 0 exact repeats and 0 near-repeat violations in this diagnostic run.
- Exact solution uniqueness and the current enabled logic validator are still required for every accepted candidate.
- Full automated test suite: 58/58 passing.
- `npm run check` syntax checks pass.
- `npm run simulate` completes for the four synthetic personas.
- The release ZIP is independently extracted and retested before delivery.

## Known limits

This is binary filled-cell-pattern similarity only. It does not analyse the subject or meaning of a grid. The distance threshold is intentionally narrow, and the history only spans the most recent 32 puzzles. Real-player variety feedback remains a future calibration task. No player data is uploaded.
