# NonoDream v1.3.0 full diagnostic transcript

Run date: 2026-11-22 (UTC)  
Runtime: Node.js v22.16.0, Linux x64  
Command: `npm run bench:all`  
Important: synthetic player profiles are model diagnostics, not human playtests. Timings describe this development environment only.

---


> nonodream@1.3.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run simulate


> nonodream@1.3.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.48 ms | 5.24 ms | 6.82 ms | 6.82 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6.87 ms | 7.77 ms | 8.83 ms | 8.83 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 11.91 ms | 8.93 ms | 20.21 ms | 20.21 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 7.12 ms | 6.41 ms | 10.36 ms | 10.36 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6.33 ms | 6.19 ms | 7.23 ms | 7.23 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 8.81 ms | 8.35 ms | 13.44 ms | 13.44 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 7.39 ms | 7.1 ms | 10.03 ms | 10.03 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 11.14 ms | 10.74 ms | 13.63 ms | 13.63 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 25.76 ms | 28.53 ms | 35.25 ms | 35.25 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 31.62 ms | 25.1 ms | 49.23 ms | 49.23 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 60.96 ms | 56.03 ms | 96.41 ms | 96.41 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.22 ms | 2.53 ms | 2.92 ms | 2.92 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 7.29 ms | 7.14 ms | 9.83 ms | 9.83 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 5.8 ms | 6.3 ms | 8.27 ms | 8.27 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.41 ms | 3.34 ms | 4.61 ms | 4.61 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 7.8 ms | 3.59 ms | 16.66 ms | 16.66 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 13.23 ms | 9.28 ms | 25.44 ms | 25.44 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 13.63 ms | 11.6 ms | 19.34 ms | 19.34 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 46.73 ms | 44.74 ms | 61.82 ms | 61.82 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 59.86 ms | 61.06 ms | 84.32 ms | 84.32 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 77.14 ms | 65 ms | 123.08 ms | 123.08 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 66.57 ms | 50.62 ms | 102.87 ms | 102.87 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 5.69 ms | 5.42 ms | 6.41 ms | 6.41 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 4.34 ms | 2.86 ms | 8.55 ms | 8.55 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 12.97 ms | 6.75 ms | 30.36 ms | 30.36 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 30.41 ms | 16.63 ms | 66.7 ms | 66.7 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 44.96 ms | 30 ms | 88.95 ms | 88.95 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 104.91 ms | 95.25 ms | 156.03 ms | 156.03 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 165.21 ms | 176.65 ms | 187.33 ms | 187.33 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 151.28 ms | 151.15 ms | 191.27 ms | 191.27 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 156.79 ms | 189.13 ms | 246.37 ms | 246.37 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 347.05 ms | 277.96 ms | 530.33 ms | 530.33 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 354.55 ms | 264.08 ms | 618.41 ms | 618.41 ms |

> nonodream@1.3.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     2.51 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.63 ms  27 trace steps
PASS two-cell-forcing-5x5                   3.09 ms  12 trace steps
PASS line-pattern-contradiction-5x5         1.14 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          6.16 ms  21 trace steps
PASS paired-line-consistency-5x5            1.08 ms  7 trace steps

6/6 fixtures passed.

> nonodream@1.3.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.042ms, median 0.024ms, P90 0.065ms, max 0.618ms
Paired-line: solved; mean 0.082ms, median 0.054ms, P90 0.127ms, max 0.258ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.3.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 4.88ms profile=baseline pairChecks=0
PASS nd13-05-2 0.25ms profile=developing pairChecks=0
PASS nd13-05-3 0.13ms profile=experienced pairChecks=0
PASS nd13-05-4 5.89ms profile=baseline pairChecks=0
PASS nd13-05-5 0.21ms profile=experienced pairChecks=0
PASS nd13-06-1 0.18ms profile=baseline pairChecks=0
PASS nd13-06-2 0.48ms profile=developing pairChecks=0
PASS nd13-06-3 1.91ms profile=experienced pairChecks=0
PASS nd13-06-4 0.27ms profile=baseline pairChecks=0
PASS nd13-06-5 0.20ms profile=experienced pairChecks=0
PASS nd13-07-1 2.53ms profile=baseline pairChecks=0
PASS nd13-07-2 1.75ms profile=developing pairChecks=0
PASS nd13-07-3 0.67ms profile=experienced pairChecks=0
PASS nd13-07-4 0.34ms profile=baseline pairChecks=0
PASS nd13-07-5 0.37ms profile=experienced pairChecks=0
PASS nd13-08-1 5.99ms profile=baseline pairChecks=0
PASS nd13-08-2 0.55ms profile=developing pairChecks=0
PASS nd13-08-3 0.40ms profile=experienced pairChecks=0
PASS nd13-08-4 7.89ms profile=baseline pairChecks=0
PASS nd13-08-5 2.51ms profile=experienced pairChecks=0
PASS nd13-09-1 0.63ms profile=baseline pairChecks=0
PASS nd13-09-2 6.10ms profile=developing pairChecks=0
PASS nd13-09-3 1.85ms profile=experienced pairChecks=0
PASS nd13-09-4 0.53ms profile=baseline pairChecks=0
PASS nd13-09-5 0.51ms profile=experienced pairChecks=0
PASS nd13-10-1 9.00ms profile=baseline pairChecks=0
PASS nd13-10-2 0.49ms profile=developing pairChecks=0
PASS nd13-10-3 1.72ms profile=experienced pairChecks=0
PASS nd13-10-4 0.53ms profile=baseline pairChecks=0
PASS nd13-10-5 0.28ms profile=experienced pairChecks=0
PASS nd13-11-1 3.49ms profile=baseline pairChecks=0
PASS nd13-11-2 1.80ms profile=developing pairChecks=0
PASS nd13-11-3 1.70ms profile=experienced pairChecks=0
PASS nd13-11-4 0.41ms profile=baseline pairChecks=0
PASS nd13-11-5 0.33ms profile=experienced pairChecks=0
PASS nd13-12-1 9.96ms profile=baseline pairChecks=0
PASS nd13-12-2 3.18ms profile=developing pairChecks=0
PASS nd13-12-3 4.15ms profile=experienced pairChecks=0
PASS nd13-12-4 1.49ms profile=baseline pairChecks=0
PASS nd13-12-5 5.07ms profile=experienced pairChecks=0
PASS nd13-13-1 3.32ms profile=baseline pairChecks=0
PASS nd13-13-2 1.16ms profile=developing pairChecks=0
PASS nd13-13-3 4.36ms profile=experienced pairChecks=0
PASS nd13-13-4 19.03ms profile=baseline pairChecks=0
PASS nd13-13-5 3.49ms profile=experienced pairChecks=0
PASS nd13-14-1 12.07ms profile=baseline pairChecks=0
PASS nd13-14-2 41.09ms profile=developing pairChecks=0
PASS nd13-14-3 3.25ms profile=experienced pairChecks=0
PASS nd13-14-4 5.70ms profile=baseline pairChecks=0
PASS nd13-14-5 5.15ms profile=experienced pairChecks=0
PASS nd13-15-1 13.63ms profile=baseline pairChecks=0
PASS nd13-15-2 1.54ms profile=developing pairChecks=0
PASS nd13-15-3 3.65ms profile=experienced pairChecks=0
PASS nd13-15-4 6.05ms profile=baseline pairChecks=0
PASS nd13-15-5 10.04ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 2.27ms, max 5.89ms
6x6: 5 cases, avg 0.61ms, max 1.91ms
7x7: 5 cases, avg 1.13ms, max 2.53ms
8x8: 5 cases, avg 3.47ms, max 7.89ms
9x9: 5 cases, avg 1.92ms, max 6.10ms
10x10: 5 cases, avg 2.40ms, max 9.00ms
11x11: 5 cases, avg 1.55ms, max 3.49ms
12x12: 5 cases, avg 4.77ms, max 9.96ms
13x13: 5 cases, avg 6.27ms, max 19.03ms
14x14: 5 cases, avg 13.45ms, max 41.09ms
15x15: 5 cases, avg 6.98ms, max 13.63ms
55/55 passed in 237.22ms

> nonodream@1.3.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 4.854 ms | 17.357 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 2.682 ms | 5.758 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 3.169 ms | 6.3 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 3.245 ms | 6.968 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 2.307 ms | 4.447 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 5.904 ms | 12.016 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 12.786 ms | 44.896 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 6.568 ms | 12.497 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 16.842 ms | 37.201 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 23.536 ms | 66.398 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 67.792 ms | 145.525 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.3.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 9.626 ms | 21.422 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 5.054 ms | 8.382 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 5.201 ms | 9.37 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 4.795 ms | 6.31 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 6.239 ms | 6.893 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 11.234 ms | 18.885 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 28.936 ms | 45.983 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 22.79 ms | 30.087 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 21.968 ms | 26.923 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 46.669 ms | 59.357 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 150.038 ms | 283.674 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.694 ms | 1.872 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.824 ms | 2.283 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 5.245 ms | 6.604 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 9.429 ms | 13.47 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 7.708 ms | 11.528 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 11.88 ms | 20.401 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 42.667 ms | 56.588 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 38.598 ms | 44.722 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 78.028 ms | 143.998 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 202.619 ms | 257.817 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 257.412 ms | 433.688 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 9.964 ms | 22.669 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 8.835 ms | 16.185 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 13.538 ms | 17.017 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 9.347 ms | 18.141 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 22.59 ms | 31.256 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 39.25 ms | 71.318 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 68.89 ms | 94.535 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 48.483 ms | 66 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 106.737 ms | 121.626 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 306.009 ms | 473.493 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 391.663 ms | 572.615 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.3.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.938 ms | 0.704 ms | 1.891 ms | 3.179 ms | 0.00 |
| 2 | solved | 0.909 ms | 0.852 ms | 1.107 ms | 1.760 ms | 10.00 |

> nonodream@1.3.0 bench:feedback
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

> nonodream@1.3.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer           grid= 5x5  mastery=0.231 single=0 pair=0 line=0 depth=0 advanced=0.500
Careful learner    grid=15x15 mastery=0.853 single=3 pair=1 line=2 depth=0 advanced=0.500
Fast experienced   grid=15x15 mastery=0.853 single=14 pair=2 line=8 depth=1 advanced=0.854
Hint dependent     grid= 5x5  mastery=0.174 single=3 pair=0 line=0 depth=0 advanced=0.500
