# NonoDream v1.5.0 · Fast-Lane Adaptive Progression

**Release date:** 2026-11-22

## Why this release exists

NonoDream previously limited every progression transition to one grid-size step. That was too slow for experienced players: a solver who demonstrated strong ability could still be made to clear many small boards before reaching an appropriate challenge. v1.5.0 introduces an accuracy-gated fast lane while preserving a steady path for deliberate players.

## Changes

### Fast-lane grid progression

- Strong clean completions can advance up to three grid sizes.
- Repeated strong fast completions can advance up to four grid sizes.
- Accurate but slow or untimed completions advance one grid size at a time.
- Multi-size jumps require at least 90% measured combined fill/cross accuracy and strong completion evidence. Fast but inaccurate, hint-heavy or unmeasured completions do not unlock the fast lane.
- Repeated difficult outcomes hold the current grid size while the mastery-based candidate percentile eases logical challenge. The controller does not automatically shrink the board for slow or struggling play.
- A player who completes three consecutive puzzles at the same size graduates by one grid size, even while still developing, with logical difficulty kept gentle.
- Repeated explicit `Too hard` feedback can still nudge the next grid down one step; all choices stay within 5×5–15×15.

### Pace-aware puzzle complexity

- Use foreground active time per cell, not raw wall-clock duration.
- Gate pace by recent Bayesian completion quality.
- A clean pace signal increases candidate difficulty percentile by at most 0.20, helping fast players receive harder reasoning sooner. Low or missing fill/cross accuracy disables this tempo boost as well as multi-size jumps.
- The latest `About right` rating suppresses automatic tempo-based challenge ratcheting.

### Preferred grid size

- The latest `About right` rating establishes a soft preferred grid size.
- A player who prefers challenging 10×10 puzzles can remain at 10×10.
- Candidate reasoning difficulty can still vary independently of board size.
- A later `Too easy` or `Too hard` rating replaces the preference and steers the next puzzles.

### Worker and preload consistency

- `paceSignal` is clamped and incorporated into preload plan identity.
- Worker-side generation receives the same pace signal and candidate-percentile rules as foreground generation.
- A preload prepared for an old pace profile cannot be treated as the matching current plan.

### Documentation and tests

- Added `benchmarks/progression-benchmark.js` and `npm run bench:progression`.
- Updated the persona simulation to include patient accurate and fast inaccurate profiles.
- Added regressions for fast route, steady route, fill/cross accuracy gating, legacy missing-accuracy data, missing times, preferred-size hold, anti-bounce recovery, three-completion slow graduation and worker parity.
- Refreshed README, version marker, architecture, decision log, master checklist, file map, changelog and new-chat handoff.

## Synthetic benchmark

- Fast accurate expert: `5×5 → 8×8 → 12×12 → 15×15` in three completed puzzles.
- Patient accurate: one step per completion.
- Fast but inaccurate: no fast-lane jump.
- Fast with low measured cell accuracy: only a one-size transition; no pace-based candidate-difficulty boost.
- Legacy fast timing without accuracy telemetry: remains on one-size progression until trustworthy fill/cross evidence is recorded.
- Struggling but persistent player: holds the same grid for two low-evidence completions, then graduates one size after the third while logical difficulty stays gentle.
- 10×10 specialist: remains at 10×10 after `About right` feedback.

These are deterministic controller tests, not real-player research or calibrated universal thresholds. Seven focused synthetic scenarios pass. Full benchmark transcript is included as `benchmarks/RAW-RUN-V1.5.0-2026-11-22.md`.

## Compatibility

- Package version: `1.5.0`
- Service-worker cache: `prasannaone-nonodream-shell-v15`
- Player-model schema: 7, unchanged
- Progress key: `prasannaone.nonodream.progress.v6`, unchanged
- No external dependencies added.


## Release verification snapshot

- Automated regression suite: **113/113 passed**.
- JavaScript syntax check: passed.
- Human-reasoning fixtures: **6/6 passed**.
- Fixed reference corpus: **55/55 passed**.
- Sequential solution-pattern diversity: **132/132 generated**, zero failures.
- Adaptive clue selection: **99/99 batches selected**, 297 candidate validations, zero failures.
- Progression controller: **7/7 synthetic scenarios passed**.
- `npm run bench:all`: completed successfully on Node.js v22.16.0, linux/x64.
- Raw transcripts: `benchmarks/RAW-RUN-V1.5.0-2026-11-22.md` and `benchmarks/TEST-RUN-V1.5.0-2026-11-22.md`.

### 15×15 adaptive batch diagnostic

| Profile | Mean for three-candidate batch | Maximum sample |
|---|---:|---:|
| Newcomer | 152.72 ms | 276.52 ms |
| Developing | 248.33 ms | 421.88 ms |
| Experienced | 358.69 ms | 509.23 ms |

These are three selected-batch samples per profile on desktop Node.js. They are a reproducible local diagnostic, not Android/iOS latency promises. Experienced profiles enable more expensive proof budgets.
