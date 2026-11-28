# NonoDream v1.15.0 · Four-Line Solver Assurance & Axis Verification

**Release date:** 2026-11-23

## What changed

v1.15.0 is a solver-assurance release. It does not add a new reasoning technique or player-facing feature. It makes the existing four-line consistency path easier to inspect and exercises its two axes independently.

### Axis-specific proof diagnostics

`solveLogically` now reports four-line work separately for row-primary and column-primary propagation:

- `fourLineRowChecks` and `fourLineColumnChecks`;
- `fourLineRowPatternRemovals` and `fourLineColumnPatternRemovals`.

The existing aggregate fields `fourLineChecks` and `fourLinePatternRemovals` remain available. Four-line trace records also include the axis-specific cumulative counts.

A diagnostic-only `fourLineAxisFilter` accepts `both`, `rows` or `columns`. It defaults to `both`; the app and Worker do not set it. The option is used by tests and benchmarks to isolate each implementation path, not as a player setting.

### What the existing 11×11 fixture revealed

The 11×11 proof fixture previously tested the combined row-and-column pass. The isolated runs show that the two forced cells are actually produced by column-primary propagation:

| Run | Checks | Patterns removed | Cells forced | Propagation cycles |
|---|---:|---:|---:|---:|
| Row-primary only | 8,883 | 0 | 0 | No four-line trace |
| Column-primary only | 49,994 | 5 | 2 | 2 |
| Both axes | 49,996 | 6 | 2 | 3 |

Both forced cell values are independently confirmed: assigning either opposite value leaves zero exact completions according to the separate row-mask oracle.

### Budget-boundary sweep

The fixture is run at seven budgets. Observed check counts remain under every configured cap:

| Budget | Checks used | Patterns removed | Target cells forced |
|---:|---:|---:|---:|
| 1 | 0 | 0 | 0 |
| 100 | 99 | 0 | 0 |
| 1,000 | 995 | 0 | 0 |
| 12,000 | 11,981 | 0 | 0 |
| 25,000 | 24,991 | 4 | 2 |
| 49,984 | 49,974 | 6 | 2 |
| 50,000 | 49,996 | 6 | 2 |

A quadruple is still all-or-nothing. A group whose complete worst-case crossing work does not fit the remaining budget is skipped, not partially used to prune a line domain.

## Verification results

- Automated tests: **157/157 passed**.
- JavaScript syntax checks: **passed**.
- Four-line benchmark: **220/220** deterministic known-solution partial boards; zero false contradictions and zero wrong deductions.
- Independent exact uniqueness oracle: **126/126** cases completed across 5×5–15×15; no budget exhaustion.
- Existing proof-soundness corpus: **300/300** passed; zero false contradictions and zero wrong commitments.
- Generated 15×15 four-line fixture: production solver stalled with four-line disabled and solved with it enabled; eight patterns removed and three cells forced. Independent exact oracle found one solution after 492,954 nodes.
- Expert candidate-pool smoke: 4/4 selected puzzles in each arm; advanced-technique trace presence was 1/4 with three candidates and 3/4 with five candidates. This is a four-seed engine comparison, not human difficulty evidence.
- 15×15 stress benchmark: 8/8 runs; 24 candidates validated; zero failures. Median 246.27 ms, P90 865.33 ms and maximum 865.33 ms on Node v22.16.0 Linux/x64. Maximum observed heap-used increase was 9,760.5 KiB, post-GC retained-heap delta 261.9 KiB and RSS delta 19,280 KiB.
- Full-grid generation benchmark: three samples per profile and size; all 9/9 candidates per profile/size validated. For the experienced 15×15 profile, generation mean was 256.29 ms, median 192.14 ms and maximum 446.46 ms.
- Synthetic persona simulation completed. It is model-behaviour testing, not real-player research.

## Compatibility and product behavior

- Player-model schema remains **11**; no model migration is required.
- Progress storage key remains `prasannaone.nonodream.progress.v6`.
- Existing Bayesian exposure thresholds remain unchanged.
- Four-line reasoning remains background-Worker-only; the synchronous foreground fallback still passes a zero budget.
- Offline shell cache advances from v22 to **v23**.
- No onboarding, settings, game modes or player-facing controls were added.

## Limitations

These are bounded regression and benchmark results, not a formal proof of solver correctness for all possible puzzles. The column-only fixture demonstrates a specific path-level capability and does not prove all puzzle classes are covered. Engine-relative difficulty is not calibrated to human solving sessions. Physical Android/browser Worker latency, memory and PWA lifecycle testing remain outstanding. No real-player playtest was conducted in this run.
