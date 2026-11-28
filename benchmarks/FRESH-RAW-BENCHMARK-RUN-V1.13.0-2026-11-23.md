
> nonodream@1.13.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run bench:calibration && npm run bench:natural-start && npm run bench:oracle && npm run bench:soundness && npm run bench:three-line && npm run bench:expert-pool:smoke && npm run bench:stress && npm run simulate


> nonodream@1.13.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Three-line budget | Three-line checks avg | Patterns removed | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.91 ms | 1.99 ms | 2.36 ms | 2.36 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2 ms | 1.85 ms | 2.77 ms | 2.77 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.11 ms | 3.45 ms | 3.5 ms | 3.5 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.84 ms | 2.99 ms | 3.58 ms | 3.58 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.57 ms | 2.58 ms | 2.89 ms | 2.89 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.22 ms | 2.99 ms | 3.88 ms | 3.88 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.65 ms | 4.6 ms | 6.16 ms | 6.16 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.69 ms | 5.67 ms | 6.32 ms | 6.32 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 12.73 ms | 12.86 ms | 17.25 ms | 17.25 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 19.95 ms | 15.35 ms | 31.7 ms | 31.7 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 35.4 ms | 33 ms | 53.82 ms | 53.82 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.43 ms | 1.71 ms | 1.9 ms | 1.9 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.66 ms | 2.7 ms | 3.65 ms | 3.65 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.64 ms | 2.09 ms | 4.88 ms | 4.88 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.72 ms | 2.89 ms | 3.68 ms | 3.68 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.15 ms | 2.26 ms | 11.07 ms | 11.07 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 7.26 ms | 5.78 ms | 12.3 ms | 12.3 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 8.32 ms | 7.14 ms | 11.62 ms | 11.62 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 18.85 ms | 18.94 ms | 20.69 ms | 20.69 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 29.01 ms | 35.64 ms | 38.84 ms | 38.84 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 46.24 ms | 43.13 ms | 70.55 ms | 70.55 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 46.8 ms | 51.53 ms | 56.53 ms | 56.53 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6.02 ms | 6.33 ms | 6.46 ms | 6.46 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.22 ms | 1.62 ms | 6.55 ms | 6.55 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 10.23 ms | 8.86 ms | 20.3 ms | 20.3 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 21.28 ms | 14.1 ms | 44.28 ms | 44.28 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 29.99 ms | 20.79 ms | 57.78 ms | 57.78 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 67.12 ms | 44.71 ms | 121.36 ms | 121.36 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 98.41 ms | 105.15 ms | 124.73 ms | 124.73 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 110.01 ms | 103.61 ms | 160.27 ms | 160.27 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 122.04 ms | 157.91 ms | 179.61 ms | 179.61 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 263.83 ms | 217.57 ms | 418.38 ms | 418.38 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 10312 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 240.15 ms | 186.39 ms | 408.91 ms | 408.91 ms |

> nonodream@1.13.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     1.70 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.33 ms  27 trace steps
PASS two-cell-forcing-5x5                   1.21 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.61 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          3.57 ms  21 trace steps
PASS paired-line-consistency-5x5            0.70 ms  7 trace steps
PASS three-line-consistency-5x5             1.14 ms  4 trace steps

7/7 fixtures passed.

> nonodream@1.13.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.033ms, median 0.019ms, P90 0.047ms, max 0.465ms
Paired-line: solved; mean 0.066ms, median 0.044ms, P90 0.110ms, max 0.385ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.13.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 5.88ms profile=baseline pairChecks=0
PASS nd13-05-2 0.18ms profile=developing pairChecks=0
PASS nd13-05-3 0.84ms profile=experienced pairChecks=0
PASS nd13-05-4 0.12ms profile=baseline pairChecks=0
PASS nd13-05-5 0.12ms profile=experienced pairChecks=0
PASS nd13-06-1 0.14ms profile=baseline pairChecks=0
PASS nd13-06-2 0.49ms profile=developing pairChecks=0
PASS nd13-06-3 0.19ms profile=experienced pairChecks=0
PASS nd13-06-4 0.17ms profile=baseline pairChecks=0
PASS nd13-06-5 0.15ms profile=experienced pairChecks=0
PASS nd13-07-1 0.74ms profile=baseline pairChecks=0
PASS nd13-07-2 0.13ms profile=developing pairChecks=0
PASS nd13-07-3 0.44ms profile=experienced pairChecks=0
PASS nd13-07-4 0.26ms profile=baseline pairChecks=0
PASS nd13-07-5 0.20ms profile=experienced pairChecks=0
PASS nd13-08-1 0.97ms profile=baseline pairChecks=0
PASS nd13-08-2 0.50ms profile=developing pairChecks=0
PASS nd13-08-3 0.28ms profile=experienced pairChecks=0
PASS nd13-08-4 0.78ms profile=baseline pairChecks=0
PASS nd13-08-5 0.30ms profile=experienced pairChecks=0
PASS nd13-09-1 0.33ms profile=baseline pairChecks=0
PASS nd13-09-2 1.69ms profile=developing pairChecks=0
PASS nd13-09-3 0.43ms profile=experienced pairChecks=0
PASS nd13-09-4 0.24ms profile=baseline pairChecks=0
PASS nd13-09-5 0.26ms profile=experienced pairChecks=0
PASS nd13-10-1 0.59ms profile=baseline pairChecks=0
PASS nd13-10-2 0.46ms profile=developing pairChecks=0
PASS nd13-10-3 0.25ms profile=experienced pairChecks=0
PASS nd13-10-4 0.40ms profile=baseline pairChecks=0
PASS nd13-10-5 0.39ms profile=experienced pairChecks=0
PASS nd13-11-1 0.36ms profile=baseline pairChecks=0
PASS nd13-11-2 0.44ms profile=developing pairChecks=0
PASS nd13-11-3 0.39ms profile=experienced pairChecks=0
PASS nd13-11-4 0.32ms profile=baseline pairChecks=0
PASS nd13-11-5 0.38ms profile=experienced pairChecks=0
PASS nd13-12-1 2.03ms profile=baseline pairChecks=0
PASS nd13-12-2 0.96ms profile=developing pairChecks=0
PASS nd13-12-3 1.94ms profile=experienced pairChecks=0
PASS nd13-12-4 0.31ms profile=baseline pairChecks=0
PASS nd13-12-5 1.99ms profile=experienced pairChecks=0
PASS nd13-13-1 0.70ms profile=baseline pairChecks=0
PASS nd13-13-2 0.51ms profile=developing pairChecks=0
PASS nd13-13-3 0.99ms profile=experienced pairChecks=0
PASS nd13-13-4 1.19ms profile=baseline pairChecks=0
PASS nd13-13-5 0.68ms profile=experienced pairChecks=0
PASS nd13-14-1 1.65ms profile=baseline pairChecks=0
PASS nd13-14-2 6.77ms profile=developing pairChecks=0
PASS nd13-14-3 0.93ms profile=experienced pairChecks=0
PASS nd13-14-4 2.64ms profile=baseline pairChecks=0
PASS nd13-14-5 0.64ms profile=experienced pairChecks=0
PASS nd13-15-1 3.57ms profile=baseline pairChecks=0
PASS nd13-15-2 1.32ms profile=developing pairChecks=0
PASS nd13-15-3 1.01ms profile=experienced pairChecks=0
PASS nd13-15-4 1.64ms profile=baseline pairChecks=0
PASS nd13-15-5 1.79ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 1.43ms, max 5.88ms
6x6: 5 cases, avg 0.23ms, max 0.49ms
7x7: 5 cases, avg 0.35ms, max 0.74ms
8x8: 5 cases, avg 0.57ms, max 0.97ms
9x9: 5 cases, avg 0.59ms, max 1.69ms
10x10: 5 cases, avg 0.42ms, max 0.59ms
11x11: 5 cases, avg 0.38ms, max 0.44ms
12x12: 5 cases, avg 1.44ms, max 2.03ms
13x13: 5 cases, avg 0.81ms, max 1.19ms
14x14: 5 cases, avg 2.53ms, max 6.77ms
15x15: 5 cases, avg 1.87ms, max 3.57ms
55/55 passed in 56.96ms

> nonodream@1.13.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 1.783 ms | 11.661 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 0.812 ms | 1.448 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.057 ms | 1.882 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.6 ms | 4.48 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 1.601 ms | 2.798 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 3.854 ms | 7.969 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 7.205 ms | 20.085 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 4.647 ms | 9.28 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 10.776 ms | 23.522 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 13.891 ms | 35.355 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 39.947 ms | 81.797 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.13.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 6.763 ms | 15.788 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 2.518 ms | 3.657 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 2.652 ms | 4.042 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 3.234 ms | 4.362 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 4.288 ms | 4.565 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 12.192 ms | 19.684 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 20.343 ms | 31.987 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 20.8 ms | 33.344 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 21.63 ms | 35.415 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 32.61 ms | 46.235 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 115.287 ms | 219.688 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.354 ms | 1.817 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.032 ms | 1.369 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 3.355 ms | 4.051 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 5.755 ms | 6.936 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 5.255 ms | 8.235 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 9.229 ms | 15.324 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 33.588 ms | 53.799 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 25.399 ms | 30.21 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 55.491 ms | 102.986 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 136.662 ms | 178.734 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 181.849 ms | 309.919 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 7.323 ms | 18.235 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 5.522 ms | 8.736 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 8.646 ms | 9.336 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 5.753 ms | 11.432 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 13.753 ms | 16.783 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 21.764 ms | 34.258 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 46.672 ms | 63.547 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 32.143 ms | 43.126 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 59.016 ms | 69.26 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 192.757 ms | 282.94 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 266.818 ms | 378.428 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.13.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.682 ms | 0.509 ms | 1.515 ms | 2.043 ms | 0.00 |
| 2 | solved | 0.728 ms | 0.698 ms | 0.954 ms | 1.313 ms | 10.00 |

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
| 5×5 | 20 | 2,000,000 | 944 | 6.79 ms | 1.63 ms | 144 |
| 6×6 | 20 | 2,000,000 | 2,293 | 7.90 ms | 1.19 ms | 657 |
| 7×7 | 20 | 2,000,000 | 3,953 | 20.50 ms | 3.15 ms | 671 |
| 8×8 | 12 | 2,000,000 | 3,597 | 46.60 ms | 7.89 ms | 1,324 |
| 9×9 | 12 | 2,000,000 | 17,294 | 45.51 ms | 5.27 ms | 5,208 |
| 10×10 | 12 | 2,000,000 | 10,037 | 96.34 ms | 8.72 ms | 2,410 |
| 11×11 | 6 | 5,000,000 | 45,386 | 125.31 ms | 31.51 ms | 35,293 |
| 12×12 | 6 | 5,000,000 | 26,929 | 252.77 ms | 44.30 ms | 12,250 |
| 13×13 | 6 | 5,000,000 | 36,639 | 577.82 ms | 108.51 ms | 16,055 |
| 14×14 | 6 | 5,000,000 | 59,135 | 1290.16 ms | 226.03 ms | 30,428 |
| 15×15 | 6 | 5,000,000 | 599,658 | 3256.16 ms | 707.29 ms | 315,063 |

Cases: 126; sizes: 5×5–15×15; failures: 0
Independent oracle time: 5725.86 ms; maximum case: 707.29 ms
Independent oracle DFS nodes: 805,865; maximum nodes in a case: 315,063
Chosen primary orientation: rows 59; columns 67
Production solver time: 18.27 ms
Total wall time: 6600.06 ms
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
| 5×5 | 60 | 0.252 ms |
| 7×7 | 60 | 0.293 ms |
| 10×10 | 60 | 0.998 ms |
| 12×12 | 60 | 2.004 ms |
| 15×15 | 60 | 4.997 ms |

Total cases: 300; contradictions: 0; wrong commitments: 0; solved: 239; safely stalled: 61
Solver CPU time total: 512.72 ms; maximum case: 42.19 ms; benchmark wall time: 528.04 ms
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
  "elapsedMs": 79.01,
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
| Mean generation time | 374.58 ms | 562.94 ms |
| Median generation time | 368.27 ms | 566.05 ms |
| P90 generation time | 651.55 ms | 703.02 ms |
| Maximum generation time | 651.55 ms | 703.02 ms |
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

Unique selected puzzle fingerprints: 6; independent unique confirmations: 6; oracle-incomplete cases: 0; oracle-not-run fingerprints: 0; total benchmark wall time: 6971.12 ms.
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
| Mean latency | 404.72 ms |
| Median latency | 251.86 ms |
| P90 latency | 993.75 ms |
| Maximum latency | 993.75 ms |
| Maximum observed heap-used increase before GC | 13544.2 KiB |
| Maximum retained heap delta after forced GC | 234.8 KiB |
| Maximum retained external-memory delta after forced GC | 0.0 KiB |
| Maximum RSS delta during measured generation | 20636.0 KiB |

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
