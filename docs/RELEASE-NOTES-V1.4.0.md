# NonoDream v1.4.0 · Foreground Time & Interaction Telemetry

## Why this release exists

The previous completion timer used `Date.now() - startedAtMs`. That measured wall-clock time, not time spent solving. If a player left the site open in a background tab or switched away from the app, the next completion could incorrectly report hours. Feeding that number into future adaptive logic would contaminate the player model.

## Foreground-only timing

The new timer stores an accumulated `activeElapsedMs` value. While the document is visible, a monotonic clock (`performance.now()` where available) measures the current foreground interval. On backgrounding, page hide or browser freeze, the interval is accumulated and the timer pauses. It resumes when the document becomes visible or is restored from the back-forward cache.

The timer is persisted with the current puzzle. A reload resumes from the accumulated foreground total, not from the original wall-clock timestamp. Old saves that contain only `startedAtMs` begin with zero measured active time; we intentionally do not attempt to guess how much of their historical duration was spent playing.

## Interaction telemetry

Each changed cell is classified separately:

- Fill actions and correct/incorrect fills.
- Cross actions and correct/incorrect crosses.
- Erase actions.
- Completed rows and completed columns.
- Existing total actions, mistakes, undo actions, restarts and hints.

The completion record retains foreground elapsed milliseconds and fill/cross accuracy. These signals are kept locally. The player model does not upload telemetry. Slow play is not treated as low skill; time is captured for later calibration, not used as a penalty in this release.

## Adaptive safety

This release is a measurement-integrity milestone. It makes time and interaction evidence trustworthy enough to evaluate. It does not yet use absolute speed to accelerate progression. The next adaptive milestone will use foreground time relative to puzzle size and measured reasoning difficulty, combined with hints, correctness, cross/fill behaviour and explicit difficulty feedback. Fast, clean solving may accelerate a player; slow careful solving must never be punished.

## Compatibility and verification

- Progress storage key remains v6. The current puzzle snapshot gains an additive `activeElapsedMs` field and expanded action counters; old saves normalise safely.
- Player-model schema advances to 7 and migrates previous model data without discarding existing Bayesian evidence.
- Service-worker cache advances to v14.
- The board keeps its intentional `touch-action: none` app-like gesture behaviour; pinch-to-zoom remains disabled over the board.
- Automated suite: 98/98 passing before final lifecycle autosave assertions; final release verification is recorded in `benchmarks/RELEASE-BENCHMARKS-V1.4.0.md`. Syntax check: passing.
- Browser lifecycle integration and real-device checks remain deferred, as requested. Pure timer arithmetic, pause/resume accumulation, migration and telemetry persistence are covered by automated tests.
