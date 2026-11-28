# NonoDream v1.10.0 · Full-Range Solver Verification & Performance Profiling

**Date:** 2026-11-22  
**Progress key:** `prasannaone.nonodream.progress.v6` (unchanged)  
**Player-model schema:** 9 (unchanged)  
**Service-worker shell:** `prasannaone-nonodream-shell-v19`

## What changed

### Independent exact-oracle coverage through 15×15

The development-only row-mask oracle now differentially checks 126 seeded generated puzzles at every supported square size:

- 20 cases each at 5×5, 6×6 and 7×7.
- 12 cases each at 8×8, 9×9 and 10×10.
- Six cases each at 11×11, 12×12, 13×13, 14×14 and 15×15.
- Each case requires exactly one solution from independent row-mask enumeration and exact agreement between the production logical solver and the generated solution.
- The 2,000,000 DFS-node cap remains for 5×5–10×10; 11×11–15×15 use a 5,000,000-node cap. A cap hit is incomplete, not a uniqueness result.

### Adversarial low-budget reasoning checks

Added 72 deterministic solver runs across 5×5, 8×8, 12×12 and 15×15. Six profiles exercise ordinary line reasoning and tightly limited single-cell contradiction, forcing-pair, line-pattern, paired-line and combined proof budgets. A result may stall, but no valid generated puzzle may be reported as contradictory and every committed cell must agree with the known generated solution.

### 15×15 performance and memory diagnostic

Added `benchmarks/performance-stress-benchmark.js` and `npm run bench:stress`. It measures the experienced-profile, three-candidate adaptive generation path after a warm-up, using the generator normal 500-attempt limit. The full suite runs eight smoke samples; an extended `SAMPLES=20 npm run bench:stress` profile is also recorded. It reports mean, median, P90 and maximum latency alongside Node heap-used, post-GC retained-heap, external-memory and RSS deltas.

These are development-host Node measurements. They are not Android measurements, browser heap peaks or promises about device performance. The benchmark makes memory observations reproducible; it does not substitute for representative-device profiling. A proposed privacy-preserving human playtest protocol is included in `docs/HUMAN-PLAYTEST-PROTOCOL.md`; it has not been executed and no human data was collected.

## Verification

The final test and benchmark counts, raw transcripts, fresh-archive retest and checksum are recorded in `benchmarks/RELEASE-BENCHMARKS-V1.10.0.md` and the associated `benchmarks/` files. The release does not claim human-calibrated difficulty or physical-device validation.

## Compatibility

- Progress storage key remains v6.
- Player-model schema remains 9.
- No save migration is required.
- Service-worker shell advances from v18 to v19 to refresh cached shell assets.
- No gameplay UI, onboarding, progression policy, board gestures or save format changed.
