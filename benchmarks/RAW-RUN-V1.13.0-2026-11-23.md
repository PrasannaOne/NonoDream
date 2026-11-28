
> nonodream@1.13.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run bench:calibration && npm run bench:natural-start && npm run bench:oracle && npm run bench:soundness && npm run bench:three-line && npm run bench:expert-pool:smoke && npm run bench:stress && npm run simulate


> nonodream@1.13.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Three-line budget | Three-line checks avg | Patterns removed | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.82 ms | 1.77 ms | 2.41 ms | 2.41 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.95 ms | 1.74 ms | 2.75 ms | 2.75 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.77 ms | 4.16 ms | 4.27 ms | 4.27 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.55 ms | 2.6 ms | 3.14 ms | 3.14 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.26 ms | 2.23 ms | 2.33 ms | 2.33 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.21 ms | 2.88 ms | 3.92 ms | 3.92 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.3 ms | 4.32 ms | 5.41 ms | 5.41 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.9 ms | 5.9 ms | 6.12 ms | 6.12 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 15.64 ms | 15.91 ms | 23.17 ms | 23.17 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 20.22 ms | 15.18 ms | 32.86 ms | 32.86 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 36.38 ms | 33.32 ms | 56.27 ms | 56.27 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.48 ms | 1.7 ms | 1.85 ms | 1.85 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.97 ms | 3.15 ms | 3.65 ms | 3.65 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.61 ms | 1.85 ms | 4.96 ms | 4.96 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.48 ms | 2.51 ms | 3.64 ms | 3.64 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6.56 ms | 3.24 ms | 14.14 ms | 14.14 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 8.24 ms | 6.4 ms | 14.3 ms | 14.3 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 9.57 ms | 7.43 ms | 14 ms | 14 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 17.97 ms | 18.9 ms | 20.81 ms | 20.81 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 41.7 ms | 44.67 ms | 52.8 ms | 52.8 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 46.96 ms | 45.52 ms | 68.92 ms | 68.92 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 39.64 ms | 37.2 ms | 57.66 ms | 57.66 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.89 ms | 4.88 ms | 5.43 ms | 5.43 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.87 ms | 1.25 ms | 6.27 ms | 6.27 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 8.31 ms | 5.99 ms | 18.01 ms | 18.01 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 23.97 ms | 14.59 ms | 48.22 ms | 48.22 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 35.07 ms | 32 ms | 57.66 ms | 57.66 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 74.71 ms | 57.29 ms | 110.11 ms | 110.11 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 106.35 ms | 93.79 ms | 159.76 ms | 159.76 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 100.84 ms | 101.51 ms | 133.13 ms | 133.13 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 103.45 ms | 128.29 ms | 158.02 ms | 158.02 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 254.49 ms | 204.67 ms | 386.3 ms | 386.3 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 265.16 ms | 226.48 ms | 440.35 ms | 440.35 ms |

> nonodream@1.13.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     1.65 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.30 ms  27 trace steps
PASS two-cell-forcing-5x5                   1.25 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.59 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          3.45 ms  21 trace steps
PASS paired-line-consistency-5x5            0.72 ms  7 trace steps
PASS three-line-consistency-5x5             1.03 ms  4 trace steps

7/7 fixtures passed.

> nonodream@1.13.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.032ms, median 0.018ms, P90 0.047ms, max 0.468ms
Paired-line: solved; mean 0.069ms, median 0.041ms, P90 0.152ms, max 0.329ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.13.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 2.11ms profile=baseline pairChecks=0
PASS nd13-05-2 0.18ms profile=developing pairChecks=0
PASS nd13-05-3 0.83ms profile=experienced pairChecks=0
PASS nd13-05-4 0.12ms profile=baseline pairChecks=0
PASS nd13-05-5 0.12ms profile=experienced pairChecks=0
PASS nd13-06-1 0.13ms profile=baseline pairChecks=0
PASS nd13-06-2 0.57ms profile=developing pairChecks=0
PASS nd13-06-3 0.20ms profile=experienced pairChecks=0
PASS nd13-06-4 0.24ms profile=baseline pairChecks=0
PASS nd13-06-5 0.69ms profile=experienced pairChecks=0
PASS nd13-07-1 0.23ms profile=baseline pairChecks=0
PASS nd13-07-2 0.13ms profile=developing pairChecks=0
PASS nd13-07-3 0.64ms profile=experienced pairChecks=0
PASS nd13-07-4 0.18ms profile=baseline pairChecks=0
PASS nd13-07-5 0.19ms profile=experienced pairChecks=0
PASS nd13-08-1 0.95ms profile=baseline pairChecks=0
PASS nd13-08-2 0.54ms profile=developing pairChecks=0
PASS nd13-08-3 0.68ms profile=experienced pairChecks=0
PASS nd13-08-4 0.37ms profile=baseline pairChecks=0
PASS nd13-08-5 0.41ms profile=experienced pairChecks=0
PASS nd13-09-1 0.30ms profile=baseline pairChecks=0
PASS nd13-09-2 1.76ms profile=developing pairChecks=0
PASS nd13-09-3 0.25ms profile=experienced pairChecks=0
PASS nd13-09-4 0.18ms profile=baseline pairChecks=0
PASS nd13-09-5 0.18ms profile=experienced pairChecks=0
PASS nd13-10-1 0.31ms profile=baseline pairChecks=0
PASS nd13-10-2 0.50ms profile=developing pairChecks=0
PASS nd13-10-3 0.25ms profile=experienced pairChecks=0
PASS nd13-10-4 0.43ms profile=baseline pairChecks=0
PASS nd13-10-5 0.27ms profile=experienced pairChecks=0
PASS nd13-11-1 0.58ms profile=baseline pairChecks=0
PASS nd13-11-2 0.49ms profile=developing pairChecks=0
PASS nd13-11-3 0.45ms profile=experienced pairChecks=0
PASS nd13-11-4 0.46ms profile=baseline pairChecks=0
PASS nd13-11-5 0.40ms profile=experienced pairChecks=0
PASS nd13-12-1 2.85ms profile=baseline pairChecks=0
PASS nd13-12-2 1.04ms profile=developing pairChecks=0
PASS nd13-12-3 2.25ms profile=experienced pairChecks=0
PASS nd13-12-4 0.35ms profile=baseline pairChecks=0
PASS nd13-12-5 1.97ms profile=experienced pairChecks=0
PASS nd13-13-1 0.67ms profile=baseline pairChecks=0
PASS nd13-13-2 0.51ms profile=developing pairChecks=0
PASS nd13-13-3 1.00ms profile=experienced pairChecks=0
PASS nd13-13-4 1.22ms profile=baseline pairChecks=0
PASS nd13-13-5 0.63ms profile=experienced pairChecks=0
PASS nd13-14-1 1.75ms profile=baseline pairChecks=0
PASS nd13-14-2 21.98ms profile=developing pairChecks=0
PASS nd13-14-3 1.94ms profile=experienced pairChecks=0
PASS nd13-14-4 9.61ms profile=baseline pairChecks=0
PASS nd13-14-5 0.70ms profile=experienced pairChecks=0
PASS nd13-15-1 3.78ms profile=baseline pairChecks=0
PASS nd13-15-2 1.81ms profile=developing pairChecks=0
PASS nd13-15-3 0.99ms profile=experienced pairChecks=0
PASS nd13-15-4 1.48ms profile=baseline pairChecks=0
PASS nd13-15-5 4.42ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.67ms, max 2.11ms
6x6: 5 cases, avg 0.37ms, max 0.69ms
7x7: 5 cases, avg 0.27ms, max 0.64ms
8x8: 5 cases, avg 0.59ms, max 0.95ms
9x9: 5 cases, avg 0.53ms, max 1.76ms
10x10: 5 cases, avg 0.35ms, max 0.50ms
11x11: 5 cases, avg 0.47ms, max 0.58ms
12x12: 5 cases, avg 1.69ms, max 2.85ms
13x13: 5 cases, avg 0.81ms, max 1.22ms
14x14: 5 cases, avg 7.19ms, max 21.98ms
15x15: 5 cases, avg 2.50ms, max 4.42ms
55/55 passed in 81.10ms

> nonodream@1.13.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 2.397 ms | 14.684 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 0.975 ms | 1.566 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.339 ms | 2.317 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.54 ms | 4.573 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 2.301 ms | 5.22 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 4.989 ms | 13.403 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 7.307 ms | 20.455 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 4.769 ms | 10.505 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 11.288 ms | 24.204 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 14.411 ms | 36.792 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 44.123 ms | 89.909 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.13.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 7.884 ms | 16.999 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 2.992 ms | 4.02 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 3.082 ms | 4.501 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 3.397 ms | 4.698 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 4.447 ms | 4.701 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 7.753 ms | 12.864 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 20.411 ms | 33.587 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 16.252 ms | 21.718 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 17.848 ms | 27.624 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 34.774 ms | 49.486 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 108.535 ms | 194.354 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.25 ms | 1.52 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.361 ms | 1.96 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 3.428 ms | 3.792 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 6.054 ms | 7.434 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 5.433 ms | 8.681 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 7.474 ms | 12.578 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 29.377 ms | 33.647 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 26.872 ms | 30.129 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 55.667 ms | 98.626 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 149.229 ms | 195.656 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 206.304 ms | 359.051 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 6.011 ms | 12.801 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 5.734 ms | 8.955 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 9.256 ms | 10.553 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 5.986 ms | 9.965 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 14.769 ms | 21.157 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 27.954 ms | 43.984 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 57.99 ms | 88.319 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 33.24 ms | 47.095 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 70.718 ms | 83.668 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 213.924 ms | 331.096 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 327.852 ms | 480.937 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.13.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.831 ms | 0.645 ms | 1.212 ms | 2.905 ms | 0.00 |
| 2 | solved | 1.429 ms | 1.356 ms | 2.085 ms | 2.846 ms | 10.00 |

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
| 5×5 | 20 | 2,000,000 | 944 | 6.93 ms | 1.80 ms | 144 |
| 6×6 | 20 | 2,000,000 | 2,293 | 7.43 ms | 1.22 ms | 657 |
| 7×7 | 20 | 2,000,000 | 3,953 | 13.29 ms | 1.03 ms | 671 |
| 8×8 | 12 | 2,000,000 | 3,597 | 17.57 ms | 1.78 ms | 1,324 |
| 9×9 | 12 | 2,000,000 | 17,294 | 46.48 ms | 4.89 ms | 5,208 |
| 10×10 | 12 | 2,000,000 | 10,037 | 101.59 ms | 9.88 ms | 2,410 |
| 11×11 | 6 | 5,000,000 | 45,386 | 124.45 ms | 31.81 ms | 35,293 |
| 12×12 | 6 | 5,000,000 | 26,929 | 257.83 ms | 49.88 ms | 12,250 |
| 13×13 | 6 | 5,000,000 | 36,639 | 585.98 ms | 120.83 ms | 16,055 |
| 14×14 | 6 | 5,000,000 | 59,135 | 1270.17 ms | 216.82 ms | 30,428 |
| 15×15 | 6 | 5,000,000 | 599,658 | 3094.28 ms | 665.97 ms | 315,063 |

Cases: 126; sizes: 5×5–15×15; failures: 0
Independent oracle time: 5526.00 ms; maximum case: 665.97 ms
Independent oracle DFS nodes: 805,865; maximum nodes in a case: 315,063
Chosen primary orientation: rows 59; columns 67
Production solver time: 16.95 ms
Total wall time: 6334.60 ms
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
| 5×5 | 60 | 0.222 ms |
| 7×7 | 60 | 0.215 ms |
| 10×10 | 60 | 0.927 ms |
| 12×12 | 60 | 1.575 ms |
| 15×15 | 60 | 4.695 ms |

Total cases: 300; contradictions: 0; wrong commitments: 0; solved: 239; safely stalled: 61
Solver CPU time total: 458.08 ms; maximum case: 40.93 ms; benchmark wall time: 470.20 ms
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
  "elapsedMs": 82.09,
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
| Mean generation time | 373.91 ms | 552.89 ms |
| Median generation time | 365.99 ms | 554.73 ms |
| P90 generation time | 649.99 ms | 708.62 ms |
| Maximum generation time | 649.99 ms | 708.62 ms |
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

Unique selected puzzle fingerprints: 6; independent unique confirmations: 6; oracle-incomplete cases: 0; oracle-not-run fingerprints: 0; total benchmark wall time: 7181.12 ms.
Scope: deterministic engine-profile comparison only. It does not establish perceived difficulty, solve time or novice/expert recognition in real people.

> nonodream@1.13.0 bench:stress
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
| Mean latency | 396.76 ms |
| Median latency | 248.5 ms |
| P90 latency | 855.85 ms |
| Maximum latency | 855.85 ms |
| Maximum observed heap-used increase before GC | 13008.6 KiB |
| Maximum retained heap delta after forced GC | 234.5 KiB |
| Maximum retained external-memory delta after forced GC | 0.0 KiB |
| Maximum RSS delta during measured generation | 17296.0 KiB |

GC available: yes (explicit GC used between samples).
Memory values are Node process observations, not browser heap peaks, Android device measurements or device-independent guarantees.
A negative retained delta can occur when garbage collection releases previously retained runtime objects; it is not a negative allocation.

> nonodream@1.13.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer             grid=15x15 mastery=0.646 pace=0.00 single=2 pair=1 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Patient accurate     grid=15x15 mastery=0.859 pace=0.00 single=3 pair=1 line=2 depth=0 route=7x7 -> 8x8 -> 9x9 -> 10x10 -> 11x11 -> 12x12 -> 13x13 -> 14x14 -> …
Fast experienced     grid=15x15 mastery=0.858 pace=1.00 single=14 pair=2 line=8 depth=1 route=7x7 -> 10x10 -> 14x14 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> …
Hint dependent       grid= 8x8  mastery=0.428 pace=0.00 single=7 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Fast but inaccurate  grid=10x10 mastery=0.544 pace=0.00 single=1 pair=0 line=0 depth=0 route=7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
