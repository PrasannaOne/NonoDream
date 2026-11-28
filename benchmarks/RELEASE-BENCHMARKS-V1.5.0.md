# NonoDream v1.5.0 release benchmark summary

## Verification environment

- Node.js v22.16.0, linux/x64
- `npm test`: **113/113 passed**
- `npm run check`: passed
- `npm run bench:all`: completed successfully

## Generation and reasoning

- Human-reasoning fixtures: **6/6 passed**.
- Fixed reference corpus: **55/55 passed** clue consistency, exact uniqueness and deterministic solver reconstruction.
- Sequential solution-pattern diversity: **132/132 puzzles generated**, zero failures, across all eleven grid sizes from 5×5 through 15×15.
- Adaptive clue-selection benchmark: **99/99 batch selections** across eleven sizes and three synthetic profiles; each selection evaluates three candidates, for **297 candidate validations**, zero generation failures.
- Progression controller: **7/7 synthetic scenarios passed**.

## 15×15 adaptive batch timing

The clue-diversity benchmark selects among three validated candidates for each sample. It ran three selections per profile.

| Profile | Mean batch time | Maximum observed batch |
|---|---:|---:|
| Newcomer | 152.72 ms | 276.52 ms |
| Developing | 248.33 ms | 421.88 ms |
| Experienced | 358.69 ms | 509.23 ms |

The experienced profile enables more expensive reasoning budgets, so its candidate batches cost more. These are desktop Node.js diagnostics, not Android/iOS latency guarantees.

## Synthetic progression examples

- Fast accurate expert: `5×5 → 8×8 → 12×12 → 15×15` in three completed puzzles.
- Patient accurate: steady one-size progression without a time penalty.
- Fast with low measured fill/cross accuracy: only one-size progression; no tempo-based difficulty boost.
- Legacy fast records without accuracy counters: one-size progression until fresh accuracy measurements exist.
- Struggling but persistent: hold the current grid during the first two low-evidence completions, then graduate one size after the third while keeping logical challenge gentle.
- 10×10 specialist: remains at 10×10 after `About right`.

These are synthetic controller checks, not real-player observations. The 90% accuracy gate and pace thresholds remain provisional until human calibration is available.

## Full logs

- `RAW-RUN-V1.5.0-2026-11-22.md`: complete `npm run bench:all` output.
- `TEST-RUN-V1.5.0-2026-11-22.md`: complete `npm test` output and syntax-check result.
