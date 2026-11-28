
> nonodream@1.10.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run bench:calibration && npm run bench:natural-start && npm run bench:oracle && npm run bench:stress && npm run simulate


> nonodream@1.10.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.7 ms | 3.43 ms | 4.72 ms | 4.72 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.17 ms | 3.79 ms | 5.06 ms | 5.06 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.07 ms | 4.45 ms | 6.9 ms | 6.9 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.55 ms | 5.42 ms | 7.74 ms | 7.74 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.04 ms | 4.12 ms | 4.71 ms | 4.71 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.99 ms | 5.36 ms | 8.07 ms | 8.07 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6.79 ms | 7.62 ms | 8.15 ms | 8.15 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 10.19 ms | 8.79 ms | 13.16 ms | 13.16 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 26.2 ms | 28.73 ms | 36.62 ms | 36.62 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 35.02 ms | 24.32 ms | 61.05 ms | 61.05 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 58.98 ms | 50.65 ms | 99.28 ms | 99.28 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.04 ms | 2.53 ms | 2.71 ms | 2.71 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 4.41 ms | 4.52 ms | 6.62 ms | 6.62 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.47 ms | 2.84 ms | 6.24 ms | 6.24 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.62 ms | 3.34 ms | 5.05 ms | 5.05 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 7.96 ms | 3.45 ms | 16.96 ms | 16.96 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 14.92 ms | 7.72 ms | 31.59 ms | 31.59 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 20.44 ms | 16.8 ms | 30.01 ms | 30.01 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 43.52 ms | 51.83 ms | 58.08 ms | 58.08 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 47.26 ms | 58.23 ms | 60.59 ms | 60.59 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 73.34 ms | 61.63 ms | 123.75 ms | 123.75 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 57.62 ms | 51.25 ms | 81.56 ms | 81.56 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 6.1 ms | 5.3 ms | 8.11 ms | 8.11 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 2.67 ms | 1.38 ms | 5.57 ms | 5.57 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 12.22 ms | 6.16 ms | 28.57 ms | 28.57 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 26.27 ms | 15.67 ms | 55.5 ms | 55.5 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 40.59 ms | 30.28 ms | 75.97 ms | 75.97 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 99.3 ms | 85.63 ms | 155.81 ms | 155.81 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 131.86 ms | 148.96 ms | 154.43 ms | 154.43 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 145.7 ms | 141.69 ms | 198.99 ms | 198.99 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 203.04 ms | 277.83 ms | 295.39 ms | 295.39 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 340.76 ms | 300.63 ms | 504.32 ms | 504.32 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 335.07 ms | 253.19 ms | 578.27 ms | 578.27 ms |

> nonodream@1.10.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     2.47 ms  15 trace steps
PASS single-cell-contradiction-7x7          2.41 ms  27 trace steps
PASS two-cell-forcing-5x5                   2.30 ms  12 trace steps
PASS line-pattern-contradiction-5x5         1.01 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          7.22 ms  21 trace steps
PASS paired-line-consistency-5x5            1.07 ms  7 trace steps

6/6 fixtures passed.

> nonodream@1.10.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.050ms, median 0.024ms, P90 0.067ms, max 1.359ms
Paired-line: solved; mean 0.087ms, median 0.054ms, P90 0.138ms, max 0.569ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.10.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 3.04ms profile=baseline pairChecks=0
PASS nd13-05-2 0.32ms profile=developing pairChecks=0
PASS nd13-05-3 0.21ms profile=experienced pairChecks=0
PASS nd13-05-4 1.05ms profile=baseline pairChecks=0
PASS nd13-05-5 0.16ms profile=experienced pairChecks=0
PASS nd13-06-1 0.19ms profile=baseline pairChecks=0
PASS nd13-06-2 0.58ms profile=developing pairChecks=0
PASS nd13-06-3 0.26ms profile=experienced pairChecks=0
PASS nd13-06-4 0.35ms profile=baseline pairChecks=0
PASS nd13-06-5 0.21ms profile=experienced pairChecks=0
PASS nd13-07-1 1.19ms profile=baseline pairChecks=0
PASS nd13-07-2 0.18ms profile=developing pairChecks=0
PASS nd13-07-3 0.60ms profile=experienced pairChecks=0
PASS nd13-07-4 0.18ms profile=baseline pairChecks=0
PASS nd13-07-5 0.25ms profile=experienced pairChecks=0
PASS nd13-08-1 2.36ms profile=baseline pairChecks=0
PASS nd13-08-2 1.38ms profile=developing pairChecks=0
PASS nd13-08-3 0.81ms profile=experienced pairChecks=0
PASS nd13-08-4 1.44ms profile=baseline pairChecks=0
PASS nd13-08-5 0.44ms profile=experienced pairChecks=0
PASS nd13-09-1 0.39ms profile=baseline pairChecks=0
PASS nd13-09-2 0.77ms profile=developing pairChecks=0
PASS nd13-09-3 0.29ms profile=experienced pairChecks=0
PASS nd13-09-4 0.19ms profile=baseline pairChecks=0
PASS nd13-09-5 0.28ms profile=experienced pairChecks=0
PASS nd13-10-1 0.65ms profile=baseline pairChecks=0
PASS nd13-10-2 0.82ms profile=developing pairChecks=0
PASS nd13-10-3 0.30ms profile=experienced pairChecks=0
PASS nd13-10-4 0.56ms profile=baseline pairChecks=0
PASS nd13-10-5 0.32ms profile=experienced pairChecks=0
PASS nd13-11-1 0.89ms profile=baseline pairChecks=0
PASS nd13-11-2 1.41ms profile=developing pairChecks=0
PASS nd13-11-3 0.62ms profile=experienced pairChecks=0
PASS nd13-11-4 0.54ms profile=baseline pairChecks=0
PASS nd13-11-5 0.54ms profile=experienced pairChecks=0
PASS nd13-12-1 3.17ms profile=baseline pairChecks=0
PASS nd13-12-2 2.24ms profile=developing pairChecks=0
PASS nd13-12-3 2.58ms profile=experienced pairChecks=0
PASS nd13-12-4 0.76ms profile=baseline pairChecks=0
PASS nd13-12-5 3.35ms profile=experienced pairChecks=0
PASS nd13-13-1 1.19ms profile=baseline pairChecks=0
PASS nd13-13-2 1.14ms profile=developing pairChecks=0
PASS nd13-13-3 1.83ms profile=experienced pairChecks=0
PASS nd13-13-4 3.57ms profile=baseline pairChecks=0
PASS nd13-13-5 2.14ms profile=experienced pairChecks=0
PASS nd13-14-1 4.53ms profile=baseline pairChecks=0
PASS nd13-14-2 14.65ms profile=developing pairChecks=0
PASS nd13-14-3 1.22ms profile=experienced pairChecks=0
PASS nd13-14-4 3.78ms profile=baseline pairChecks=0
PASS nd13-14-5 2.03ms profile=experienced pairChecks=0
PASS nd13-15-1 6.85ms profile=baseline pairChecks=0
PASS nd13-15-2 1.65ms profile=developing pairChecks=0
PASS nd13-15-3 1.59ms profile=experienced pairChecks=0
PASS nd13-15-4 1.98ms profile=baseline pairChecks=0
PASS nd13-15-5 2.57ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.96ms, max 3.04ms
6x6: 5 cases, avg 0.32ms, max 0.58ms
7x7: 5 cases, avg 0.48ms, max 1.19ms
8x8: 5 cases, avg 1.29ms, max 2.36ms
9x9: 5 cases, avg 0.39ms, max 0.77ms
10x10: 5 cases, avg 0.53ms, max 0.82ms
11x11: 5 cases, avg 0.80ms, max 1.41ms
12x12: 5 cases, avg 2.42ms, max 3.35ms
13x13: 5 cases, avg 1.97ms, max 3.57ms
14x14: 5 cases, avg 5.24ms, max 14.65ms
15x15: 5 cases, avg 2.93ms, max 6.85ms
55/55 passed in 92.73ms

> nonodream@1.10.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 3.157 ms | 20.997 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 1.435 ms | 2.538 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.668 ms | 3.929 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.981 ms | 5.686 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 2.36 ms | 4.467 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 5.929 ms | 13.587 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 7.474 ms | 17.788 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 6.014 ms | 13.002 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 13.673 ms | 32.353 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 20.826 ms | 47.273 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 63.796 ms | 125.895 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.10.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 11.215 ms | 24.604 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 6.453 ms | 11.417 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 6.289 ms | 10.937 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 5.411 ms | 6.534 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 6.69 ms | 7.049 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 20.639 ms | 33.206 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 33.234 ms | 55.226 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 64.462 ms | 99.827 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 57.493 ms | 111.252 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 49.821 ms | 71.728 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 193.683 ms | 390.973 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 2.68 ms | 3.308 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 2.174 ms | 3.272 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 6.672 ms | 8.534 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 11.791 ms | 12.951 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 11.064 ms | 16.307 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 12.097 ms | 20.52 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 53.359 ms | 81.826 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 37.952 ms | 46.198 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 103.477 ms | 178.871 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 219.153 ms | 269.21 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 279.733 ms | 458.316 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 8.562 ms | 20.41 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 10.624 ms | 19.34 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 23.134 ms | 25.099 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 10.923 ms | 17.737 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 33.663 ms | 60.515 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 43.481 ms | 72.822 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 71.718 ms | 93.836 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 52.107 ms | 68.425 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 100.108 ms | 137.963 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 266.441 ms | 391.746 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 381.753 ms | 548.333 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.10.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 1.171 ms | 0.771 ms | 3.259 ms | 4.082 ms | 0.00 |
| 2 | solved | 1.027 ms | 0.959 ms | 1.317 ms | 1.706 ms | 10.00 |

> nonodream@1.10.0 bench:feedback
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

> nonodream@1.10.0 bench:progression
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

> nonodream@1.10.0 bench:calibration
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

> nonodream@1.10.0 bench:natural-start
> node benchmarks/cold-start-benchmark.js

NonoDream natural cold-start and first-observation benchmark
unclassified player: immediate=7x7 generationMastery=0.30 targetPercentile=0.173 contradictionBudget=0 pairBudget=0
after first completion: measuredMastery=0.327 outcomes=1
Natural cold-start checks passed.

> nonodream@1.10.0 bench:oracle
> node benchmarks/independent-oracle-benchmark.js

# Independent Nonogram differential benchmark
Oracle: separate row-mask enumeration with incremental column-prefix pruning; it does not call production solver or uniqueness helpers.
Compared: exact uniqueness and production logical-solver board against generated solution.

| Grid | Cases | Oracle cap / case | DFS nodes | Oracle total | Oracle max | Max nodes |
|---|---:|---:|---:|---:|---:|---:|
| 5×5 | 20 | 2,000,000 | 1,110 | 27.48 ms | 11.39 ms | 129 |
| 6×6 | 20 | 2,000,000 | 2,404 | 13.29 ms | 2.50 ms | 657 |
| 7×7 | 20 | 2,000,000 | 4,866 | 21.24 ms | 1.93 ms | 810 |
| 8×8 | 12 | 2,000,000 | 5,932 | 25.62 ms | 3.12 ms | 2,391 |
| 9×9 | 12 | 2,000,000 | 20,631 | 65.62 ms | 6.97 ms | 5,208 |
| 10×10 | 12 | 2,000,000 | 12,264 | 145.72 ms | 16.56 ms | 3,337 |
| 11×11 | 6 | 5,000,000 | 20,709 | 174.80 ms | 43.70 ms | 7,264 |
| 12×12 | 6 | 5,000,000 | 27,227 | 350.25 ms | 63.67 ms | 12,250 |
| 13×13 | 6 | 5,000,000 | 121,491 | 863.48 ms | 191.96 ms | 91,159 |
| 14×14 | 6 | 5,000,000 | 90,802 | 1903.18 ms | 368.12 ms | 30,428 |
| 15×15 | 6 | 5,000,000 | 507,829 | 4830.73 ms | 1107.29 ms | 315,063 |

Cases: 126; sizes: 5×5–15×15; failures: 0
Independent oracle time: 8421.41 ms; maximum case: 1107.29 ms
Independent oracle DFS nodes: 815,265; maximum nodes in a case: 315,063
Production solver time: 26.95 ms
Total wall time: 9770.41 ms
Scope: exact independent differential check for a deterministic bounded sample, not a proof for every puzzle or human-difficulty calibration.

> nonodream@1.10.0 bench:stress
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
| Mean latency | 584.71 ms |
| Median latency | 345.54 ms |
| P90 latency | 1414.77 ms |
| Maximum latency | 1414.77 ms |
| Maximum observed heap-used increase before GC | 12464.2 KiB |
| Maximum retained heap delta after forced GC | 168.9 KiB |
| Maximum retained external-memory delta after forced GC | 0.0 KiB |
| Maximum RSS delta during measured generation | 19852.0 KiB |

GC available: yes (explicit GC used between samples).
Memory values are Node process observations, not browser heap peaks, Android device measurements or device-independent guarantees.
A negative retained delta can occur when garbage collection releases previously retained runtime objects; it is not a negative allocation.

> nonodream@1.10.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer             grid=15x15 mastery=0.646 pace=0.00 single=2 pair=1 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Patient accurate     grid=15x15 mastery=0.859 pace=0.00 single=3 pair=1 line=2 depth=0 route=7x7 -> 8x8 -> 9x9 -> 10x10 -> 11x11 -> 12x12 -> 13x13 -> 14x14 -> …
Fast experienced     grid=15x15 mastery=0.858 pace=1.00 single=14 pair=2 line=8 depth=1 route=7x7 -> 10x10 -> 14x14 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> …
Hint dependent       grid= 8x8  mastery=0.428 pace=0.00 single=7 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Fast but inaccurate  grid=10x10 mastery=0.544 pace=0.00 single=1 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
