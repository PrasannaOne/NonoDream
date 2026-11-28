# NonoDream v1.4.0 release verification

## Automated checks

- `npm test`: **98/98 passing**.
- `npm run check`: all JavaScript syntax checks passing.
- `npm run bench:all`: completed successfully.
- Human-reasoning fixtures: **6/6 passed**.
- Paired-line regression: baseline stalled; paired-line solver completed the unique fixture and reconstructed the correct solution.
- Reference corpus: all 55 fixed-seed puzzles passed clue, uniqueness and reconstruction checks.
- Adaptive generator sweep: **99/99 candidate batches**, covering 11 sizes (5×5–15×15) and three synthetic profiles; zero generation failures.
- Synthetic persona simulation completed for newcomer, careful learner, fast experienced and hint-dependent profiles.

## 15×15 adaptive generation snapshot

Node.js v22.16.0, linux/x64; three samples per profile, each evaluating three candidates. These figures are desktop diagnostics only.

| Profile | Mean batch time | Maximum sample |
|---|---:|---:|
| New player | 57.95 ms | 93.33 ms |
| Careful learner | 54.00 ms | 80.77 ms |
| Experienced | 312.85 ms | 542.13 ms |

## Foreground-time integrity

Dedicated tests verify monotonic accumulation, exclusion of hidden/background intervals, non-negative deltas, safe migration from legacy wall-clock-only snapshots, active-time persistence and fill/cross telemetry. The app pauses and saves on hidden visibility, blur, pagehide and freeze; resumes on visible/focus/pageshow/resume; and autosaves active thinking time every 15 seconds while visible.

These are automated arithmetic, persistence and wiring checks. Browser-specific lifecycle quirks still need later browser integration tests. No physical-device validation is claimed.

## Player evidence captured

- Foreground elapsed milliseconds.
- Fill, cross and erase actions.
- Correct/incorrect fills and crosses.
- Completed rows and columns.
- Hints, mistakes, undo actions and restarts.
- Explicit Too easy / About right / Too hard feedback.

Elapsed time is stored for future calibration and does not reduce skill in v1.4.0. The next milestone will use pace as a positive accelerator only when adjusted for board area and reasoning difficulty, with accuracy and assistance as safeguards.

## Reproducibility

Run `npm test`, `npm run check` and `npm run bench:all` from the project root. The complete raw `bench:all` transcript is in `RAW-RUN-V1.4.0-2026-11-22.md`.
