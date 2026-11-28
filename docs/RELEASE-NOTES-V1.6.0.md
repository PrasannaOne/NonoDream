# NonoDream v1.6.0 · Cold-Start Placement & Engine-Relative Difficulty

## Why this release exists

The v1.5 progression system could accelerate an already-known player after observing successful play, but every genuinely new installation still started at 5×5. A skilled player had no way to tell NonoDream where to begin. Separately, candidate scores were compared as raw solver scores without a reference distribution per grid size. v1.6.0 addresses both gaps while preserving fully adaptive progression.

## One-time starting-point placement

A fresh journey is offered four starting points:

| Choice | First grid | Temporary generation prior |
|---|---:|---:|
| New to Nonograms | 5×5 | 0.30 |
| Choose for me | 7×7 | 0.40 |
| Know the basics | 8×8 | 0.56 |
| Experienced | 10×10 | 0.72 |

These are not difficulty modes and do not lock a player to a size. They only choose the first board and a temporary candidate-selection prior. The actual Beta-Bernoulli posterior remains unchanged. Once the first puzzle is completed, the temporary prior is ignored and observed fill/cross accuracy, hints, mistakes, undo, active time and subsequent difficulty feedback take control.

Returning journeys skip the dialog. Learning-only reset carries forward the current grid size. Full-game reset returns to the one-time placement screen.

## Engine-relative difficulty calibration

A deterministic offline benchmark generated 40 valid unique human-logic-solvable puzzles at each size from 5×5 to 15×15: **440 total, zero failures**. The reasoning scores were collected by the same solver version, and p05–p95 distributions were embedded in `web-port/difficulty-calibration.js`.

The analyser now emits an engine-relative percentile. Candidate batches are ordered by percentile, then by solution-pattern novelty and clue-rhythm novelty. This makes percentile comparisons meaningful within each grid size and provides a reproducible reference for the current engine.

**This is not human calibration.** The percentile says where a puzzle sits relative to the current engine's generated reference set. It does not establish how difficult real people find it. The report and raw calibration data are included.

## Verification

- Automated tests: **123/123 passed**. Exact transcript: `benchmarks/TEST-RUN-V1.6.0-2026-11-22.md`.
- Cold-start placements: 4/4 synthetic scenarios.
- Calibration reference: 440/440 generated puzzles, all 11 grid sizes, zero failures.
- Percentile checks: monotonic maps and p50 anchors validated at each size.
- Package includes a reproducible calibration generator and a validation command. Reproduction completed: 440/440 puzzles, 40 at each size, zero failures.
- `npm run check` passed; the complete `npm run bench:all` suite passed. See `benchmarks/RAW-RUN-V1.6.0-2026-11-22.md` and `benchmarks/RELEASE-BENCHMARKS-V1.6.0.md`.
- Existing PWA, board gestures, offline cache, puzzle history and save migration remain covered by tests.

## Files added or changed

- `web-port/cold-start.js`
- `web-port/difficulty-calibration.js`
- `benchmarks/cold-start-difficulty-calibration-v1.6.0.json`
- `benchmarks/generate-difficulty-calibration.js`
- `benchmarks/difficulty-calibration-benchmark.js`
- `benchmarks/cold-start-benchmark.js`
- `tests/cold-start.test.js`
- `tests/difficulty-calibration.test.js`

## Compatibility

Player model schema moves from v7 to v8. All prior posterior values, outcome history, ratings and technique estimates are retained. Existing players with a recorded outcome do not see the cold-start dialog. The progress storage key remains v6. Service-worker shell is v16.
