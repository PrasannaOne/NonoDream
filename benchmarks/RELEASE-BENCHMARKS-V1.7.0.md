# NonoDream v1.7.0 release validation

Run date: 2026-11-22. Environment: Node.js runtime in the build container.

## Automated verification

- Automated tests: **122/122 passed**.
- JavaScript syntax check: passed for `web-port`, `tests`, `benchmarks`, `simulations`, and `service-worker.js`.
- Full `npm run bench:all`: completed successfully.
- Natural cold-start benchmark: passed. A new profile selects 7×7 immediately, uses the conservative Bayesian prior, and transitions to measured evidence after its first completed puzzle.
- Engine-relative difficulty corpus: 440 samples, 40 per grid size from 5×5 through 15×15, zero failures; all 11 percentile maps validated.

## Synthetic progression spot-check

| Synthetic profile | First board | First progression observations |
|---|---:|---|
| Newcomer | 7×7 | Holds the grid while the logic stays gentle |
| Patient accurate | 7×7 | 8×8, 9×9, 10×10, then onward steadily |
| Fast experienced | 7×7 | 10×10, 14×14, 15×15 |
| Hint dependent | 7×7 | Holds size while learning stabilises |
| Fast but inaccurate | 7×7 | No speed-only fast lane |

These are deterministic synthetic diagnostics, not real-player research. Engine-relative difficulty is not human-calibrated. Device/browser QA remains outstanding.

Full transcripts: `TEST-RUN-V1.7.0-2026-11-22.md` and `RAW-RUN-V1.7.0-2026-11-22.md`.
