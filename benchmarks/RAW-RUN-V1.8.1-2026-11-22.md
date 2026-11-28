
> nonodream@1.8.1 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run bench:calibration && npm run bench:natural-start && npm run bench:oracle && npm run simulate


> nonodream@1.8.1 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.82 ms | 1.77 ms | 2.33 ms | 2.33 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.54 ms | 1.51 ms | 1.69 ms | 1.69 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.3 ms | 3.13 ms | 4 ms | 4 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.88 ms | 3.01 ms | 3.55 ms | 3.55 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.56 ms | 2.52 ms | 2.92 ms | 2.92 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.54 ms | 3.21 ms | 4.36 ms | 4.36 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.38 ms | 4.51 ms | 5.54 ms | 5.54 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6.29 ms | 6.49 ms | 6.5 ms | 6.5 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 13.15 ms | 14.08 ms | 16.93 ms | 16.93 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 19.63 ms | 14.72 ms | 31.36 ms | 31.36 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 35.64 ms | 32.6 ms | 53.69 ms | 53.69 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 1.33 ms | 1.59 ms | 1.73 ms | 1.73 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.4 ms | 3.82 ms | 4.44 ms | 4.44 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.76 ms | 1.84 ms | 5.06 ms | 5.06 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.51 ms | 2.73 ms | 3.47 ms | 3.47 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 5.46 ms | 2.48 ms | 11.67 ms | 11.67 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 8 ms | 5.6 ms | 15.24 ms | 15.24 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 9.03 ms | 6.9 ms | 13.6 ms | 13.6 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 19.41 ms | 17.31 ms | 26 ms | 26 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 29.41 ms | 35.65 ms | 39.28 ms | 39.28 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 45.22 ms | 40.83 ms | 69.37 ms | 69.37 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 38.59 ms | 33.82 ms | 56.35 ms | 56.35 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 3.91 ms | 3.79 ms | 4.25 ms | 4.25 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 2.16 ms | 1.84 ms | 3.66 ms | 3.66 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 7.48 ms | 4.13 ms | 17.35 ms | 17.35 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 18.17 ms | 11.01 ms | 39.06 ms | 39.06 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 25.65 ms | 18.66 ms | 47.8 ms | 47.8 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 58.52 ms | 41.63 ms | 98.2 ms | 98.2 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 84.17 ms | 86.04 ms | 103.23 ms | 103.23 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 111.52 ms | 105.49 ms | 160.19 ms | 160.19 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 115.75 ms | 140.51 ms | 176.89 ms | 176.89 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 250.37 ms | 210.24 ms | 392.58 ms | 392.58 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 231.83 ms | 173.01 ms | 400.13 ms | 400.13 ms |

> nonodream@1.8.1 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     1.70 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.31 ms  27 trace steps
PASS two-cell-forcing-5x5                   1.45 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.60 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          3.68 ms  21 trace steps
PASS paired-line-consistency-5x5            0.59 ms  7 trace steps

6/6 fixtures passed.

> nonodream@1.8.1 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.034ms, median 0.018ms, P90 0.050ms, max 0.730ms
Paired-line: solved; mean 0.064ms, median 0.044ms, P90 0.110ms, max 0.258ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.8.1 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 1.90ms profile=baseline pairChecks=0
PASS nd13-05-2 0.18ms profile=developing pairChecks=0
PASS nd13-05-3 0.10ms profile=experienced pairChecks=0
PASS nd13-05-4 1.15ms profile=baseline pairChecks=0
PASS nd13-05-5 0.12ms profile=experienced pairChecks=0
PASS nd13-06-1 0.28ms profile=baseline pairChecks=0
PASS nd13-06-2 0.39ms profile=developing pairChecks=0
PASS nd13-06-3 0.26ms profile=experienced pairChecks=0
PASS nd13-06-4 0.26ms profile=baseline pairChecks=0
PASS nd13-06-5 0.15ms profile=experienced pairChecks=0
PASS nd13-07-1 0.97ms profile=baseline pairChecks=0
PASS nd13-07-2 0.13ms profile=developing pairChecks=0
PASS nd13-07-3 0.52ms profile=experienced pairChecks=0
PASS nd13-07-4 0.14ms profile=baseline pairChecks=0
PASS nd13-07-5 0.19ms profile=experienced pairChecks=0
PASS nd13-08-1 1.02ms profile=baseline pairChecks=0
PASS nd13-08-2 0.63ms profile=developing pairChecks=0
PASS nd13-08-3 0.28ms profile=experienced pairChecks=0
PASS nd13-08-4 0.98ms profile=baseline pairChecks=0
PASS nd13-08-5 0.36ms profile=experienced pairChecks=0
PASS nd13-09-1 0.32ms profile=baseline pairChecks=0
PASS nd13-09-2 0.66ms profile=developing pairChecks=0
PASS nd13-09-3 0.42ms profile=experienced pairChecks=0
PASS nd13-09-4 0.26ms profile=baseline pairChecks=0
PASS nd13-09-5 0.24ms profile=experienced pairChecks=0
PASS nd13-10-1 0.37ms profile=baseline pairChecks=0
PASS nd13-10-2 0.38ms profile=developing pairChecks=0
PASS nd13-10-3 0.24ms profile=experienced pairChecks=0
PASS nd13-10-4 0.40ms profile=baseline pairChecks=0
PASS nd13-10-5 0.30ms profile=experienced pairChecks=0
PASS nd13-11-1 0.69ms profile=baseline pairChecks=0
PASS nd13-11-2 0.49ms profile=developing pairChecks=0
PASS nd13-11-3 0.31ms profile=experienced pairChecks=0
PASS nd13-11-4 0.36ms profile=baseline pairChecks=0
PASS nd13-11-5 0.31ms profile=experienced pairChecks=0
PASS nd13-12-1 2.87ms profile=baseline pairChecks=0
PASS nd13-12-2 1.71ms profile=developing pairChecks=0
PASS nd13-12-3 1.79ms profile=experienced pairChecks=0
PASS nd13-12-4 0.34ms profile=baseline pairChecks=0
PASS nd13-12-5 1.92ms profile=experienced pairChecks=0
PASS nd13-13-1 0.67ms profile=baseline pairChecks=0
PASS nd13-13-2 0.62ms profile=developing pairChecks=0
PASS nd13-13-3 1.25ms profile=experienced pairChecks=0
PASS nd13-13-4 1.23ms profile=baseline pairChecks=0
PASS nd13-13-5 0.61ms profile=experienced pairChecks=0
PASS nd13-14-1 1.67ms profile=baseline pairChecks=0
PASS nd13-14-2 7.41ms profile=developing pairChecks=0
PASS nd13-14-3 0.89ms profile=experienced pairChecks=0
PASS nd13-14-4 2.41ms profile=baseline pairChecks=0
PASS nd13-14-5 0.66ms profile=experienced pairChecks=0
PASS nd13-15-1 3.47ms profile=baseline pairChecks=0
PASS nd13-15-2 1.31ms profile=developing pairChecks=0
PASS nd13-15-3 0.92ms profile=experienced pairChecks=0
PASS nd13-15-4 1.32ms profile=baseline pairChecks=0
PASS nd13-15-5 2.00ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.69ms, max 1.90ms
6x6: 5 cases, avg 0.27ms, max 0.39ms
7x7: 5 cases, avg 0.39ms, max 0.97ms
8x8: 5 cases, avg 0.65ms, max 1.02ms
9x9: 5 cases, avg 0.38ms, max 0.66ms
10x10: 5 cases, avg 0.34ms, max 0.40ms
11x11: 5 cases, avg 0.43ms, max 0.69ms
12x12: 5 cases, avg 1.72ms, max 2.87ms
13x13: 5 cases, avg 0.87ms, max 1.25ms
14x14: 5 cases, avg 2.61ms, max 7.41ms
15x15: 5 cases, avg 1.80ms, max 3.47ms
55/55 passed in 55.13ms

> nonodream@1.8.1 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 1.907 ms | 12.712 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 1.237 ms | 6.8 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.123 ms | 1.932 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.372 ms | 3.967 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 1.56 ms | 2.831 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 3.81 ms | 7.694 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 5.516 ms | 14.847 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 3.964 ms | 7.527 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 9.494 ms | 20.509 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 13.109 ms | 38.647 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 37.711 ms | 78.775 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.8.1 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 7.821 ms | 16.314 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 2.346 ms | 3.64 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 3.237 ms | 5.109 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 3.819 ms | 5.498 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 4.492 ms | 4.753 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 8.25 ms | 13.098 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 21.06 ms | 32.644 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 16.588 ms | 21.956 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 18.598 ms | 29.67 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 33.583 ms | 48.293 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 111.145 ms | 203.75 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.557 ms | 2.044 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.046 ms | 1.405 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 3.204 ms | 3.952 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 5.801 ms | 7.087 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 5.341 ms | 8.539 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 7.629 ms | 12.377 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 24.118 ms | 32.605 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 25.178 ms | 29.261 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 45.285 ms | 73.165 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 135.322 ms | 174.266 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 178.799 ms | 304.201 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 5.123 ms | 11.592 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 5.544 ms | 8.266 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 11.719 ms | 13.018 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 6.429 ms | 10.969 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 10.105 ms | 14.31 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 23.052 ms | 39.914 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 47.853 ms | 64.281 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 34.607 ms | 49.144 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 61.737 ms | 70.533 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 190.527 ms | 274.641 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 269.067 ms | 379.068 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.8.1 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.742 ms | 0.530 ms | 0.948 ms | 3.534 ms | 0.00 |
| 2 | solved | 0.764 ms | 0.697 ms | 1.084 ms | 1.368 ms | 10.00 |

> nonodream@1.8.1 bench:feedback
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

> nonodream@1.8.1 bench:progression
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

> nonodream@1.8.1 bench:calibration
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

> nonodream@1.8.1 bench:natural-start
> node benchmarks/cold-start-benchmark.js

NonoDream natural cold-start and first-observation benchmark
unclassified player: immediate=7x7 generationMastery=0.30 targetPercentile=0.173 contradictionBudget=0 pairBudget=0
after first completion: measuredMastery=0.327 outcomes=1
Natural cold-start checks passed.

> nonodream@1.8.1 bench:oracle
> node benchmarks/independent-oracle-benchmark.js

# Independent Nonogram differential benchmark
Oracle: separate row-mask enumeration with incremental column-prefix pruning.
Compared: exact uniqueness and production logical-solver board against generated solution.
Cases: 60; grid sizes: 5x5, 6x6, 7x7; failures: 0
Independent oracle time: 25.94 ms
Production solver time: 3.07 ms
Total wall time: 69.31 ms
Scope: exact independent differential check for this bounded small-grid sample, not a proof for all supported sizes or human-difficulty calibration.

> nonodream@1.8.1 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer             grid=15x15 mastery=0.646 pace=0.00 single=2 pair=1 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Patient accurate     grid=15x15 mastery=0.859 pace=0.00 single=3 pair=1 line=2 depth=0 route=7x7 -> 8x8 -> 9x9 -> 10x10 -> 11x11 -> 12x12 -> 13x13 -> 14x14 -> …
Fast experienced     grid=15x15 mastery=0.858 pace=1.00 single=14 pair=2 line=8 depth=1 route=7x7 -> 10x10 -> 14x14 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> …
Hint dependent       grid= 8x8  mastery=0.428 pace=0.00 single=7 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Fast but inaccurate  grid=10x10 mastery=0.544 pace=0.00 single=1 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
