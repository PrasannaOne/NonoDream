# NonoDream v1.5.0 raw benchmark run

- Date: 2026-11-22
- Runtime: Node.js v22.16.0
- Platform: linux/x64
- Command: `npm run bench:all`
- Result: completed successfully (exit code 0)
- Interpretation: synthetic and deterministic diagnostics only. These timings do not represent mobile-device performance or human difficulty calibration.

The full command output follows unchanged.

---


> nonodream@1.5.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run simulate


> nonodream@1.5.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.63 ms | 2.24 ms | 3.42 ms | 3.42 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.36 ms | 3.17 ms | 4.06 ms | 4.06 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.1 ms | 5.4 ms | 5.61 ms | 5.61 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.91 ms | 3.57 ms | 5.25 ms | 5.25 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.28 ms | 3.25 ms | 3.68 ms | 3.68 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.59 ms | 4.26 ms | 5.53 ms | 5.53 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 6.36 ms | 7.22 ms | 7.71 ms | 7.71 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 7.92 ms | 8.19 ms | 8.24 ms | 8.24 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 19.87 ms | 17.48 ms | 31.21 ms | 31.21 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 27.75 ms | 20.81 ms | 45.26 ms | 45.26 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 52.67 ms | 44.11 ms | 82.78 ms | 82.78 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.04 ms | 2.14 ms | 2.65 ms | 2.65 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 5.8 ms | 6.58 ms | 7.68 ms | 7.68 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.4 ms | 3.07 ms | 5.96 ms | 5.96 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.13 ms | 3.02 ms | 4.71 ms | 4.71 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 7.16 ms | 3.34 ms | 15.38 ms | 15.38 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 9.93 ms | 8.42 ms | 16.55 ms | 16.55 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 12.58 ms | 11.36 ms | 15.86 ms | 15.86 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 28.87 ms | 24.39 ms | 44.41 ms | 44.41 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 39.56 ms | 47.27 ms | 53.67 ms | 53.67 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 66.53 ms | 65.31 ms | 98.39 ms | 98.39 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 51.29 ms | 46.61 ms | 76.03 ms | 76.03 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 6.06 ms | 5.76 ms | 6.98 ms | 6.98 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 2.58 ms | 1.41 ms | 5.11 ms | 5.11 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 9.79 ms | 5.31 ms | 22.84 ms | 22.84 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 26.96 ms | 15.18 ms | 60.23 ms | 60.23 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 34.55 ms | 24.45 ms | 65.51 ms | 65.51 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 83.93 ms | 62.19 ms | 134.14 ms | 134.14 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 110.82 ms | 106.13 ms | 140.29 ms | 140.29 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 129.43 ms | 132.08 ms | 169.01 ms | 169.01 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 138.08 ms | 171.44 ms | 209.73 ms | 209.73 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 316.12 ms | 266.82 ms | 478.73 ms | 478.73 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 310.84 ms | 230.36 ms | 545.01 ms | 545.01 ms |

> nonodream@1.5.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     1.90 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.62 ms  27 trace steps
PASS two-cell-forcing-5x5                   1.48 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.80 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          6.25 ms  21 trace steps
PASS paired-line-consistency-5x5            1.15 ms  7 trace steps

6/6 fixtures passed.

> nonodream@1.5.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.045ms, median 0.024ms, P90 0.097ms, max 0.758ms
Paired-line: solved; mean 0.088ms, median 0.058ms, P90 0.140ms, max 0.491ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.5.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 2.46ms profile=baseline pairChecks=0
PASS nd13-05-2 0.25ms profile=developing pairChecks=0
PASS nd13-05-3 0.13ms profile=experienced pairChecks=0
PASS nd13-05-4 1.24ms profile=baseline pairChecks=0
PASS nd13-05-5 0.32ms profile=experienced pairChecks=0
PASS nd13-06-1 0.18ms profile=baseline pairChecks=0
PASS nd13-06-2 0.60ms profile=developing pairChecks=0
PASS nd13-06-3 0.26ms profile=experienced pairChecks=0
PASS nd13-06-4 0.22ms profile=baseline pairChecks=0
PASS nd13-06-5 0.22ms profile=experienced pairChecks=0
PASS nd13-07-1 1.21ms profile=baseline pairChecks=0
PASS nd13-07-2 0.19ms profile=developing pairChecks=0
PASS nd13-07-3 7.46ms profile=experienced pairChecks=0
PASS nd13-07-4 0.20ms profile=baseline pairChecks=0
PASS nd13-07-5 0.25ms profile=experienced pairChecks=0
PASS nd13-08-1 1.63ms profile=baseline pairChecks=0
PASS nd13-08-2 0.82ms profile=developing pairChecks=0
PASS nd13-08-3 0.48ms profile=experienced pairChecks=0
PASS nd13-08-4 0.99ms profile=baseline pairChecks=0
PASS nd13-08-5 0.49ms profile=experienced pairChecks=0
PASS nd13-09-1 0.43ms profile=baseline pairChecks=0
PASS nd13-09-2 2.12ms profile=developing pairChecks=0
PASS nd13-09-3 0.29ms profile=experienced pairChecks=0
PASS nd13-09-4 0.20ms profile=baseline pairChecks=0
PASS nd13-09-5 0.25ms profile=experienced pairChecks=0
PASS nd13-10-1 0.73ms profile=baseline pairChecks=0
PASS nd13-10-2 0.45ms profile=developing pairChecks=0
PASS nd13-10-3 0.25ms profile=experienced pairChecks=0
PASS nd13-10-4 0.49ms profile=baseline pairChecks=0
PASS nd13-10-5 0.26ms profile=experienced pairChecks=0
PASS nd13-11-1 0.48ms profile=baseline pairChecks=0
PASS nd13-11-2 0.79ms profile=developing pairChecks=0
PASS nd13-11-3 0.70ms profile=experienced pairChecks=0
PASS nd13-11-4 0.75ms profile=baseline pairChecks=0
PASS nd13-11-5 0.48ms profile=experienced pairChecks=0
PASS nd13-12-1 3.62ms profile=baseline pairChecks=0
PASS nd13-12-2 1.69ms profile=developing pairChecks=0
PASS nd13-12-3 2.61ms profile=experienced pairChecks=0
PASS nd13-12-4 0.48ms profile=baseline pairChecks=0
PASS nd13-12-5 3.25ms profile=experienced pairChecks=0
PASS nd13-13-1 1.40ms profile=baseline pairChecks=0
PASS nd13-13-2 0.71ms profile=developing pairChecks=0
PASS nd13-13-3 1.08ms profile=experienced pairChecks=0
PASS nd13-13-4 1.69ms profile=baseline pairChecks=0
PASS nd13-13-5 0.94ms profile=experienced pairChecks=0
PASS nd13-14-1 2.68ms profile=baseline pairChecks=0
PASS nd13-14-2 9.98ms profile=developing pairChecks=0
PASS nd13-14-3 1.18ms profile=experienced pairChecks=0
PASS nd13-14-4 3.64ms profile=baseline pairChecks=0
PASS nd13-14-5 0.85ms profile=experienced pairChecks=0
PASS nd13-15-1 5.34ms profile=baseline pairChecks=0
PASS nd13-15-2 1.49ms profile=developing pairChecks=0
PASS nd13-15-3 1.17ms profile=experienced pairChecks=0
PASS nd13-15-4 2.29ms profile=baseline pairChecks=0
PASS nd13-15-5 2.05ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.88ms, max 2.46ms
6x6: 5 cases, avg 0.30ms, max 0.60ms
7x7: 5 cases, avg 1.86ms, max 7.46ms
8x8: 5 cases, avg 0.88ms, max 1.63ms
9x9: 5 cases, avg 0.66ms, max 2.12ms
10x10: 5 cases, avg 0.44ms, max 0.73ms
11x11: 5 cases, avg 0.64ms, max 0.79ms
12x12: 5 cases, avg 2.33ms, max 3.62ms
13x13: 5 cases, avg 1.16ms, max 1.69ms
14x14: 5 cases, avg 3.66ms, max 9.98ms
15x15: 5 cases, avg 2.47ms, max 5.34ms
55/55 passed in 81.85ms

> nonodream@1.5.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 2.522 ms | 15.386 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 1.294 ms | 2.734 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.468 ms | 2.853 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.842 ms | 5.304 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 2.28 ms | 4.827 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 5.172 ms | 10.349 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 6.935 ms | 17.001 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 5.367 ms | 10.011 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 13.283 ms | 29.095 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 19.944 ms | 65.879 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 52.407 ms | 106.826 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.5.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 8.284 ms | 19.452 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 3.542 ms | 6.097 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 3.774 ms | 5.732 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 4.515 ms | 5.892 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 5.74 ms | 5.96 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 10.202 ms | 16.354 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 33.076 ms | 63.255 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 20.643 ms | 26.607 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 22.813 ms | 31.297 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 44.105 ms | 61.547 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 152.717 ms | 276.516 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.514 ms | 1.714 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.54 ms | 2.24 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 4.343 ms | 4.523 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 7.857 ms | 9.164 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 7.122 ms | 11.427 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 10.209 ms | 17.687 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 33.034 ms | 45.135 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 33.882 ms | 39.497 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 62.323 ms | 98.821 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 188.79 ms | 241.573 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 248.334 ms | 421.879 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 8.314 ms | 19.469 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 7.506 ms | 12.598 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 11.822 ms | 13.675 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 6.977 ms | 12.656 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 14.782 ms | 21.203 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 32.661 ms | 50.575 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 64.11 ms | 86.784 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 43.942 ms | 56.458 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 88.358 ms | 106.572 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 254.911 ms | 379.792 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 358.688 ms | 509.225 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.5.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 1.027 ms | 0.637 ms | 1.727 ms | 4.614 ms | 0.00 |
| 2 | solved | 0.951 ms | 0.907 ms | 1.189 ms | 1.437 ms | 10.00 |

> nonodream@1.5.0 bench:feedback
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

> nonodream@1.5.0 bench:progression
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

> nonodream@1.5.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer             grid=15x15 mastery=0.604 pace=0.00 single=1 pair=1 line=0 depth=0 route=5x5 -> 6x6 -> 6x6 -> 6x6 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Patient accurate     grid=15x15 mastery=0.857 pace=0.00 single=3 pair=1 line=2 depth=0 route=5x5 -> 6x6 -> 7x7 -> 8x8 -> 9x9 -> 10x10 -> 11x11 -> 12x12 -> …
Fast experienced     grid=15x15 mastery=0.858 pace=1.00 single=14 pair=2 line=8 depth=1 route=5x5 -> 8x8 -> 12x12 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> …
Hint dependent       grid= 9x9  mastery=0.478 pace=0.00 single=8 pair=0 line=0 depth=0 route=5x5 -> 6x6 -> 6x6 -> 6x6 -> 7x7 -> 7x7 -> 7x7 -> 8x8 -> …
Fast but inaccurate  grid=10x10 mastery=0.527 pace=0.00 single=1 pair=0 line=0 depth=0 route=5x5 -> 6x6 -> 6x6 -> 6x6 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
