
> nonodream@1.13.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run bench:calibration && npm run bench:natural-start && npm run bench:oracle && npm run bench:soundness && npm run bench:three-line && npm run bench:expert-pool:smoke && npm run bench:stress && npm run simulate


> nonodream@1.13.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Three-line budget | Three-line checks avg | Patterns removed | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.86 ms | 1.62 ms | 2.54 ms | 2.54 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.91 ms | 1.82 ms | 2.37 ms | 2.37 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.86 ms | 2.98 ms | 3.4 ms | 3.4 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.02 ms | 3.3 ms | 3.61 ms | 3.61 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.64 ms | 2.69 ms | 2.72 ms | 2.72 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.37 ms | 3.36 ms | 4.07 ms | 4.07 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.71 ms | 4.67 ms | 5.81 ms | 5.81 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6.05 ms | 5.56 ms | 7.07 ms | 7.07 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 13.69 ms | 13.64 ms | 19.63 ms | 19.63 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 19.79 ms | 15.11 ms | 31.47 ms | 31.47 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 36.43 ms | 32.65 ms | 52.93 ms | 52.93 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.35 ms | 1.71 ms | 1.73 ms | 1.73 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.2 ms | 4.75 ms | 5.47 ms | 5.47 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.87 ms | 2.12 ms | 5.2 ms | 5.2 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.49 ms | 2.61 ms | 3.44 ms | 3.44 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.27 ms | 2.35 ms | 11.24 ms | 11.24 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6.94 ms | 5.37 ms | 12.32 ms | 12.32 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 8.12 ms | 6.62 ms | 11.97 ms | 11.97 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 21.62 ms | 17.64 ms | 34.88 ms | 34.88 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 38.31 ms | 37.26 ms | 61.41 ms | 61.41 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 44.63 ms | 42.99 ms | 66.21 ms | 66.21 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 37.61 ms | 33.04 ms | 55.68 ms | 55.68 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.4 ms | 4.35 ms | 4.87 ms | 4.87 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.23 ms | 1.06 ms | 4.67 ms | 4.67 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 7.58 ms | 4.88 ms | 16.9 ms | 16.9 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 21.39 ms | 16.84 ms | 41.95 ms | 41.95 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 30.93 ms | 26.18 ms | 54.6 ms | 54.6 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 59.65 ms | 39.95 ms | 100.17 ms | 100.17 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 87.21 ms | 86.85 ms | 108.37 ms | 108.37 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 105.18 ms | 98.01 ms | 150.47 ms | 150.47 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 104.98 ms | 133.38 ms | 157.42 ms | 157.42 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 256.25 ms | 214.13 ms | 391.11 ms | 391.11 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 240.47 ms | 184.26 ms | 416.5 ms | 416.5 ms |

> nonodream@1.13.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     1.64 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.28 ms  27 trace steps
PASS two-cell-forcing-5x5                   1.14 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.65 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          5.11 ms  21 trace steps
PASS paired-line-consistency-5x5            0.69 ms  7 trace steps
PASS three-line-consistency-5x5             1.19 ms  4 trace steps

7/7 fixtures passed.

> nonodream@1.13.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.029ms, median 0.017ms, P90 0.045ms, max 0.373ms
Paired-line: solved; mean 0.062ms, median 0.041ms, P90 0.103ms, max 0.228ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.13.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 2.27ms profile=baseline pairChecks=0
PASS nd13-05-2 0.17ms profile=developing pairChecks=0
PASS nd13-05-3 0.77ms profile=experienced pairChecks=0
PASS nd13-05-4 0.12ms profile=baseline pairChecks=0
PASS nd13-05-5 0.15ms profile=experienced pairChecks=0
PASS nd13-06-1 0.14ms profile=baseline pairChecks=0
PASS nd13-06-2 0.51ms profile=developing pairChecks=0
PASS nd13-06-3 0.22ms profile=experienced pairChecks=0
PASS nd13-06-4 0.18ms profile=baseline pairChecks=0
PASS nd13-06-5 0.16ms profile=experienced pairChecks=0
PASS nd13-07-1 0.76ms profile=baseline pairChecks=0
PASS nd13-07-2 0.13ms profile=developing pairChecks=0
PASS nd13-07-3 0.45ms profile=experienced pairChecks=0
PASS nd13-07-4 0.14ms profile=baseline pairChecks=0
PASS nd13-07-5 0.19ms profile=experienced pairChecks=0
PASS nd13-08-1 0.94ms profile=baseline pairChecks=0
PASS nd13-08-2 0.63ms profile=developing pairChecks=0
PASS nd13-08-3 0.50ms profile=experienced pairChecks=0
PASS nd13-08-4 0.60ms profile=baseline pairChecks=0
PASS nd13-08-5 0.20ms profile=experienced pairChecks=0
PASS nd13-09-1 0.30ms profile=baseline pairChecks=0
PASS nd13-09-2 1.53ms profile=developing pairChecks=0
PASS nd13-09-3 0.62ms profile=experienced pairChecks=0
PASS nd13-09-4 0.25ms profile=baseline pairChecks=0
PASS nd13-09-5 0.29ms profile=experienced pairChecks=0
PASS nd13-10-1 0.55ms profile=baseline pairChecks=0
PASS nd13-10-2 0.59ms profile=developing pairChecks=0
PASS nd13-10-3 0.43ms profile=experienced pairChecks=0
PASS nd13-10-4 0.84ms profile=baseline pairChecks=0
PASS nd13-10-5 0.43ms profile=experienced pairChecks=0
PASS nd13-11-1 0.96ms profile=baseline pairChecks=0
PASS nd13-11-2 0.82ms profile=developing pairChecks=0
PASS nd13-11-3 0.54ms profile=experienced pairChecks=0
PASS nd13-11-4 0.50ms profile=baseline pairChecks=0
PASS nd13-11-5 0.53ms profile=experienced pairChecks=0
PASS nd13-12-1 3.53ms profile=baseline pairChecks=0
PASS nd13-12-2 1.25ms profile=developing pairChecks=0
PASS nd13-12-3 2.05ms profile=experienced pairChecks=0
PASS nd13-12-4 0.31ms profile=baseline pairChecks=0
PASS nd13-12-5 2.37ms profile=experienced pairChecks=0
PASS nd13-13-1 0.83ms profile=baseline pairChecks=0
PASS nd13-13-2 0.53ms profile=developing pairChecks=0
PASS nd13-13-3 1.09ms profile=experienced pairChecks=0
PASS nd13-13-4 1.36ms profile=baseline pairChecks=0
PASS nd13-13-5 0.74ms profile=experienced pairChecks=0
PASS nd13-14-1 1.65ms profile=baseline pairChecks=0
PASS nd13-14-2 6.71ms profile=developing pairChecks=0
PASS nd13-14-3 0.86ms profile=experienced pairChecks=0
PASS nd13-14-4 2.46ms profile=baseline pairChecks=0
PASS nd13-14-5 0.84ms profile=experienced pairChecks=0
PASS nd13-15-1 3.45ms profile=baseline pairChecks=0
PASS nd13-15-2 1.25ms profile=developing pairChecks=0
PASS nd13-15-3 0.96ms profile=experienced pairChecks=0
PASS nd13-15-4 1.45ms profile=baseline pairChecks=0
PASS nd13-15-5 1.92ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.70ms, max 2.27ms
6x6: 5 cases, avg 0.24ms, max 0.51ms
7x7: 5 cases, avg 0.33ms, max 0.76ms
8x8: 5 cases, avg 0.57ms, max 0.94ms
9x9: 5 cases, avg 0.60ms, max 1.53ms
10x10: 5 cases, avg 0.57ms, max 0.84ms
11x11: 5 cases, avg 0.67ms, max 0.96ms
12x12: 5 cases, avg 1.90ms, max 3.53ms
13x13: 5 cases, avg 0.91ms, max 1.36ms
14x14: 5 cases, avg 2.50ms, max 6.71ms
15x15: 5 cases, avg 1.81ms, max 3.45ms
55/55 passed in 57.68ms

> nonodream@1.13.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 1.961 ms | 13.026 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 0.856 ms | 1.339 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.172 ms | 2.219 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.412 ms | 3.824 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 1.607 ms | 2.688 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 4.105 ms | 8.455 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 7.345 ms | 23.576 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 4.413 ms | 8.463 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 10.679 ms | 25.883 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 14.322 ms | 46.867 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 41.491 ms | 79.425 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.13.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 6.614 ms | 15.272 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 2.307 ms | 3.646 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 2.724 ms | 4.084 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 3.107 ms | 4.177 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 4.19 ms | 4.259 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 7.194 ms | 11.546 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 19.123 ms | 31.225 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 15.062 ms | 19.867 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 12.992 ms | 15.675 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 30.417 ms | 43.373 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 102.38 ms | 191.067 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.274 ms | 1.466 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.261 ms | 1.466 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 3.206 ms | 3.665 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 6.28 ms | 7.907 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 5.581 ms | 8.684 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 7.56 ms | 12.382 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 25.855 ms | 33.399 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 25.513 ms | 30.062 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 46.441 ms | 74.857 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 150.596 ms | 204.957 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 189.88 ms | 333.09 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 5.516 ms | 12.381 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 4.933 ms | 7.701 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 8.745 ms | 9.59 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 4.853 ms | 8.551 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 10.213 ms | 14.034 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 21.787 ms | 35.114 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 46.858 ms | 65.179 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 31.567 ms | 42.348 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 62.782 ms | 67.758 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 195.775 ms | 286.613 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 271.094 ms | 393.623 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.13.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.621 ms | 0.473 ms | 0.777 ms | 1.892 ms | 0.00 |
| 2 | solved | 0.649 ms | 0.622 ms | 0.742 ms | 1.191 ms | 10.00 |

> nonodream@1.13.0 bench:feedback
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

> nonodream@1.13.0 bench:progression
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

> nonodream@1.13.0 bench:calibration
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

> nonodream@1.13.0 bench:natural-start
> node benchmarks/cold-start-benchmark.js

NonoDream natural cold-start and first-observation benchmark
unclassified player: immediate=7x7 generationMastery=0.30 targetPercentile=0.173 contradictionBudget=0 pairBudget=0
after first completion: measuredMastery=0.327 outcomes=1
Natural cold-start checks passed.

> nonodream@1.13.0 bench:oracle
> node benchmarks/independent-oracle-benchmark.js

# Independent Nonogram differential benchmark
Oracle: independent row-mask enumeration with incremental crossing-line prefix pruning; selects rows or columns by estimated line-pattern branching, and does not call production solver or uniqueness helpers.
Compared: exact uniqueness and production logical-solver board against generated solution.

| Grid | Cases | Oracle cap / case | DFS nodes | Oracle total | Oracle max | Max nodes |
|---|---:|---:|---:|---:|---:|---:|
| 5×5 | 20 | 2,000,000 | 944 | 6.57 ms | 1.83 ms | 144 |
| 6×6 | 20 | 2,000,000 | 2,293 | 8.82 ms | 1.25 ms | 657 |
| 7×7 | 20 | 2,000,000 | 3,953 | 12.90 ms | 0.89 ms | 671 |
| 8×8 | 12 | 2,000,000 | 3,597 | 26.91 ms | 4.73 ms | 1,324 |
| 9×9 | 12 | 2,000,000 | 17,294 | 48.18 ms | 5.11 ms | 5,208 |
| 10×10 | 12 | 2,000,000 | 10,037 | 101.25 ms | 9.45 ms | 2,410 |
| 11×11 | 6 | 5,000,000 | 45,386 | 130.36 ms | 33.37 ms | 35,293 |
| 12×12 | 6 | 5,000,000 | 26,929 | 260.50 ms | 45.76 ms | 12,250 |
| 13×13 | 6 | 5,000,000 | 36,639 | 571.63 ms | 103.88 ms | 16,055 |
| 14×14 | 6 | 5,000,000 | 59,135 | 1268.01 ms | 222.76 ms | 30,428 |
| 15×15 | 6 | 5,000,000 | 599,658 | 3176.59 ms | 689.33 ms | 315,063 |

Cases: 126; sizes: 5×5–15×15; failures: 0
Independent oracle time: 5611.73 ms; maximum case: 689.33 ms
Independent oracle DFS nodes: 805,865; maximum nodes in a case: 315,063
Chosen primary orientation: rows 59; columns 67
Production solver time: 16.77 ms
Total wall time: 6464.99 ms
Scope: exact independent differential check for a deterministic bounded sample, not a proof for every puzzle or human-difficulty calibration.

> nonodream@1.13.0 bench:soundness
> node benchmarks/proof-soundness-property-benchmark.js

# NonoDream randomized proof-soundness property benchmark
Runtime: v22.16.0; linux/x64
Method: deterministic random valid solution grids -> exact row/column clues -> randomly revealed correct partial boards -> production solver with bounded proof techniques.
Invariant: solver must not contradict a known-valid partial board, alter a revealed cell, or commit any value that differs from the known completion.
This checks soundness against known completions; it does not prove completeness, uniqueness or human difficulty.

| Grid | Cases | Average solver time |
|---|---:|---:|
| 5×5 | 60 | 0.230 ms |
| 7×7 | 60 | 0.204 ms |
| 10×10 | 60 | 0.848 ms |
| 12×12 | 60 | 1.415 ms |
| 15×15 | 60 | 4.666 ms |

Total cases: 300; contradictions: 0; wrong commitments: 0; solved: 239; safely stalled: 61
Solver CPU time total: 441.80 ms; maximum case: 40.43 ms; benchmark wall time: 454.31 ms
Technique trace steps:
- line-overlap: 1235
- line-pattern-contradiction-proof: 11
- paired-line-consistency: 18
- single-cell-contradiction-proof: 22
- single-line-pattern: 2895
PASS: 300/300 known-valid partial-board cases preserved all soundness invariants.

> nonodream@1.13.0 bench:three-line
> node benchmarks/three-line-consistency-benchmark.js

{
  "benchmark": "three-line-consistency-soundness-v1",
  "cases": 220,
  "gridSizes": "5x5-15x15",
  "budgets": [
    1,
    250,
    2000,
    12000,
    50000
  ],
  "falseContradictions": 0,
  "wrongDeductions": 0,
  "deductions": 18533,
  "casesUsingThreeLineConsistency": 3,
  "totalThreeLineChecks": 209364,
  "totalRemovedPatterns": 15,
  "maxChecksInCase": 49934,
  "solvedCases": 167,
  "handReviewedFixture": {
    "solved": true,
    "forcedByTechnique": 13,
    "removedPatterns": 15,
    "checks": 289
  },
  "elapsedMs": 75.97,
  "scope": "Known-solution randomized partial boards and one targeted fixture; sampled soundness evidence, not a formal proof or human-difficulty calibration."
}

> nonodream@1.13.0 bench:expert-pool:smoke
> node benchmarks/expert-candidate-pool-benchmark.js --smoke

# NonoDream 15×15 expert candidate-pool comparison
Runtime: v22.16.0; linux/x64; 4 paired deterministic seeds (integrated smoke).
Same expert skill profile and seeds compared at candidate pools of 3 and 5. Independent exact row-mask checks run on the first 4 seed(s), with a 5,000,000-node cap per unique puzzle; other selected puzzles retain the production generator's uniqueness check only.
Adaptive candidate-count policy for this expert profile: 5.
Advanced means the selected production solver trace contains at least one contradiction, forcing-pair, line-pattern or paired-line technique. This is not a human-difficulty label.

| Measure | 3 candidates | 5 candidates |
|---|---:|---:|
| Successful selected puzzles | 4/4 | 4/4 |
| Advanced-technique puzzles | 1/4 (25%) | 3/4 (75%) |
| Mean engine score | 48.383 | 84.71 |
| Mean generation time | 360.12 ms | 547.46 ms |
| Median generation time | 380.34 ms | 584.17 ms |
| P90 generation time | 606.79 ms | 703.25 ms |
| Maximum generation time | 606.79 ms | 703.25 ms |
| Mean attempts to first valid puzzle | 2.75 | 4.75 |
| Independent oracle confirmed | 4 checked results | 4 checked results |
| Mean DFS nodes (confirmed cases) | 137483 | 158681 |

## Aggregate technique trace steps
| Technique | 3 candidates | 5 candidates |
|---|---:|---:|
| line-overlap | 254 | 302 |
| line-pattern-contradiction-proof | 0 | 4 |
| single-cell-contradiction-proof | 2 | 14 |
| single-line-pattern | 106 | 103 |

Unique selected puzzle fingerprints: 6; independent unique confirmations: 6; oracle-incomplete cases: 0; oracle-not-run fingerprints: 0; total benchmark wall time: 6852.83 ms.
Scope: deterministic engine-profile comparison only. It does not establish perceived difficulty, solve time or novice/expert recognition in real people.

> nonodream@1.13.0 bench:stress
> node --expose-gc benchmarks/performance-stress-benchmark.js

