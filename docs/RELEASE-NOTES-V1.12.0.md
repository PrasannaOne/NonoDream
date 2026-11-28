# NonoDream v1.12.0 release notes

**Release:** Evidence-Triggered Expert Candidate Selection  
**Date:** 2026-11-22  
**Progress key:** `prasannaone.nonodream.progress.v6` (unchanged)  
**Player model:** schema 9 (unchanged)  
**Service-worker shell:** v20  

## What changed

### Evidence-triggered background candidate pool

The app now chooses the number of candidates for background Worker preloading from the existing local Bayesian model:

- Five candidates when global mastery is at least 0.74.
- Five candidates when repeated line-pattern contradiction or paired-line evidence has at least two observations and readiness of at least 0.78.
- Five candidates when at least two advanced techniques each have at least three observations and readiness of at least 0.82.
- Three candidates for all other profiles.

The synchronous fallback remains fixed at three candidates. The wider batch is background work only; it does not widen the foreground fallback when Worker use is unavailable or fails. Candidate count participates in the preload-plan key so a result generated for a three-candidate plan cannot be reused as a five-candidate plan or vice versa.

### Independent oracle search direction

The development-only independent row-mask oracle now estimates the count of legal arrangements for every row and column clue line, compares the summed logarithmic branching estimates, and chooses the lower-estimated-branching orientation as its primary DFS direction. It returns the selected orientation for diagnostics. It remains separate from production uniqueness and solver functions. Only completed searches with exactly one solution count as uniqueness confirmations; reaching a node cap is incomplete.

## Measured candidate-pool experiment

A deterministic paired benchmark used the same eight seeds, a 15×15 grid and the same synthetic expert skill profile for the three- and five-candidate arms.

| Measure | 3 candidates | 5 candidates |
|---|---:|---:|
| Successful selected puzzles | 8/8 | 8/8 |
| Selected puzzles with an advanced solver-trace technique | 4/8 (50.0%) | 7/8 (87.5%) |
| Mean engine-relative reasoning score | 59.692 | 79.979 |
| Mean generation time | 579.84 ms | 882.88 ms |
| Median generation time | 563.92 ms | 869.74 ms |
| P90 generation time | 845.64 ms | 1,188.65 ms |
| Maximum generation time | 845.64 ms | 1,188.65 ms |
| Mean attempts to first valid puzzle | 4.88 | 6.63 |
| Mean oracle DFS nodes (confirmed cases) | 377,575 | 418,351 |

All 11 distinct selected puzzle fingerprints were independently confirmed unique in completed bounded oracle searches. No oracle case was incomplete in this eight-seed run. This benchmark measures the engine's solver traces and generation cost only. It does not prove that a human perceives the five-candidate puzzles as harder, that the player model identifies real experts quickly, or that the change improves enjoyment. The larger pool also cost more generation time. The comparison is small and synthetic; it should be treated as a hypothesis worth testing with humans and devices, not a universal result.

A 20-seed candidate-pool run was attempted during development but exceeded the environment's execution time limit. It is not included as a completed result and no 20-seed conclusion is claimed.

## Compatibility and product behavior

No player-facing screen, new mode, onboarding step, setup choice or toggle was added. The product remains a traditional abstract Nonogram. The new player still starts directly on a neutral 7×7 grid. Grid size and logical difficulty remain independent. Slow accurate play is not penalised. Progress key v6 and player-model schema 9 are unchanged; no save migration is required. Service-worker shell v20 is used to refresh the app modules after the preload code change.

## Verification boundaries

- Automated tests and syntax checks are recorded in `benchmarks/RELEASE-BENCHMARKS-V1.12.0.md`.
- The standard independent exact-oracle suite covers 126 deterministic generated puzzles across 5×5–15×15. It is a bounded sample, not a proof for every puzzle.
- The paired expert-pool benchmark used eight deterministic 15×15 seeds and independently exact-checked all 11 distinct selected fingerprints within the configured budget.
- Node/Linux timings are host measurements, not Android browser/device performance.
- Synthetic player profiles are not real players. Human perceived difficulty, cold-start recognition and long-term adaptive value remain uncalibrated.
- Physical Android, browser and installed-PWA lifecycle QA remains outstanding.
