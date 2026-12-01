
> nonodream@1.11.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run bench:calibration && npm run bench:natural-start && npm run bench:oracle && npm run bench:soundness && npm run bench:stress && npm run simulate


> nonodream@1.11.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.46 ms | 3.76 ms | 3.93 ms | 3.93 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.93 ms | 5.23 ms | 5.62 ms | 5.62 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.01 ms | 4.46 ms | 7.08 ms | 7.08 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.82 ms | 4.11 ms | 7.22 ms | 7.22 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.2 ms | 3.11 ms | 3.43 ms | 3.43 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.07 ms | 4.87 ms | 5.8 ms | 5.8 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 7.16 ms | 7.58 ms | 8.91 ms | 8.91 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 9.26 ms | 9.29 ms | 9.31 ms | 9.31 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 24.7 ms | 28.73 ms | 31.92 ms | 31.92 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 32.82 ms | 25.82 ms | 49.75 ms | 49.75 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 56.95 ms | 45.36 ms | 94.09 ms | 94.09 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 1.68 ms | 2.02 ms | 2.19 ms | 2.19 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 5.91 ms | 7.42 ms | 8.19 ms | 8.19 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 4.1 ms | 3.91 ms | 6.17 ms | 6.17 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 4.69 ms | 4.41 ms | 7.04 ms | 7.04 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 9.64 ms | 4.29 ms | 21.63 ms | 21.63 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 11.48 ms | 8.44 ms | 17.68 ms | 17.68 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 14.53 ms | 14.25 ms | 18.81 ms | 18.81 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 36.45 ms | 27.73 ms | 54.84 ms | 54.84 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 47.49 ms | 58.14 ms | 62.03 ms | 62.03 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 74.26 ms | 74.99 ms | 105.12 ms | 105.12 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 58.36 ms | 48.08 ms | 86.21 ms | 86.21 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 6.94 ms | 6.87 ms | 7.25 ms | 7.25 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 4.18 ms | 2.46 ms | 9.01 ms | 9.01 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 10.99 ms | 6.32 ms | 24.77 ms | 24.77 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 44.82 ms | 19.55 ms | 104.17 ms | 104.17 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 54.98 ms | 44.8 ms | 101.98 ms | 101.98 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 124.4 ms | 67.4 ms | 244.03 ms | 244.03 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 165.42 ms | 130.21 ms | 241.05 ms | 241.05 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 151.22 ms | 155.24 ms | 194.02 ms | 194.02 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 170.6 ms | 217.56 ms | 256.59 ms | 256.59 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 385.75 ms | 312.92 ms | 549.56 ms | 549.56 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 352.79 ms | 264.19 ms | 622.5 ms | 622.5 ms |

> nonodream@1.11.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     2.06 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.86 ms  27 trace steps
PASS two-cell-forcing-5x5                   1.70 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.94 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          5.90 ms  21 trace steps
PASS paired-line-consistency-5x5            0.85 ms  7 trace steps

6/6 fixtures passed.

> nonodream@1.11.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.053ms, median 0.024ms, P90 0.067ms, max 1.789ms
Paired-line: solved; mean 0.093ms, median 0.059ms, P90 0.174ms, max 0.667ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.11.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 2.78ms profile=baseline pairChecks=0
PASS nd13-05-2 0.40ms profile=developing pairChecks=0
PASS nd13-05-3 0.14ms profile=experienced pairChecks=0
PASS nd13-05-4 1.22ms profile=baseline pairChecks=0
PASS nd13-05-5 0.21ms profile=experienced pairChecks=0
PASS nd13-06-1 0.30ms profile=baseline pairChecks=0
PASS nd13-06-2 0.65ms profile=developing pairChecks=0
PASS nd13-06-3 0.28ms profile=experienced pairChecks=0
PASS nd13-06-4 0.33ms profile=baseline pairChecks=0
PASS nd13-06-5 0.22ms profile=experienced pairChecks=0
PASS nd13-07-1 1.10ms profile=baseline pairChecks=0
PASS nd13-07-2 0.29ms profile=developing pairChecks=0
PASS nd13-07-3 0.70ms profile=experienced pairChecks=0
PASS nd13-07-4 0.32ms profile=baseline pairChecks=0
PASS nd13-07-5 0.38ms profile=experienced pairChecks=0
PASS nd13-08-1 2.60ms profile=baseline pairChecks=0
PASS nd13-08-2 1.32ms profile=developing pairChecks=0
PASS nd13-08-3 0.87ms profile=experienced pairChecks=0
PASS nd13-08-4 1.49ms profile=baseline pairChecks=0
PASS nd13-08-5 0.62ms profile=experienced pairChecks=0
PASS nd13-09-1 0.77ms profile=baseline pairChecks=0
PASS nd13-09-2 1.70ms profile=developing pairChecks=0
PASS nd13-09-3 0.96ms profile=experienced pairChecks=0
PASS nd13-09-4 1.26ms profile=baseline pairChecks=0
PASS nd13-09-5 2.07ms profile=experienced pairChecks=0
PASS nd13-10-1 0.46ms profile=baseline pairChecks=0
PASS nd13-10-2 0.63ms profile=developing pairChecks=0
PASS nd13-10-3 0.33ms profile=experienced pairChecks=0
PASS nd13-10-4 2.09ms profile=baseline pairChecks=0
PASS nd13-10-5 0.64ms profile=experienced pairChecks=0
PASS nd13-11-1 4.03ms profile=baseline pairChecks=0
PASS nd13-11-2 1.37ms profile=developing pairChecks=0
PASS nd13-11-3 0.46ms profile=experienced pairChecks=0
PASS nd13-11-4 0.98ms profile=baseline pairChecks=0
PASS nd13-11-5 0.70ms profile=experienced pairChecks=0
PASS nd13-12-1 6.23ms profile=baseline pairChecks=0
PASS nd13-12-2 5.87ms profile=developing pairChecks=0
PASS nd13-12-3 5.91ms profile=experienced pairChecks=0
PASS nd13-12-4 0.47ms profile=baseline pairChecks=0
PASS nd13-12-5 3.19ms profile=experienced pairChecks=0
PASS nd13-13-1 1.25ms profile=baseline pairChecks=0
PASS nd13-13-2 1.31ms profile=developing pairChecks=0
PASS nd13-13-3 1.68ms profile=experienced pairChecks=0
PASS nd13-13-4 3.13ms profile=baseline pairChecks=0
PASS nd13-13-5 1.80ms profile=experienced pairChecks=0
PASS nd13-14-1 3.76ms profile=baseline pairChecks=0
PASS nd13-14-2 14.11ms profile=developing pairChecks=0
PASS nd13-14-3 1.30ms profile=experienced pairChecks=0
PASS nd13-14-4 4.25ms profile=baseline pairChecks=0
PASS nd13-14-5 1.20ms profile=experienced pairChecks=0
PASS nd13-15-1 5.39ms profile=baseline pairChecks=0
PASS nd13-15-2 1.46ms profile=developing pairChecks=0
PASS nd13-15-3 1.59ms profile=experienced pairChecks=0
PASS nd13-15-4 2.04ms profile=baseline pairChecks=0
PASS nd13-15-5 3.57ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.95ms, max 2.78ms
6x6: 5 cases, avg 0.36ms, max 0.65ms
7x7: 5 cases, avg 0.56ms, max 1.10ms
8x8: 5 cases, avg 1.38ms, max 2.60ms
9x9: 5 cases, avg 1.35ms, max 2.07ms
10x10: 5 cases, avg 0.83ms, max 2.09ms
11x11: 5 cases, avg 1.51ms, max 4.03ms
12x12: 5 cases, avg 4.34ms, max 6.23ms
13x13: 5 cases, avg 1.83ms, max 3.13ms
14x14: 5 cases, avg 4.92ms, max 14.11ms
15x15: 5 cases, avg 2.81ms, max 5.39ms
55/55 passed in 111.72ms

> nonodream@1.11.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 2.714 ms | 15.851 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 1.393 ms | 2.97 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 2.137 ms | 5.992 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 2.137 ms | 7.209 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 2.475 ms | 3.962 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 5.829 ms | 11.939 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 9.146 ms | 28.865 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 6.098 ms | 11.905 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 14.715 ms | 30.452 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 19.49 ms | 43.573 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 56.035 ms | 115.156 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.11.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 10.616 ms | 21.089 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 4.402 ms | 5.924 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 4.518 ms | 7.301 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 5.114 ms | 6.311 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 6.485 ms | 7.488 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 12.867 ms | 21.077 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 33.849 ms | 52.955 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 25.542 ms | 32.581 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 22.648 ms | 28.346 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 46.968 ms | 67.755 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 175.937 ms | 329.855 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.999 ms | 2.06 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.372 ms | 1.918 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 4.646 ms | 5.136 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 9.661 ms | 10.154 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 10.211 ms | 15.815 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 11.18 ms | 18.657 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 49.681 ms | 71.837 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 38.729 ms | 45.052 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 92.877 ms | 148.538 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 218.856 ms | 273.422 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 294.493 ms | 466.198 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 9.061 ms | 20.978 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 9.074 ms | 15.129 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 15.494 ms | 17.732 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 6.572 ms | 12.407 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 17.862 ms | 28.022 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 31.904 ms | 51.627 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 78.679 ms | 110.734 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 49.151 ms | 59.592 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 94.428 ms | 121.335 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 293.294 ms | 447.968 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 435.554 ms | 564.979 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.11.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 1.070 ms | 0.744 ms | 1.583 ms | 5.230 ms | 0.00 |
| 2 | solved | 1.683 ms | 1.690 ms | 2.592 ms | 3.333 ms | 10.00 |

> nonodream@1.11.0 bench:feedback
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

> nonodream@1.11.0 bench:progression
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

> nonodream@1.11.0 bench:calibration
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

> nonodream@1.11.0 bench:natural-start
> node benchmarks/cold-start-benchmark.js

NonoDream natural cold-start and first-observation benchmark
unclassified player: immediate=7x7 generationMastery=0.30 targetPercentile=0.173 contradictionBudget=0 pairBudget=0
after first completion: measuredMastery=0.327 outcomes=1
Natural cold-start checks passed.

> nonodream@1.11.0 bench:oracle
> node benchmarks/independent-oracle-benchmark.js

# Independent Nonogram differential benchmark
Oracle: separate row-mask enumeration with incremental column-prefix pruning; it does not call production solver or uniqueness helpers.
Compared: exact uniqueness and production logical-solver board against generated solution.

| Grid | Cases | Oracle cap / case | DFS nodes | Oracle total | Oracle max | Max nodes |
|---|---:|---:|---:|---:|---:|---:|
| 5×5 | 20 | 2,000,000 | 1,110 | 8.89 ms | 2.07 ms | 129 |
| 6×6 | 20 | 2,000,000 | 2,404 | 14.40 ms | 3.12 ms | 657 |
| 7×7 | 20 | 2,000,000 | 4,866 | 21.98 ms | 1.73 ms | 810 |
| 8×8 | 12 | 2,000,000 | 5,932 | 25.56 ms | 2.84 ms | 2,391 |
| 9×9 | 12 | 2,000,000 | 20,631 | 68.19 ms | 7.02 ms | 5,208 |
| 10×10 | 12 | 2,000,000 | 12,264 | 149.38 ms | 18.42 ms | 3,337 |
| 11×11 | 6 | 5,000,000 | 20,709 | 173.10 ms | 38.43 ms | 7,264 |
| 12×12 | 6 | 5,000,000 | 27,227 | 375.95 ms | 69.46 ms | 12,250 |
| 13×13 | 6 | 5,000,000 | 121,491 | 871.09 ms | 204.47 ms | 91,159 |
| 14×14 | 6 | 5,000,000 | 90,802 | 1807.20 ms | 326.76 ms | 30,428 |
| 15×15 | 6 | 5,000,000 | 507,829 | 4558.78 ms | 1114.58 ms | 315,063 |

Cases: 126; sizes: 5×5–15×15; failures: 0
Independent oracle time: 8074.54 ms; maximum case: 1114.58 ms
Independent oracle DFS nodes: 815,265; maximum nodes in a case: 315,063
Production solver time: 25.10 ms
Total wall time: 9362.49 ms
Scope: exact independent differential check for a deterministic bounded sample, not a proof for every puzzle or human-difficulty calibration.

> nonodream@1.11.0 bench:soundness
> node benchmarks/proof-soundness-property-benchmark.js

# NonoDream randomized proof-soundness property benchmark
Runtime: v22.16.0; linux/x64
Method: deterministic random valid solution grids -> exact row/column clues -> randomly revealed correct partial boards -> production solver with bounded proof techniques.
Invariant: solver must not contradict a known-valid partial board, alter a revealed cell, or commit any value that differs from the known completion.
This checks soundness against known completions; it does not prove completeness, uniqueness or human difficulty.

| Grid | Cases | Average solver time |
|---|---:|---:|
| 5×5 | 60 | 0.407 ms |
| 7×7 | 60 | 0.454 ms |
| 10×10 | 60 | 1.685 ms |
| 12×12 | 60 | 2.239 ms |
| 15×15 | 60 | 7.642 ms |

Total cases: 300; contradictions: 0; wrong commitments: 0; solved: 239; safely stalled: 61
Solver CPU time total: 745.61 ms; maximum case: 66.18 ms; benchmark wall time: 770.07 ms
Technique trace steps:
- line-overlap: 1235
- line-pattern-contradiction-proof: 11
- paired-line-consistency: 18
- single-cell-contradiction-proof: 22
- single-line-pattern: 2895
PASS: 300/300 known-valid partial-board cases preserved all soundness invariants.

> nonodream@1.11.0 bench:stress
> node --expose-gc benchmarks/performance-stress-benchmark.js

# NonoDream 15×15 adaptive generation stress and memory benchmark
Runtime: v22.16.0; linux/x64; 8 measured runs; 3 candidates requested per run.
Path includes puzzle generation, clue/shape gates, production solver, uniqueness, trace analysis, difficulty ranking and novelty tie-breakers.
Profile: experienced mastery 0.95 with technique-specific evidence; grid size fixed at 15×15.

| Measure | Result |
|---|---:|
| Successful generation runs | 8/8 |
| Candidate validations | 24 |
| Candidate failures | 0 |
| Nested line-pattern probes (selected candidates) | 0 |
| Mean latency | 620.94 ms |
| Median latency | 494.76 ms |
| P90 latency | 1491.48 ms |
| Maximum latency | 1491.48 ms |
| Maximum observed heap-used increase before GC | 8892.1 KiB |
| Maximum retained heap delta after forced GC | 215.6 KiB |
| Maximum retained external-memory delta after forced GC | 0.0 KiB |
| Maximum RSS delta during measured generation | 24716.0 KiB |

GC available: yes (explicit GC used between samples).
Memory values are Node process observations, not browser heap peaks, Android device measurements or device-independent guarantees.
A negative retained delta can occur when garbage collection releases previously retained runtime objects; it is not a negative allocation.

> nonodream@1.11.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer             grid=15x15 mastery=0.646 pace=0.00 single=2 pair=1 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Patient accurate     grid=15x15 mastery=0.859 pace=0.00 single=3 pair=1 line=2 depth=0 route=7x7 -> 8x8 -> 9x9 -> 10x10 -> 11x11 -> 12x12 -> 13x13 -> 14x14 -> …
Fast experienced     grid=15x15 mastery=0.858 pace=1.00 single=14 pair=2 line=8 depth=1 route=7x7 -> 10x10 -> 14x14 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> …
Hint dependent       grid= 8x8  mastery=0.428 pace=0.00 single=7 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Fast but inaccurate  grid=10x10 mastery=0.544 pace=0.00 single=1 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
