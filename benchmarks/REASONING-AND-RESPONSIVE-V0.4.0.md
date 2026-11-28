# NonoDream v0.4.0 reasoning and responsive-layout report

Date: 2026-11-21  
Environment: Node.js v22.16.0, Linux x64, development container.  
Method: four deterministic samples per grid/profile using `npm run bench` with `SAMPLES=4`. Each adaptive sample generates three candidates, validates each candidate's uniqueness and deterministic solvability, captures reasoning traces, analyses candidates and selects one using the Bayesian target percentile. These are local desktop-engine measurements, not physical-device timings.

## New reasoning technique: two-cell forcing

A regression case uses the following 5×5 clues and a partially completed board. Ordinary line consensus stalls. The two-cell solver identifies a pair in one row and checks every assignment (00, 01, 10, 11) using only ordinary deterministic line propagation. Three cases produce a proven contradiction; the remaining case forces both cells. The resulting board matches the puzzle's unique solution.

The proof is bounded to at most three selected pairs per solver invocation. Pairs are selected from unresolved cells that share a row or column. The nested case solvers do not run single-cell contradiction or pair forcing, avoiding recursive proof explosions. A value is committed only when every non-contradictory case agrees on it. This is deterministic proof, not an accepted guess.

## Adaptive generation timings

| Profile | Grid | Single-cell budget | Pair budget | Samples | Mean | Median | P90 | Maximum |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| New player | 5×5 | 5 | 0 | 4/4 | 4.12 ms | 0.98 ms | 4.99 ms | 9.73 ms |
| New player | 8×8 | 5 | 0 | 4/4 | 4.62 ms | 4.65 ms | 5.32 ms | 5.67 ms |
| New player | 11×11 | 5 | 0 | 4/4 | 10.70 ms | 8.29 ms | 9.69 ms | 19.54 ms |
| New player | 13×13 | 5 | 0 | 4/4 | 32.86 ms | 34.62 ms | 36.80 ms | 36.86 ms |
| New player | 14×14 | 5 | 0 | 4/4 | 32.53 ms | 17.82 ms | 46.57 ms | 55.55 ms |
| New player | 15×15 | 5 | 0 | 4/4 | 80.22 ms | 88.37 ms | 94.26 ms | 94.96 ms |
| Expert | 5×5 | 16 | 3 | 4/4 | 1.99 ms | 1.40 ms | 2.52 ms | 3.58 ms |
| Expert | 8×8 | 16 | 3 | 4/4 | 8.84 ms | 7.66 ms | 9.35 ms | 13.05 ms |
| Expert | 11×11 | 16 | 3 | 4/4 | 14.25 ms | 10.99 ms | 15.81 ms | 19.91 ms |
| Expert | 13×13 | 16 | 3 | 4/4 | 78.71 ms | 55.86 ms | 111.53 ms | 119.17 ms |
| Expert | 14×14 | 16 | 3 | 4/4 | 141.65 ms | 133.66 ms | 137.51 ms | 226.78 ms |
| Expert | 15×15 | 16 | 3 | 4/4 | 150.19 ms | 118.49 ms | 159.81 ms | 214.34 ms |

The four-sample report is useful for catching large regressions, but too small to establish stable percentiles or mobile latency. The expert 15×15 adaptive batch remains near 150 ms mean in this desktop environment; the single slowest sample was about 214 ms.

## Responsive layout invariants

The pure layout calculator was tested using a 15×15 board with worst-case clue widths (15 row-clue characters and eight stacked column clues). The resulting layout dimensions stayed within the supplied board viewport.

| Available board viewport | Cell size | Calculated board |
|---|---:|---:|
| 320×480 phone portrait | 13 px | 307×310 px |
| 390×844 phone portrait | 17 px | 389×393 px |
| 768×1024 tablet portrait | 41 px | 756×760 px |
| 1365×768 desktop available region | 41 px | 756×760 px |
| 844×390 phone landscape | 17 px | 375×378 px |
| 667×375 short landscape | 17 px | 370×373 px |

The app shell also gains safe-area padding and a vertical side-rail toolbar on short landscape screens. CSS parses successfully, all responsive layout tests pass, and the browser viewport metadata permits device safe areas. An interactive Chromium screenshot smoke test could not be completed in this container because the headless Chromium process did not exit or produce a screenshot. Physical Android/iOS tests are still required before claiming all-device validation.

## Reproduce

```bash
SAMPLES=4 npm run bench
npm test
npm run check
```
