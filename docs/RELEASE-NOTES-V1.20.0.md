# NonoDream v1.20.0 · Hybrid Adversarial Assurance

## What changed

This release adds a repeatable adversarial assurance layer around the existing hybrid-domain and grouped-band solver. It does not add a new deduction technique or alter puzzle generation policy.

The new benchmark runs 100 known-solution cases across 11×11–15×15 grids. It covers checkerboard, vertical-stripe, diagonal, quadrant and seeded-random structures at 0%, 8%, 20% and 40% reveal rates. Paired-, three-, four-, five-line and grouped-band stages each receive a 50,000-check cap.

## Results

- 100/100 cases completed without false contradictions, incorrect commitments or budget overruns.
- 66 solved; 34 safely stalled.
- Maximum observed hybrid re-propagation rounds: 1.
- Maximum line candidate count: 495.
- Total grouped-band checks: 109,719; maximum single-case grouped-band work: 42,396/50,000.
- A separate 25-case deterministic adversarial regression was added to the automated suite.

Repeated Node timing probes show substantial first-run warm-up/JIT effects. The benchmark is synthetic and does not establish browser Worker, Android, low-end-device or human-solving performance.

## Compatibility

- Progress storage key remains `prasannaone.nonodream.progress.v6`.
- Player-model schema remains 12.
- Service-worker shell remains `prasannaone-nonodream-shell-v27` because no offline runtime asset changed.
- No player-facing feature or save migration was added.

## Verification

The v1.20.0 development tree passed 190/190 automated tests and JavaScript syntax checks. The existing 220-case hybrid benchmark and new 100-case adversarial stress benchmark passed. Final frozen-archive verification is recorded separately in the handoff and benchmark artifacts.

## Final archive verification

The frozen ZIP passed `zip -T`; its internal SHA-256 manifest verified in a clean extraction. The extracted archive passed 190/190 tests, JavaScript syntax checks and the 100-case adversarial stress benchmark with zero false contradictions, incorrect commitments or budget overruns.
