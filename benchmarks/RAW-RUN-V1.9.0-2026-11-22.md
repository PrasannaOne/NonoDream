
> nonodream@1.9.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run bench:calibration && npm run bench:natural-start && npm run bench:oracle && npm run simulate


> nonodream@1.9.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.39 ms | 3.03 ms | 4.81 ms | 4.81 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.61 ms | 3.5 ms | 4.46 ms | 4.46 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.66 ms | 5.27 ms | 6.86 ms | 6.86 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.94 ms | 6.57 ms | 6.69 ms | 6.69 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.41 ms | 5.49 ms | 6.55 ms | 6.55 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.38 ms | 4.81 ms | 6.91 ms | 6.91 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6.43 ms | 7.3 ms | 7.46 ms | 7.46 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 9.61 ms | 9.37 ms | 11.14 ms | 11.14 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 28.69 ms | 24.8 ms | 50.1 ms | 50.1 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 29.93 ms | 23.95 ms | 48.15 ms | 48.15 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 55.02 ms | 49.07 ms | 89.33 ms | 89.33 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 1.92 ms | 2.19 ms | 2.63 ms | 2.63 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 4.08 ms | 4.4 ms | 5.02 ms | 5.02 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 4.16 ms | 3.73 ms | 7.33 ms | 7.33 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.74 ms | 3.85 ms | 5.17 ms | 5.17 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 9.22 ms | 3.74 ms | 20.5 ms | 20.5 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 14.24 ms | 10.01 ms | 27.76 ms | 27.76 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 19.83 ms | 15.19 ms | 30.33 ms | 30.33 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 39.12 ms | 42.75 ms | 51.5 ms | 51.5 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 46.37 ms | 49.99 ms | 60.13 ms | 60.13 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 70.71 ms | 68.99 ms | 104.28 ms | 104.28 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 55.2 ms | 50.91 ms | 80.77 ms | 80.77 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 8.71 ms | 10.07 ms | 10.58 ms | 10.58 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 3.65 ms | 2.07 ms | 7.17 ms | 7.17 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 12.57 ms | 7.9 ms | 28.47 ms | 28.47 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 27.77 ms | 16.6 ms | 59.54 ms | 59.54 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 40.47 ms | 32.17 ms | 70.88 ms | 70.88 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 102.26 ms | 90.19 ms | 142.61 ms | 142.61 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 129.37 ms | 144.27 ms | 156.18 ms | 156.18 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 158.24 ms | 142.51 ms | 236.2 ms | 236.2 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 150.36 ms | 187.39 ms | 223.27 ms | 223.27 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 363.43 ms | 342.87 ms | 533.39 ms | 533.39 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 326.52 ms | 248.23 ms | 561.31 ms | 561.31 ms |

> nonodream@1.9.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     3.00 ms  15 trace steps
PASS single-cell-contradiction-7x7          2.26 ms  27 trace steps
PASS two-cell-forcing-5x5                   0.98 ms  12 trace steps
PASS line-pattern-contradiction-5x5         1.16 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          7.17 ms  21 trace steps
PASS paired-line-consistency-5x5            1.09 ms  7 trace steps

6/6 fixtures passed.

> nonodream@1.9.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.061ms, median 0.041ms, P90 0.099ms, max 0.750ms
Paired-line: solved; mean 0.096ms, median 0.060ms, P90 0.178ms, max 0.576ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.9.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 2.55ms profile=baseline pairChecks=0
PASS nd13-05-2 1.71ms profile=developing pairChecks=0
PASS nd13-05-3 0.25ms profile=experienced pairChecks=0
PASS nd13-05-4 0.19ms profile=baseline pairChecks=0
PASS nd13-05-5 0.26ms profile=experienced pairChecks=0
PASS nd13-06-1 0.25ms profile=baseline pairChecks=0
PASS nd13-06-2 0.67ms profile=developing pairChecks=0
PASS nd13-06-3 0.34ms profile=experienced pairChecks=0
PASS nd13-06-4 0.33ms profile=baseline pairChecks=0
PASS nd13-06-5 1.25ms profile=experienced pairChecks=0
PASS nd13-07-1 0.43ms profile=baseline pairChecks=0
PASS nd13-07-2 0.24ms profile=developing pairChecks=0
PASS nd13-07-3 0.74ms profile=experienced pairChecks=0
PASS nd13-07-4 0.33ms profile=baseline pairChecks=0
PASS nd13-07-5 0.45ms profile=experienced pairChecks=0
PASS nd13-08-1 2.30ms profile=baseline pairChecks=0
PASS nd13-08-2 1.60ms profile=developing pairChecks=0
PASS nd13-08-3 1.52ms profile=experienced pairChecks=0
PASS nd13-08-4 0.89ms profile=baseline pairChecks=0
PASS nd13-08-5 0.72ms profile=experienced pairChecks=0
PASS nd13-09-1 0.71ms profile=baseline pairChecks=0
PASS nd13-09-2 1.31ms profile=developing pairChecks=0
PASS nd13-09-3 0.54ms profile=experienced pairChecks=0
PASS nd13-09-4 0.74ms profile=baseline pairChecks=0
PASS nd13-09-5 0.47ms profile=experienced pairChecks=0
PASS nd13-10-1 0.99ms profile=baseline pairChecks=0
PASS nd13-10-2 1.03ms profile=developing pairChecks=0
PASS nd13-10-3 0.61ms profile=experienced pairChecks=0
PASS nd13-10-4 0.94ms profile=baseline pairChecks=0
PASS nd13-10-5 0.59ms profile=experienced pairChecks=0
PASS nd13-11-1 1.65ms profile=baseline pairChecks=0
PASS nd13-11-2 1.59ms profile=developing pairChecks=0
PASS nd13-11-3 0.70ms profile=experienced pairChecks=0
PASS nd13-11-4 0.93ms profile=baseline pairChecks=0
PASS nd13-11-5 2.79ms profile=experienced pairChecks=0
PASS nd13-12-1 5.04ms profile=baseline pairChecks=0
PASS nd13-12-2 1.97ms profile=developing pairChecks=0
PASS nd13-12-3 2.90ms profile=experienced pairChecks=0
PASS nd13-12-4 0.71ms profile=baseline pairChecks=0
PASS nd13-12-5 3.03ms profile=experienced pairChecks=0
PASS nd13-13-1 1.15ms profile=baseline pairChecks=0
PASS nd13-13-2 1.25ms profile=developing pairChecks=0
PASS nd13-13-3 1.86ms profile=experienced pairChecks=0
PASS nd13-13-4 3.01ms profile=baseline pairChecks=0
PASS nd13-13-5 1.52ms profile=experienced pairChecks=0
PASS nd13-14-1 4.11ms profile=baseline pairChecks=0
PASS nd13-14-2 12.96ms profile=developing pairChecks=0
PASS nd13-14-3 1.30ms profile=experienced pairChecks=0
PASS nd13-14-4 3.50ms profile=baseline pairChecks=0
PASS nd13-14-5 1.40ms profile=experienced pairChecks=0
PASS nd13-15-1 5.69ms profile=baseline pairChecks=0
PASS nd13-15-2 1.92ms profile=developing pairChecks=0
PASS nd13-15-3 1.79ms profile=experienced pairChecks=0
PASS nd13-15-4 2.10ms profile=baseline pairChecks=0
PASS nd13-15-5 2.61ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.99ms, max 2.55ms
6x6: 5 cases, avg 0.57ms, max 1.25ms
7x7: 5 cases, avg 0.44ms, max 0.74ms
8x8: 5 cases, avg 1.41ms, max 2.30ms
9x9: 5 cases, avg 0.75ms, max 1.31ms
10x10: 5 cases, avg 0.83ms, max 1.03ms
11x11: 5 cases, avg 1.53ms, max 2.79ms
12x12: 5 cases, avg 2.73ms, max 5.04ms
13x13: 5 cases, avg 1.76ms, max 3.01ms
14x14: 5 cases, avg 4.65ms, max 12.96ms
15x15: 5 cases, avg 2.82ms, max 5.69ms
55/55 passed in 100.81ms

> nonodream@1.9.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 2.593 ms | 16.687 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 1.884 ms | 3.345 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.536 ms | 2.933 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 2.599 ms | 5.799 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 2.553 ms | 4.942 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 6.438 ms | 13.155 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 7.88 ms | 20.333 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 6.027 ms | 10.881 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 13.4 ms | 29.259 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 23.469 ms | 81.976 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 59.294 ms | 121.733 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.9.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 10.004 ms | 22.897 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 4.092 ms | 6.114 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 5.006 ms | 8.295 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 4.75 ms | 5.574 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 6.241 ms | 6.715 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 14.023 ms | 21.057 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 32.376 ms | 55.929 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 24.193 ms | 31.662 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 24.765 ms | 39.011 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 52.974 ms | 72.162 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 159.865 ms | 284.877 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.942 ms | 2.619 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.588 ms | 2.044 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 4.701 ms | 5.619 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 8.325 ms | 8.987 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 7.75 ms | 11.224 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 12.189 ms | 20.238 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 39.661 ms | 56.807 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 37.769 ms | 44.334 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 75.936 ms | 131.682 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 201.905 ms | 255.607 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 262.017 ms | 451.386 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 9.868 ms | 21.245 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 8.722 ms | 14.719 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 14.354 ms | 16.579 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 11.148 ms | 21.257 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 23.006 ms | 32.196 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 41.418 ms | 60.105 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 87.205 ms | 125.695 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 45.769 ms | 59.023 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 96.732 ms | 129.829 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 280.783 ms | 420.447 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 383.644 ms | 544.856 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.9.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 1.020 ms | 0.694 ms | 1.977 ms | 4.766 ms | 0.00 |
| 2 | solved | 1.050 ms | 0.911 ms | 1.064 ms | 5.945 ms | 10.00 |

> nonodream@1.9.0 bench:feedback
> node benchmarks/feedback-adaptation-benchmark.js

# NonoDream optional difficulty feedback diagnostic
Synthetic ratings only. This checks bounded controller direction, not human calibration.

| Example profile | Mastery | Ratings | Adjustment | Candidate percentile |
|---|---:|---:|---:|---:|
| newcomer · no feedback | 0.30 | 0 | +0.000 | 0.173 |
| newcomer · one too-easy | 0.30 | 1 | +0.090 | 0.263 |
| newcomer · repeated too-easy | 0.30 | 3 | +0.270 | 0.443 |
| steady · about right | 0.58 | 3 | +0.000 | 0.580 |
| experienced · no feedback | 0.90 | 0 | +0.000 | 0.900 |
| experienced · repeated too-hard | 0.90 | 3 | -0.270 | 0.630 |
| mixed recent feedback | 0.72 | 5 | -0.090 | 0.694 |

> nonodream@1.9.0 bench:progression
> node benchmarks/progression-benchmark.js

NonoDream adaptive progression benchmark
Synthetic controller checks only; not real human research.
Fast accurate expert : 5x5 -> 8x8 -> 12x12 -> 15x15
Slow careful player  : 5x5 -> 6x6 -> 7x7 -> 8x8 -> 9x9 -> 10x10
Fast but inaccurate  : next grid 5x5
Fast, low cell accuracy: next grid 6x6
Legacy fast, no accuracy: next grid 6x6
10x10 specialist     : remains 10x10 after "About right"
Struggling player    : graduates to 7x7 after three boards; logic stays gentle
Fast-lane pace signal: 0.000 (slow profile expected near 0)
7/7 synthetic persona assertions passed.

> nonodream@1.9.0 bench:calibration
> node benchmarks/difficulty-calibration-benchmark.js

NonoDream engine-relative difficulty calibration check
Samples: 440 (40 at each of 11 sizes), failures: 0
5x5: p10=8.036, p50=8.559, p90=10.04
6x6: p10=8.839, p50=10.053, p90=12.384
7x7: p10=10.175, p50=11.81, p90=14.74
8x8: p10=11.796, p50=13.452, p90=18.568
9x9: p10=13.954, p50=15.499, p90=29.237
10x10: p10=15.308, p50=17.437, p90=21.426
11x11: p10=17.381, p50=20.062, p90=30.895
12x12: p10=17.534, p50=20.554, p90=24.233
13x13: p10=20.935, p50=22.788, p90=33.734
14x14: p10=22.399, p50=26.541, p90=34.874
15x15: p10=23.173, p50=26.891, p90=35.691
11/11 size distributions valid; percentile maps are monotonic.
Reminder: engine-relative reference only, not human-calibrated.

> nonodream@1.9.0 bench:natural-start
> node benchmarks/cold-start-benchmark.js

NonoDream natural cold-start and first-observation benchmark
unclassified player: immediate=7x7 generationMastery=0.30 targetPercentile=0.173 contradictionBudget=0 pairBudget=0
after first completion: measuredMastery=0.327 outcomes=1
Natural cold-start checks passed.

> nonodream@1.9.0 bench:oracle
> node benchmarks/independent-oracle-benchmark.js

# Independent Nonogram differential benchmark
Oracle: separate row-mask enumeration with incremental column-prefix pruning and a 2,000,000-node per-case cap.
Compared: exact uniqueness and production logical-solver board against generated solution.
Cases: 96; grid sizes: 5x5 through 10x10; failures: 0
Independent oracle time: 282.22 ms; maximum case: 13.98 ms
Independent oracle DFS nodes: 47207; per-case cap: 2000000
Production solver time: 8.93 ms
Total wall time: 491.31 ms
Scope: exact independent differential check for this deterministic bounded sample, not a proof for all supported sizes or human-difficulty calibration.

> nonodream@1.9.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer             grid=15x15 mastery=0.646 pace=0.00 single=2 pair=1 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Patient accurate     grid=15x15 mastery=0.859 pace=0.00 single=3 pair=1 line=2 depth=0 route=7x7 -> 8x8 -> 9x9 -> 10x10 -> 11x11 -> 12x12 -> 13x13 -> 14x14 -> …
Fast experienced     grid=15x15 mastery=0.858 pace=1.00 single=14 pair=2 line=8 depth=1 route=7x7 -> 10x10 -> 14x14 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> …
Hint dependent       grid= 8x8  mastery=0.428 pace=0.00 single=7 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Fast but inaccurate  grid=10x10 mastery=0.544 pace=0.00 single=1 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
