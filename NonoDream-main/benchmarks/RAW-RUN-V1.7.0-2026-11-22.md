
> nonodream@1.7.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run bench:calibration && npm run bench:natural-start && npm run simulate


> nonodream@1.7.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.73 ms | 1.76 ms | 2.12 ms | 2.12 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.6 ms | 2.15 ms | 4.23 ms | 4.23 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.18 ms | 3.51 ms | 3.76 ms | 3.76 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.67 ms | 2.86 ms | 3.11 ms | 3.11 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.26 ms | 2.27 ms | 2.27 ms | 2.27 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.17 ms | 2.88 ms | 3.94 ms | 3.94 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.22 ms | 4.49 ms | 5.15 ms | 5.15 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.77 ms | 5.91 ms | 6.28 ms | 6.28 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 12.49 ms | 12.65 ms | 16.98 ms | 16.98 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 20.33 ms | 15.17 ms | 31.85 ms | 31.85 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 36.28 ms | 33.08 ms | 56.83 ms | 56.83 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 1.54 ms | 1.84 ms | 1.98 ms | 1.98 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 5.07 ms | 5.17 ms | 7.35 ms | 7.35 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.06 ms | 1.79 ms | 6.44 ms | 6.44 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.98 ms | 3.27 ms | 4.19 ms | 4.19 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 5.1 ms | 2.65 ms | 10.31 ms | 10.31 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 7.42 ms | 5.18 ms | 13.48 ms | 13.48 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 10.09 ms | 8.07 ms | 15.05 ms | 15.05 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 18.7 ms | 18.3 ms | 19.97 ms | 19.97 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 32.62 ms | 41.08 ms | 43.58 ms | 43.58 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 47.38 ms | 42.07 ms | 72.1 ms | 72.1 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 37.75 ms | 33.79 ms | 55.01 ms | 55.01 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 4.14 ms | 4.45 ms | 4.51 ms | 4.51 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 1.81 ms | 1.13 ms | 3.33 ms | 3.33 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 6.95 ms | 4.2 ms | 15.73 ms | 15.73 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 18.5 ms | 12.41 ms | 37.77 ms | 37.77 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 25.42 ms | 18.77 ms | 47.51 ms | 47.51 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 59.64 ms | 39.33 ms | 101.8 ms | 101.8 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 98.31 ms | 95.9 ms | 110.54 ms | 110.54 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 103.44 ms | 115.92 ms | 128.95 ms | 128.95 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 102.96 ms | 124.65 ms | 158.29 ms | 158.29 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 267.54 ms | 200.58 ms | 422.44 ms | 422.44 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 237.15 ms | 170.61 ms | 418.95 ms | 418.95 ms |

> nonodream@1.7.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     1.59 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.48 ms  27 trace steps
PASS two-cell-forcing-5x5                   1.17 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.78 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          3.84 ms  21 trace steps
PASS paired-line-consistency-5x5            0.55 ms  7 trace steps

6/6 fixtures passed.

> nonodream@1.7.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.049ms, median 0.035ms, P90 0.075ms, max 0.541ms
Paired-line: solved; mean 0.067ms, median 0.046ms, P90 0.104ms, max 0.276ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.7.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 1.77ms profile=baseline pairChecks=0
PASS nd13-05-2 0.18ms profile=developing pairChecks=0
PASS nd13-05-3 0.13ms profile=experienced pairChecks=0
PASS nd13-05-4 0.90ms profile=baseline pairChecks=0
PASS nd13-05-5 0.13ms profile=experienced pairChecks=0
PASS nd13-06-1 0.13ms profile=baseline pairChecks=0
PASS nd13-06-2 0.39ms profile=developing pairChecks=0
PASS nd13-06-3 0.22ms profile=experienced pairChecks=0
PASS nd13-06-4 0.17ms profile=baseline pairChecks=0
PASS nd13-06-5 0.15ms profile=experienced pairChecks=0
PASS nd13-07-1 0.74ms profile=baseline pairChecks=0
PASS nd13-07-2 0.13ms profile=developing pairChecks=0
PASS nd13-07-3 0.47ms profile=experienced pairChecks=0
PASS nd13-07-4 0.14ms profile=baseline pairChecks=0
PASS nd13-07-5 0.19ms profile=experienced pairChecks=0
PASS nd13-08-1 1.04ms profile=baseline pairChecks=0
PASS nd13-08-2 0.52ms profile=developing pairChecks=0
PASS nd13-08-3 0.32ms profile=experienced pairChecks=0
PASS nd13-08-4 0.62ms profile=baseline pairChecks=0
PASS nd13-08-5 0.20ms profile=experienced pairChecks=0
PASS nd13-09-1 0.30ms profile=baseline pairChecks=0
PASS nd13-09-2 1.18ms profile=developing pairChecks=0
PASS nd13-09-3 0.37ms profile=experienced pairChecks=0
PASS nd13-09-4 0.23ms profile=baseline pairChecks=0
PASS nd13-09-5 0.28ms profile=experienced pairChecks=0
PASS nd13-10-1 0.59ms profile=baseline pairChecks=0
PASS nd13-10-2 0.42ms profile=developing pairChecks=0
PASS nd13-10-3 0.27ms profile=experienced pairChecks=0
PASS nd13-10-4 0.42ms profile=baseline pairChecks=0
PASS nd13-10-5 0.25ms profile=experienced pairChecks=0
PASS nd13-11-1 0.55ms profile=baseline pairChecks=0
PASS nd13-11-2 0.48ms profile=developing pairChecks=0
PASS nd13-11-3 0.33ms profile=experienced pairChecks=0
PASS nd13-11-4 0.40ms profile=baseline pairChecks=0
PASS nd13-11-5 0.37ms profile=experienced pairChecks=0
PASS nd13-12-1 2.06ms profile=baseline pairChecks=0
PASS nd13-12-2 0.95ms profile=developing pairChecks=0
PASS nd13-12-3 2.40ms profile=experienced pairChecks=0
PASS nd13-12-4 0.31ms profile=baseline pairChecks=0
PASS nd13-12-5 2.17ms profile=experienced pairChecks=0
PASS nd13-13-1 0.79ms profile=baseline pairChecks=0
PASS nd13-13-2 0.60ms profile=developing pairChecks=0
PASS nd13-13-3 1.04ms profile=experienced pairChecks=0
PASS nd13-13-4 1.24ms profile=baseline pairChecks=0
PASS nd13-13-5 0.63ms profile=experienced pairChecks=0
PASS nd13-14-1 2.06ms profile=baseline pairChecks=0
PASS nd13-14-2 7.58ms profile=developing pairChecks=0
PASS nd13-14-3 0.97ms profile=experienced pairChecks=0
PASS nd13-14-4 2.56ms profile=baseline pairChecks=0
PASS nd13-14-5 0.72ms profile=experienced pairChecks=0
PASS nd13-15-1 3.85ms profile=baseline pairChecks=0
PASS nd13-15-2 1.29ms profile=developing pairChecks=0
PASS nd13-15-3 0.91ms profile=experienced pairChecks=0
PASS nd13-15-4 3.52ms profile=baseline pairChecks=0
PASS nd13-15-5 3.11ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.62ms, max 1.77ms
6x6: 5 cases, avg 0.21ms, max 0.39ms
7x7: 5 cases, avg 0.33ms, max 0.74ms
8x8: 5 cases, avg 0.54ms, max 1.04ms
9x9: 5 cases, avg 0.47ms, max 1.18ms
10x10: 5 cases, avg 0.39ms, max 0.59ms
11x11: 5 cases, avg 0.42ms, max 0.55ms
12x12: 5 cases, avg 1.58ms, max 2.40ms
13x13: 5 cases, avg 0.86ms, max 1.24ms
14x14: 5 cases, avg 2.78ms, max 7.58ms
15x15: 5 cases, avg 2.54ms, max 3.85ms
55/55 passed in 58.84ms

> nonodream@1.7.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 3.63 ms | 31.426 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 0.938 ms | 2.081 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.248 ms | 3.138 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.635 ms | 4.306 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 1.833 ms | 3.63 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 4.14 ms | 9.631 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 6.55 ms | 16.349 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 8.154 ms | 18.979 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 10.788 ms | 22.739 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 14.867 ms | 38.81 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 43.544 ms | 82.66 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.7.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 7.415 ms | 17.665 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 3.222 ms | 5.881 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 2.942 ms | 4.448 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 3.8 ms | 5.789 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 4.253 ms | 4.792 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 8.095 ms | 13.426 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 23.798 ms | 38.068 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 17.798 ms | 23.843 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 15.865 ms | 19.201 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 32.018 ms | 46.076 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 121.058 ms | 229.357 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.293 ms | 1.438 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.012 ms | 1.375 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 3.303 ms | 4.009 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 6.155 ms | 7.09 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 5.767 ms | 9.059 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 7.893 ms | 12.452 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 28.98 ms | 40.083 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 24.841 ms | 28.953 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 62.303 ms | 115.312 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 151.899 ms | 188.707 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 186.45 ms | 325.151 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 5.326 ms | 11.932 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 5.17 ms | 8.565 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 9.436 ms | 10.369 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 4.584 ms | 8.371 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 10.426 ms | 14.8 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 21.573 ms | 33.693 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 53.796 ms | 75.709 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 34.253 ms | 41.152 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 56.785 ms | 66.187 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 198.152 ms | 289.77 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 263.624 ms | 371.816 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.7.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.703 ms | 0.526 ms | 1.052 ms | 1.868 ms | 0.00 |
| 2 | solved | 0.685 ms | 0.664 ms | 0.852 ms | 0.948 ms | 10.00 |

> nonodream@1.7.0 bench:feedback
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

> nonodream@1.7.0 bench:progression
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

> nonodream@1.7.0 bench:calibration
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

> nonodream@1.7.0 bench:natural-start
> node benchmarks/cold-start-benchmark.js

NonoDream natural cold-start and first-observation benchmark
unclassified player: immediate=7x7 generationMastery=0.30 targetPercentile=0.173 contradictionBudget=0 pairBudget=0
after first completion: measuredMastery=0.327 outcomes=1
Natural cold-start checks passed.

> nonodream@1.7.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer             grid=15x15 mastery=0.646 pace=0.00 single=2 pair=1 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Patient accurate     grid=15x15 mastery=0.859 pace=0.00 single=3 pair=1 line=2 depth=0 route=7x7 -> 8x8 -> 9x9 -> 10x10 -> 11x11 -> 12x12 -> 13x13 -> 14x14 -> …
Fast experienced     grid=15x15 mastery=0.858 pace=1.00 single=14 pair=2 line=8 depth=1 route=7x7 -> 10x10 -> 14x14 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> …
Hint dependent       grid= 8x8  mastery=0.428 pace=0.00 single=7 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Fast but inaccurate  grid=10x10 mastery=0.544 pace=0.00 single=1 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
