# NonoDream v1.6.0 · Release benchmark summary

Date: 2026-11-22 · Node.js v22.16.0 · Linux x64

## Test and build verification

- Automated tests: **123/123 passed**.
- JavaScript syntax check: passed across `web-port/`, `tests/`, `benchmarks/`, `simulations/` and `service-worker.js`.
- Full `npm run bench:all`: completed successfully.
- Calibration generator was run twice independently. All 440 seeded solution scores, per-seed solver traces and quantiles matched exactly; runtime and timestamp metadata varied as expected.

## Cold-start placement

| Self-placement | Initial grid | Generation-only prior | Candidate target percentile |
|---|---:|---:|---:|
| New | 5×5 | 0.30 | 0.173 |
| Surprise | 7×7 | 0.40 | 0.318 |
| Familiar | 8×8 | 0.56 | 0.551 |
| Experienced | 10×10 | 0.72 | 0.784 |

**4/4** starting choices select their expected size. The stored Bayesian posterior remains at 0.30 before the first completed puzzle, then generation uses the observed posterior. These are programmed starting priors, not measured user skill.

## Engine-relative calibration

- 440 accepted puzzles, 40 at each of 11 grid sizes from 5×5 through 15×15.
- Zero generation failures; each accepted sample is uniquely solvable and solved by the currently enabled deterministic human-logic pipeline.
- Per-size percentile maps are monotonic; reference p50 anchors map to 0.50.
- The calibration is **engine-relative, not human-calibrated**. It measures this solver's own reasoning workload distribution.

## Full-grid generation benchmark

The benchmark ran 3 adaptive batches for each combination of 11 grid sizes and 3 synthetic skill profiles. Each batch evaluates 3 candidates: **99 batches and 297 candidate validations**, with zero generation failures in this run.

| Profile | 15×15 mean batch time | 15×15 P90 | 15×15 max |
|---|---:|---:|---:|
| New player | 35.36 ms | 52.71 ms | 52.71 ms |
| Careful learner | 50.79 ms | 69.19 ms | 69.19 ms |
| Experienced | 229.13 ms | 401.21 ms | 401.21 ms |

An experienced generation batch invokes more bounded reasoning, so it costs more. These are three-sample Node desktop diagnostics, not Android or browser performance guarantees.

## Other validation

| Area | Result |
|---|---:|
| Human-reasoning fixtures | 6/6 passed |
| Paired-line benchmark | Unique solution reconstructed; baseline stalled; paired-line solver completed after 79 checks and removed 16 unsupported patterns |
| Fixed reference corpus | 55/55 passed |
| Sequential solution-pattern diversity | 132/132 puzzles; zero exact or near-repeat violations; zero failures |
| Cross-size clue-rhythm selections | 99/99 puzzles; zero failures |
| Adaptive progression personas | 7/7 passed |
| Cold-start placements and first-completion transition | 4/4 passed |
| Nested proof fixture | Depth 1 stalled; depth 2 solved. One targeted fixture, not general solver proof |

## Persona simulation snapshot

The full output includes deterministic 60-puzzle journeys for newcomer, patient accurate, fast experienced, hint-dependent and fast-but-inaccurate profiles. The fast experienced profile follows 5×5 → 8×8 → 12×12 → 15×15; the 10×10 specialist controller test holds 10×10 after `About right`; slow play is not punished. Synthetic routes verify code direction only and do not establish that real humans will prefer these settings.

## Limitations and release caveats

1. The starting point is self-reported once. It is only a temporary prior; the first completed puzzle begins replacing it with observed evidence.
2. The 440-puzzle reference is produced by NonoDream's own deterministic solver and current score formula. It must not be called human-calibrated.
3. The technique-readiness profile is inferred from solver-required techniques and gameplay outcomes; it does not directly observe the player's thoughts.
4. The experienced 15×15 batch is materially slower than newcomer generation in this desktop run. Keep the Worker preloader and consider a responsive candidate budget on slower hardware after later testing.
5. Real-device, browser and human difficulty studies remain deferred. No universal device compatibility or world-first claim is made.

Raw output: `RAW-RUN-V1.6.0-2026-11-22.md`. Test transcript: `TEST-RUN-V1.6.0-2026-11-22.md`.
