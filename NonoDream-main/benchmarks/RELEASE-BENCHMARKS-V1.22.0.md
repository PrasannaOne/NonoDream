# NonoDream v1.22.0 · release verification

Runtime: Node.js v22.16.0, Linux x64. These are reproducible development checks and synthetic benchmarks, not physical-device performance claims.

## Release gates

| Check | Result |
|---|---:|
| Automated tests | **197/197 passed** |
| JavaScript / `.mjs` syntax check | Passed |
| v1.21 reasoning-trace audit | 160/160 cases, 0 failures |
| v1.21 engine-relative calibration | 440/440 samples, monotonic per-size maps |
| v1.22 controlled nested-proof sweep | 330/330 candidates generated, 0 failures |
| v1.22 production-profile comparison | 150/150 candidates generated, 30/30 batches, 0 failures |
| v1.22 legacy-vs-corrected selection comparison | 0/30 selected candidates changed |
| 15×15 expert candidate-pool comparison | 20/20 selections in each pool arm |

## Generator trace-selection findings

The 330-case isolated line-pattern sweep found 21 candidates with line-pattern proof events and four with actual nested proof branches. The legacy nested-event rule counted 16 nested events across those four candidates, while the corrected trace identified five actual nested rejected-pattern branches. The legacy score therefore overstated these candidates by 35.75 aggregate points, with a maximum 16.25-point overstatement for one candidate. This is a controlled activation sweep, not the full production technique ladder.

The production-profile audit generated 150 candidates across 30 five-candidate batches at 11×11–15×15. No candidate used nested line-pattern proof work in this sample, no generation failed and no selected candidate changed when comparing the reconstructed legacy score with corrected scoring.

## Candidate-pool width comparison

The 20-seed paired 15×15 expert-pool benchmark produced:

| Measure | 3 candidates | 5 candidates |
|---|---:|---:|
| Successful selections | 20/20 | 20/20 |
| Advanced-technique selections | 7/20 (35%) | 14/20 (70%) |
| Mean engine score | 52.655 | 65.668 |
| Mean generation time | 463.43 ms | 697.63 ms |
| P90 generation time | 801.31 ms | 1,091.65 ms |
| Maximum generation time | 1,318.59 ms | 1,745.67 ms |

Eight selected results per arm received independent exact-oracle checks. Across the arms, 11 unique selected fingerprints were confirmed with one solution and no oracle-incomplete case occurred. The other selected results retain production generator uniqueness validation only.

The wider pool improved advanced-technique selection frequency by 35 percentage points and mean engine score by about 24.7%, with mean generation time increasing by about 50.5%. All selections succeeded. The current wider expert pool is retained for background generation; real browser Worker and Android measurements are still required.

## Scope and remaining QA

No generator ranking policy or runtime asset changed in v1.22.0. The evidence supports keeping the existing candidate-count policy and avoiding an unsupported technique bonus. Engine scores and advanced-technique frequency are not human-difficulty calibration. Browser Worker isolation, peak memory, cancellation responsiveness, physical Android/low-end device behavior and consent-based human playtests remain outstanding.
