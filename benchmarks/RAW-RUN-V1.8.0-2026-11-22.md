
> nonodream@1.8.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run bench:calibration && npm run bench:natural-start && npm run bench:oracle && npm run simulate


> nonodream@1.8.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.91 ms | 1.9 ms | 2.35 ms | 2.35 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.75 ms | 1.62 ms | 2.16 ms | 2.16 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.33 ms | 3.52 ms | 3.83 ms | 3.83 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.85 ms | 2.77 ms | 3.27 ms | 3.27 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.51 ms | 2.49 ms | 2.99 ms | 2.99 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.88 ms | 4.05 ms | 4.78 ms | 4.78 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.48 ms | 4.44 ms | 5.79 ms | 5.79 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6 ms | 6.11 ms | 6.24 ms | 6.24 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 13.63 ms | 14.24 ms | 18.21 ms | 18.21 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 19.59 ms | 15 ms | 31.62 ms | 31.62 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 35.76 ms | 34.76 ms | 53.64 ms | 53.64 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 1.5 ms | 1.86 ms | 1.89 ms | 1.89 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.85 ms | 2.78 ms | 3.7 ms | 3.7 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.86 ms | 2.39 ms | 4.94 ms | 4.94 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.59 ms | 2.5 ms | 3.72 ms | 3.72 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 5.07 ms | 2.66 ms | 10.43 ms | 10.43 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 7.03 ms | 5.87 ms | 11.97 ms | 11.97 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 8 ms | 6.14 ms | 11.79 ms | 11.79 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 18.29 ms | 18.2 ms | 19.14 ms | 19.14 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 33.49 ms | 39.58 ms | 43.85 ms | 43.85 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 43.05 ms | 35.37 ms | 69.34 ms | 69.34 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 37.37 ms | 32.73 ms | 55.68 ms | 55.68 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 3.92 ms | 3.51 ms | 4.9 ms | 4.9 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 2.09 ms | 1.17 ms | 4.16 ms | 4.16 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 6.19 ms | 4.12 ms | 13.56 ms | 13.56 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 17.72 ms | 10.82 ms | 35.62 ms | 35.62 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 28.63 ms | 21.92 ms | 52.62 ms | 52.62 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 67.09 ms | 47.78 ms | 109.47 ms | 109.47 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 94.28 ms | 91.58 ms | 126.21 ms | 126.21 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 101.35 ms | 102.61 ms | 134.97 ms | 134.97 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 105.3 ms | 132.39 ms | 159.65 ms | 159.65 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 241.67 ms | 204.77 ms | 366.38 ms | 366.38 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 232.21 ms | 169.13 ms | 403.42 ms | 403.42 ms |

> nonodream@1.8.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     1.54 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.31 ms  27 trace steps
PASS two-cell-forcing-5x5                   0.61 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.63 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          3.76 ms  21 trace steps
PASS paired-line-consistency-5x5            0.76 ms  7 trace steps

6/6 fixtures passed.

> nonodream@1.8.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.045ms, median 0.033ms, P90 0.083ms, max 0.555ms
Paired-line: solved; mean 0.062ms, median 0.044ms, P90 0.097ms, max 0.493ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.8.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 2.38ms profile=baseline pairChecks=0
PASS nd13-05-2 0.96ms profile=developing pairChecks=0
PASS nd13-05-3 0.12ms profile=experienced pairChecks=0
PASS nd13-05-4 0.10ms profile=baseline pairChecks=0
PASS nd13-05-5 0.11ms profile=experienced pairChecks=0
PASS nd13-06-1 0.13ms profile=baseline pairChecks=0
PASS nd13-06-2 0.43ms profile=developing pairChecks=0
PASS nd13-06-3 0.23ms profile=experienced pairChecks=0
PASS nd13-06-4 0.26ms profile=baseline pairChecks=0
PASS nd13-06-5 0.82ms profile=experienced pairChecks=0
PASS nd13-07-1 0.22ms profile=baseline pairChecks=0
PASS nd13-07-2 0.19ms profile=developing pairChecks=0
PASS nd13-07-3 0.47ms profile=experienced pairChecks=0
PASS nd13-07-4 0.16ms profile=baseline pairChecks=0
PASS nd13-07-5 0.30ms profile=experienced pairChecks=0
PASS nd13-08-1 1.06ms profile=baseline pairChecks=0
PASS nd13-08-2 0.57ms profile=developing pairChecks=0
PASS nd13-08-3 0.59ms profile=experienced pairChecks=0
PASS nd13-08-4 0.33ms profile=baseline pairChecks=0
PASS nd13-08-5 0.27ms profile=experienced pairChecks=0
PASS nd13-09-1 0.35ms profile=baseline pairChecks=0
PASS nd13-09-2 1.09ms profile=developing pairChecks=0
PASS nd13-09-3 0.42ms profile=experienced pairChecks=0
PASS nd13-09-4 0.23ms profile=baseline pairChecks=0
PASS nd13-09-5 0.22ms profile=experienced pairChecks=0
PASS nd13-10-1 0.39ms profile=baseline pairChecks=0
PASS nd13-10-2 0.38ms profile=developing pairChecks=0
PASS nd13-10-3 0.26ms profile=experienced pairChecks=0
PASS nd13-10-4 0.43ms profile=baseline pairChecks=0
PASS nd13-10-5 0.27ms profile=experienced pairChecks=0
PASS nd13-11-1 0.63ms profile=baseline pairChecks=0
PASS nd13-11-2 0.47ms profile=developing pairChecks=0
PASS nd13-11-3 0.38ms profile=experienced pairChecks=0
PASS nd13-11-4 0.49ms profile=baseline pairChecks=0
PASS nd13-11-5 0.37ms profile=experienced pairChecks=0
PASS nd13-12-1 2.34ms profile=baseline pairChecks=0
PASS nd13-12-2 1.08ms profile=developing pairChecks=0
PASS nd13-12-3 2.11ms profile=experienced pairChecks=0
PASS nd13-12-4 0.33ms profile=baseline pairChecks=0
PASS nd13-12-5 1.99ms profile=experienced pairChecks=0
PASS nd13-13-1 0.72ms profile=baseline pairChecks=0
PASS nd13-13-2 0.52ms profile=developing pairChecks=0
PASS nd13-13-3 1.26ms profile=experienced pairChecks=0
PASS nd13-13-4 1.68ms profile=baseline pairChecks=0
PASS nd13-13-5 0.90ms profile=experienced pairChecks=0
PASS nd13-14-1 1.92ms profile=baseline pairChecks=0
PASS nd13-14-2 6.69ms profile=developing pairChecks=0
PASS nd13-14-3 0.95ms profile=experienced pairChecks=0
PASS nd13-14-4 2.46ms profile=baseline pairChecks=0
PASS nd13-14-5 0.79ms profile=experienced pairChecks=0
PASS nd13-15-1 3.78ms profile=baseline pairChecks=0
PASS nd13-15-2 1.45ms profile=developing pairChecks=0
PASS nd13-15-3 0.95ms profile=experienced pairChecks=0
PASS nd13-15-4 1.35ms profile=baseline pairChecks=0
PASS nd13-15-5 2.03ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.73ms, max 2.38ms
6x6: 5 cases, avg 0.37ms, max 0.82ms
7x7: 5 cases, avg 0.27ms, max 0.47ms
8x8: 5 cases, avg 0.56ms, max 1.06ms
9x9: 5 cases, avg 0.46ms, max 1.09ms
10x10: 5 cases, avg 0.35ms, max 0.43ms
11x11: 5 cases, avg 0.47ms, max 0.63ms
12x12: 5 cases, avg 1.57ms, max 2.34ms
13x13: 5 cases, avg 1.01ms, max 1.68ms
14x14: 5 cases, avg 2.56ms, max 6.69ms
15x15: 5 cases, avg 1.91ms, max 3.78ms
55/55 passed in 58.13ms

> nonodream@1.8.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 1.905 ms | 12.111 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 0.751 ms | 1.246 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 0.984 ms | 1.654 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.319 ms | 3.91 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 1.545 ms | 2.836 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 3.824 ms | 7.954 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 5.1 ms | 12.608 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 4.148 ms | 7.854 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 9.398 ms | 20.525 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 14.615 ms | 51.281 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 38.29 ms | 81.74 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.8.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 7.007 ms | 16.232 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 2.318 ms | 3.764 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 2.742 ms | 4.165 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 3.121 ms | 4.177 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 4.032 ms | 4.326 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 7.208 ms | 11.743 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 19.054 ms | 30.457 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 15.079 ms | 20.459 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 17.543 ms | 29.017 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 33.326 ms | 49.507 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 107.246 ms | 189.857 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.346 ms | 1.452 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.011 ms | 1.384 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 3.258 ms | 3.644 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 5.993 ms | 7.56 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 5.643 ms | 8.969 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 10.897 ms | 18.274 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 28.381 ms | 37.281 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 25.876 ms | 30.449 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 47.331 ms | 73.159 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 144.647 ms | 183.787 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 193.575 ms | 345.283 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 5.537 ms | 12.103 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 5.497 ms | 8.773 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 8.817 ms | 10.685 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 5.136 ms | 9.227 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 12.825 ms | 21.168 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 26.954 ms | 45.58 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 51.354 ms | 75.881 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 34.417 ms | 44.876 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 61.118 ms | 69.752 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 201.447 ms | 303.356 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 265.07 ms | 378.079 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.8.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.640 ms | 0.506 ms | 0.810 ms | 2.045 ms | 0.00 |
| 2 | solved | 0.743 ms | 0.656 ms | 0.869 ms | 2.127 ms | 10.00 |

> nonodream@1.8.0 bench:feedback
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

> nonodream@1.8.0 bench:progression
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

> nonodream@1.8.0 bench:calibration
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

> nonodream@1.8.0 bench:natural-start
> node benchmarks/cold-start-benchmark.js

NonoDream natural cold-start and first-observation benchmark
unclassified player: immediate=7x7 generationMastery=0.30 targetPercentile=0.173 contradictionBudget=0 pairBudget=0
after first completion: measuredMastery=0.327 outcomes=1
Natural cold-start checks passed.

> nonodream@1.8.0 bench:oracle
> node benchmarks/independent-oracle-benchmark.js

# Independent Nonogram differential benchmark
Oracle: separate row-mask enumeration with incremental column-prefix pruning.
Compared: exact uniqueness and production logical-solver board against generated solution.
Cases: 60; grid sizes: 5x5, 6x6, 7x7; failures: 0
Independent oracle time: 27.65 ms
Production solver time: 3.72 ms
Total wall time: 79.40 ms
Scope: exact independent differential check for this bounded small-grid sample, not a proof for all supported sizes or human-difficulty calibration.

> nonodream@1.8.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer             grid=15x15 mastery=0.646 pace=0.00 single=2 pair=1 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Patient accurate     grid=15x15 mastery=0.859 pace=0.00 single=3 pair=1 line=2 depth=0 route=7x7 -> 8x8 -> 9x9 -> 10x10 -> 11x11 -> 12x12 -> 13x13 -> 14x14 -> …
Fast experienced     grid=15x15 mastery=0.858 pace=1.00 single=14 pair=2 line=8 depth=1 route=7x7 -> 10x10 -> 14x14 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> …
Hint dependent       grid= 8x8  mastery=0.428 pace=0.00 single=7 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Fast but inaccurate  grid=10x10 mastery=0.544 pace=0.00 single=1 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
