# NonoDream v1.22.0 · Generator Trace-Selection Audit

## Scope

This is a benchmark-only development release. No solver deduction logic, generator ranking policy, player-facing UI, save format, progress key, player-model schema or offline runtime asset changed. The service-worker shell remains v28.

## Findings

- A controlled 330-puzzle line-pattern activation sweep across 5×5–15×15 generated every candidate successfully. 21 candidates used line-pattern contradiction proofs; four used actual nested proof branches.
- The legacy rule counted 16 line-pattern events as nested across those four candidates. The corrected trace recorded five actual nested rejected-pattern branches. The old score overstated these candidates by 35.75 aggregate points, maximum 16.25 for one candidate.
- A production-profile comparison covered 30 five-candidate batches and 150 candidates across 11×11–15×15. All candidates generated; zero failures. No nested proof was activated and the selected candidate was unchanged in all 30 batches under corrected scoring.
- A 20-seed paired 15×15 expert candidate-pool comparison selected advanced-technique puzzles in 7/20 (35%) with three candidates and 14/20 (70%) with five candidates. All 40 selections succeeded. Mean generation time increased from 463.43 ms to 697.63 ms, with P90 increasing from 801.31 ms to 1,091.65 ms.
- Decision: retain the current candidate-count policy and corrected trace scoring. Do not add a technique bonus or ranking tie-breaker without stronger evidence.

## Verification

- Automated regression suite: 197/197 passed.
- JavaScript and `.mjs` syntax checks passed.
- The v1.22 trace-ranking benchmark reproduced the 330-case controlled sweep and 150-candidate production-profile comparison with zero generation failures.
- The 20-seed candidate-pool benchmark independently confirmed 20/20 successful selections in each pool arm; exact-oracle checks completed for eight selected results per arm.

## Remaining work

Browser Worker timing, peak memory and cancellation responsiveness need measurement on representative Android devices. Engine scores and advanced-technique frequency remain proxies, not human-difficulty calibration. Consent-based playtests remain necessary.
