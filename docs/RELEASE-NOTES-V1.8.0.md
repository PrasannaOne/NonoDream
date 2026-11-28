# NonoDream v1.8.0 · Independent Solver Assurance & Differential Validation

**Date:** 2026-11-22  
**Base:** v1.7.0  
**Runtime behavior:** unchanged  
**Progress key:** `prasannaone.nonodream.progress.v6`  
**Player-model schema:** 9  
**Service-worker shell:** `prasannaone-nonodream-shell-v17`

## Why this release exists

The v1.7.0 project already had broad regression coverage, but many correctness checks exercised the production solver and uniqueness checker together. If those components shared a defect, tests could agree with one another while both were wrong. The most valuable low-risk next step was an independent implementation for exact small-grid validation.

## Changes

- Added `benchmarks/independent-row-mask-oracle.js`, a separate row-mask enumerator that checks row clues and prunes column prefixes without calling production solver or uniqueness helpers.
- Added `tests/independent-oracle.test.js`.
- Added `benchmarks/independent-oracle-benchmark.js`.
- Added `npm run bench:oracle` and included it in `npm run bench:all`.
- Added the source-based v1.7 audit at `docs/TECHNICAL-AUDIT-V1.7.0.md`.
- Updated README, architecture, decisions, master checkmap, file map, changelog, version marker and next-run handoff.

No player-facing behavior, game UI, runtime module, storage format, progress key, service-worker cache, or existing architecture was changed. The v1.7.0 PWA behavior remains intact.

## Actual verification

Environment: Node.js v22.16.0, linux/x64.

- Automated tests: **124 passed, 0 failed**.
- Final ZIP clean-extraction retest: manifest 130/130 files verified; 124/124 tests, syntax check and full benchmark suite passed.
- JavaScript syntax check: passed.
- Full `npm run bench:all`: passed.
- Independent oracle: **60/60** generated puzzles independently had exactly one solution; the production solver solved all 60 and returned the generated board exactly.
- Oracle timing in the recorded run: independent oracle 27.65 ms; production solver 3.72 ms; total benchmark wall time 79.40 ms.
- Existing reasoning fixtures: **6/6** passed.
- Existing fixed reference corpus: **55/55** passed.
- Existing solution diversity batch: **132/132** generated with zero exact/near-repeat violations in that run.
- Existing clue diversity batch: **99/99** generated with zero generation failures.
- Existing synthetic progression assertions: **7/7** passed.
- Engine-relative calibration: **440/440** reference samples valid, 40 per grid size.
- Cold-start benchmark: passed, new profiles enter immediately on 7×7.

## What these results do and do not prove

The 60 independent cases are an exact differential check for those 5×5–7×7 puzzles. They do not establish a formal proof for every puzzle or for 8×8–15×15. The existing 440-puzzle calibration remains engine-relative and is not calibrated against human solve times or ratings. Synthetic personas are not real-player evidence. No physical Android/browser QA was completed in this run.

## Next priorities

1. Expand independent differential validation to 8×8–10×10 under strict runtime budgets.
2. Add adversarial proof-budget boundary tests for contradiction, forcing-pair, line-pattern, nested and paired-line reasoning.
3. Measure worst-case 15×15 generation latency and memory on representative Android devices.
4. Conduct a consent-based human playtest before tuning human-difficulty assumptions or technique-readiness weights.
5. Complete physical PWA lifecycle, offline relaunch, save restore and service-worker update checks.
