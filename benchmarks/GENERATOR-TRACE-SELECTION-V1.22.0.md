# NonoDream v1.22.0 · generator trace-selection audit

This is a benchmark-only development release. No generator selection policy or runtime asset is changed. The purpose is to test the corrected v1.21 trace scoring against both controlled nested-proof cases and the actual expert candidate-pool path.

## Controlled nested-proof activation sweep

`generator-trace-ranking-audit-v1.22.0.js` generated 330/330 deterministic valid puzzles across 5×5–15×15, with line-pattern reasoning isolated so earlier techniques could not mask it.

- 21/330 candidates used line-pattern contradiction proofs.
- 4/330 candidates contained actual nested proof branches.
- Under the old rule, all line-pattern proof events were counted as nested whenever depth 2 was configured: 16 event counts across those four candidates.
- The corrected trace recorded five actual nested rejected-pattern branches.
- The old score therefore overstated these four candidates by 35.75 aggregate points, with a maximum 16.25-point overstatement for one candidate.
- All 330 candidates generated successfully; zero failures.

| Grid | Generated | Line-pattern candidates | Nested candidates |
|---|---:|---:|---:|
| 5×5 | 30/30 | 1 | 0 |
| 6×6 | 30/30 | 0 | 0 |
| 7×7 | 30/30 | 1 | 0 |
| 8×8 | 30/30 | 2 | 0 |
| 9×9 | 30/30 | 2 | 0 |
| 10×10 | 30/30 | 0 | 0 |
| 11×11 | 30/30 | 3 | 1 |
| 12×12 | 30/30 | 1 | 1 |
| 13×13 | 30/30 | 4 | 1 |
| 14×14 | 30/30 | 4 | 0 |
| 15×15 | 30/30 | 3 | 1 |

This isolated sweep is an activation probe, not a representation of the full production technique ladder.

## Production-profile selection comparison

A second comparison used the expert production budget profile on 30 five-candidate batches across 11×11–15×15 (150 candidates total).

- 150/150 candidates generated; zero failures.
- No candidates used nested line-pattern proof work under this production profile.
- The selected candidate was identical under the legacy and corrected scoring in all 30 batches.
- The corrected trace therefore did not perturb these production-profile selections. The 440-sample v1.21 engine-relative calibration remains monotonic by size.

## Candidate-pool width comparison

The existing expert-pool benchmark was run on 20 paired deterministic seeds at 15×15, comparing candidate pools of three and five under the same expert profile.

| Measure | 3 candidates | 5 candidates |
|---|---:|---:|
| Successful selections | 20/20 | 20/20 |
| Selected puzzles using an advanced technique | 7/20 (35%) | 14/20 (70%) |
| Mean engine score | 52.655 | 65.668 |
| Mean generation time | 463.43 ms | 697.63 ms |
| P90 generation time | 801.31 ms | 1,091.65 ms |
| Maximum generation time | 1,318.59 ms | 1,745.67 ms |

Independent exact-oracle checks completed for eight selected results in each arm; 11 unique selected fingerprints were confirmed with one solution, with no incomplete oracle cases. The other selected candidates retain the production generator's uniqueness validation only.

The wider pool increased advanced-technique selections by 35 percentage points and mean engine score by about 24.7%, while mean generation time increased by about 50.5%. All 40 selections succeeded. This supports retaining the existing wider expert pool for background generation, but browser Worker and physical Android profiling are still needed before making a device-performance claim.

## Decision

- Keep the existing candidate-count policy unchanged.
- Keep the corrected v1.21 trace scoring and calibration.
- Do not add an advanced-technique bonus or a new ranking tie-breaker: the production-profile audit showed no nested-proof misranking in 150 candidates, and the current five-candidate pool already materially improves advanced-technique selection frequency in the 20-seed sample.
- Next performance work should measure real browser Worker time, peak memory and cancellation responsiveness on representative Android devices. Human playtests are still required before treating engine scores as human difficulty.
