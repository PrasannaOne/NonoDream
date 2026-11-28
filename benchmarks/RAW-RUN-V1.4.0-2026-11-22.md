# NonoDream v1.4.0 full benchmark transcript

Environment: Node.js v22.16.0, linux/x64.

This is a reproducible development-machine diagnostic. It is not a real-device benchmark or human difficulty calibration.

```text

> nonodream@1.4.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run simulate


> nonodream@1.4.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.44 ms | 2.25 ms | 3.37 ms | 3.37 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.24 ms | 2.15 ms | 2.88 ms | 2.88 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.62 ms | 4.22 ms | 5.7 ms | 5.7 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 7.78 ms | 4.81 ms | 15.83 ms | 15.83 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.89 ms | 3.02 ms | 3.07 ms | 3.07 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.18 ms | 3.81 ms | 5.16 ms | 5.16 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.97 ms | 6.13 ms | 7.65 ms | 7.65 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 8.21 ms | 8.36 ms | 8.92 ms | 8.92 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 23.06 ms | 26.49 ms | 31.02 ms | 31.02 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 34.25 ms | 21 ms | 62.32 ms | 62.32 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 57.95 ms | 53.18 ms | 93.33 ms | 93.33 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.97 ms | 2.9 ms | 4.67 ms | 4.67 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 4.33 ms | 3.77 ms | 6.98 ms | 6.98 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.57 ms | 2.52 ms | 7.04 ms | 7.04 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.83 ms | 4.5 ms | 5.04 ms | 5.04 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 10.47 ms | 3.27 ms | 25.41 ms | 25.41 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 11.22 ms | 7.53 ms | 21.12 ms | 21.12 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 14.22 ms | 12.7 ms | 21.29 ms | 21.29 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 31.43 ms | 26.44 ms | 51.22 ms | 51.22 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 40.21 ms | 46.81 ms | 53.89 ms | 53.89 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 61.95 ms | 48.35 ms | 100.66 ms | 100.66 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 54 ms | 47.47 ms | 80.77 ms | 80.77 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 6.06 ms | 5.12 ms | 8.11 ms | 8.11 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 2.53 ms | 1.37 ms | 5.2 ms | 5.2 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 9.39 ms | 4.9 ms | 22.12 ms | 22.12 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 25.33 ms | 14.68 ms | 54.98 ms | 54.98 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 50.97 ms | 39.14 ms | 94.89 ms | 94.89 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 98.54 ms | 84.55 ms | 136.58 ms | 136.58 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 133.91 ms | 120.97 ms | 194.95 ms | 194.95 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 136.07 ms | 134.63 ms | 172.44 ms | 172.44 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 142.63 ms | 173.06 ms | 221.74 ms | 221.74 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 318.85 ms | 272.35 ms | 484.68 ms | 484.68 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 312.85 ms | 235.77 ms | 542.13 ms | 542.13 ms |

> nonodream@1.4.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     2.64 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.68 ms  27 trace steps
PASS two-cell-forcing-5x5                   1.66 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.99 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          8.17 ms  21 trace steps
PASS paired-line-consistency-5x5            1.07 ms  7 trace steps

6/6 fixtures passed.

> nonodream@1.4.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.057ms, median 0.040ms, P90 0.096ms, max 0.742ms
Paired-line: solved; mean 0.086ms, median 0.058ms, P90 0.131ms, max 0.583ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.4.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 2.49ms profile=baseline pairChecks=0
PASS nd13-05-2 0.24ms profile=developing pairChecks=0
PASS nd13-05-3 0.13ms profile=experienced pairChecks=0
PASS nd13-05-4 1.23ms profile=baseline pairChecks=0
PASS nd13-05-5 0.16ms profile=experienced pairChecks=0
PASS nd13-06-1 0.18ms profile=baseline pairChecks=0
PASS nd13-06-2 0.54ms profile=developing pairChecks=0
PASS nd13-06-3 0.26ms profile=experienced pairChecks=0
PASS nd13-06-4 0.22ms profile=baseline pairChecks=0
PASS nd13-06-5 0.20ms profile=experienced pairChecks=0
PASS nd13-07-1 1.19ms profile=baseline pairChecks=0
PASS nd13-07-2 0.17ms profile=developing pairChecks=0
PASS nd13-07-3 0.58ms profile=experienced pairChecks=0
PASS nd13-07-4 0.19ms profile=baseline pairChecks=0
PASS nd13-07-5 0.25ms profile=experienced pairChecks=0
PASS nd13-08-1 1.83ms profile=baseline pairChecks=0
PASS nd13-08-2 0.78ms profile=developing pairChecks=0
PASS nd13-08-3 0.44ms profile=experienced pairChecks=0
PASS nd13-08-4 0.82ms profile=baseline pairChecks=0
PASS nd13-08-5 0.31ms profile=experienced pairChecks=0
PASS nd13-09-1 0.40ms profile=baseline pairChecks=0
PASS nd13-09-2 1.16ms profile=developing pairChecks=0
PASS nd13-09-3 0.51ms profile=experienced pairChecks=0
PASS nd13-09-4 0.29ms profile=baseline pairChecks=0
PASS nd13-09-5 0.38ms profile=experienced pairChecks=0
PASS nd13-10-1 0.79ms profile=baseline pairChecks=0
PASS nd13-10-2 0.82ms profile=developing pairChecks=0
PASS nd13-10-3 0.57ms profile=experienced pairChecks=0
PASS nd13-10-4 2.24ms profile=baseline pairChecks=0
PASS nd13-10-5 0.39ms profile=experienced pairChecks=0
PASS nd13-11-1 0.48ms profile=baseline pairChecks=0
PASS nd13-11-2 0.76ms profile=developing pairChecks=0
PASS nd13-11-3 0.60ms profile=experienced pairChecks=0
PASS nd13-11-4 0.48ms profile=baseline pairChecks=0
PASS nd13-11-5 0.48ms profile=experienced pairChecks=0
PASS nd13-12-1 3.15ms profile=baseline pairChecks=0
PASS nd13-12-2 1.50ms profile=developing pairChecks=0
PASS nd13-12-3 2.18ms profile=experienced pairChecks=0
PASS nd13-12-4 0.42ms profile=baseline pairChecks=0
PASS nd13-12-5 3.01ms profile=experienced pairChecks=0
PASS nd13-13-1 1.09ms profile=baseline pairChecks=0
PASS nd13-13-2 0.79ms profile=developing pairChecks=0
PASS nd13-13-3 1.87ms profile=experienced pairChecks=0
PASS nd13-13-4 2.13ms profile=baseline pairChecks=0
PASS nd13-13-5 0.88ms profile=experienced pairChecks=0
PASS nd13-14-1 2.76ms profile=baseline pairChecks=0
PASS nd13-14-2 10.77ms profile=developing pairChecks=0
PASS nd13-14-3 1.17ms profile=experienced pairChecks=0
PASS nd13-14-4 3.66ms profile=baseline pairChecks=0
PASS nd13-14-5 0.81ms profile=experienced pairChecks=0
PASS nd13-15-1 5.15ms profile=baseline pairChecks=0
PASS nd13-15-2 2.20ms profile=developing pairChecks=0
PASS nd13-15-3 1.47ms profile=experienced pairChecks=0
PASS nd13-15-4 2.33ms profile=baseline pairChecks=0
PASS nd13-15-5 2.37ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.85ms, max 2.49ms
6x6: 5 cases, avg 0.28ms, max 0.54ms
7x7: 5 cases, avg 0.48ms, max 1.19ms
8x8: 5 cases, avg 0.84ms, max 1.83ms
9x9: 5 cases, avg 0.55ms, max 1.16ms
10x10: 5 cases, avg 0.96ms, max 2.24ms
11x11: 5 cases, avg 0.56ms, max 0.76ms
12x12: 5 cases, avg 2.05ms, max 3.15ms
13x13: 5 cases, avg 1.35ms, max 2.13ms
14x14: 5 cases, avg 3.83ms, max 10.77ms
15x15: 5 cases, avg 2.70ms, max 5.15ms
55/55 passed in 77.54ms

> nonodream@1.4.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 2.579 ms | 15.492 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 1.357 ms | 2.974 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 2.032 ms | 4.267 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.865 ms | 5.966 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 2.165 ms | 3.901 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 6.578 ms | 14.051 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 8.756 ms | 22.491 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 6.213 ms | 12.013 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 14.376 ms | 32.149 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 19.855 ms | 45.837 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 57.568 ms | 111.469 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.4.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 10.674 ms | 23.064 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 3.585 ms | 5.906 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 5.122 ms | 8.329 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 5.593 ms | 7.779 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 6.769 ms | 7.242 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 11.987 ms | 19.275 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 29.846 ms | 48.703 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 31.974 ms | 48.615 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 27.974 ms | 44.45 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 50.228 ms | 69.483 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 158.68 ms | 283.071 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 2.213 ms | 2.78 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.644 ms | 2.195 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 4.612 ms | 5.507 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 8.375 ms | 9.521 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 10.663 ms | 18.655 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 10.635 ms | 17.284 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 37.117 ms | 50.129 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 36.8 ms | 42.859 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 69.34 ms | 106.577 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 202.21 ms | 260.534 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 266.797 ms | 456.656 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 8.765 ms | 20.561 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 8.187 ms | 13.69 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 13.873 ms | 16.193 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 7.906 ms | 15.196 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 14.572 ms | 21.087 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 36.075 ms | 59.625 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 67.508 ms | 92.063 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 49.835 ms | 67.831 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 90.784 ms | 110.892 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 273.58 ms | 404.581 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 394.268 ms | 561.373 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.4.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 1.178 ms | 0.766 ms | 2.893 ms | 3.254 ms | 0.00 |
| 2 | solved | 0.895 ms | 0.872 ms | 1.064 ms | 1.404 ms | 10.00 |

> nonodream@1.4.0 bench:feedback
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

> nonodream@1.4.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer           grid= 5x5  mastery=0.231 single=0 pair=0 line=0 depth=0 advanced=0.500
Careful learner    grid=15x15 mastery=0.853 single=3 pair=1 line=2 depth=0 advanced=0.500
Fast experienced   grid=15x15 mastery=0.853 single=14 pair=2 line=8 depth=1 advanced=0.854
Hint dependent     grid= 5x5  mastery=0.174 single=3 pair=0 line=0 depth=0 advanced=0.500

```
