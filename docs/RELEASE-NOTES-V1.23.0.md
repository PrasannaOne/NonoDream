# NonoDream v1.23.0 · Worker Runtime Profiling & Stale-Job Cancellation

## Scope

This release profiles the real production puzzle Worker module in a Node Worker thread and fixes wasted background work when a preload becomes stale. It does not alter solver deductions, candidate ranking, puzzle UI, progress storage or player-model learning.

## Findings

- The actual `web-port/puzzle-worker.js` module was executed in an isolated Node Worker thread for 8×8, 10×10, 12×12 and 15×15 generation, including a five-candidate 15×15 run.
- Measured message-to-result times ranged from 59.63 ms to 424.67 ms. The 15×15 five-candidate run used 8.73 MB worker-isolate heap and produced 0.96 ms maximum drift in a 10 ms main-thread timer probe.
- An active 15×15 five-candidate job was terminated in 1.44 ms; no late result arrived.
- The preloader previously discarded an invalidated pending key but left its Worker running. `invalidate()` now terminates the Worker and lets the next request lazily construct a fresh one.

## Verification

- v1.22.0 baseline: 197/197 tests passed before changes.
- Added regression coverage for active preload termination, stale message rejection and lazy Worker recreation.
- Updated offline shell cache identity from v28 to v29 because `puzzle-preloader.js` is cached in the app shell.
- Node Worker-thread profile completed five generation cases and a cancellation probe.

## Limitations

These are Node Worker-thread measurements, not Chromium Worker, Android WebView or installed-PWA measurements. Chromium in the execution environment did not complete even a trivial headless page navigation, so browser performance is not claimed. RSS is process-wide; worker heap is isolate-specific. The results are single-run observations, not percentile guarantees.

Physical low-/mid-range Android testing, browser Worker timing and human difficulty calibration remain outstanding.
