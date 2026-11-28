# NonoDream v1.6.0 · Full benchmark transcript

Date: 2026-11-22  
Runtime: Node.js v22.16.0 · Linux x64  
Command: `npm run bench:all`  
Result: **All commands exited successfully.**

Synthetic diagnostics and generated-puzzle benchmarks are implementation checks, not human-player research. All millisecond readings are from this runtime only.

```text

> nonodream@1.6.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:paired && npm run bench:corpus && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run bench:progression && npm run bench:calibration && npm run bench:cold-start && npm run simulate


> nonodream@1.6.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.9 ms | 1.62 ms | 2.61 ms | 2.61 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.53 ms | 1.53 ms | 1.71 ms | 1.71 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.07 ms | 2.8 ms | 4.23 ms | 4.23 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.78 ms | 3.1 ms | 3.16 ms | 3.16 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.35 ms | 2.39 ms | 2.51 ms | 2.51 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.28 ms | 3.15 ms | 3.94 ms | 3.94 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.42 ms | 4.63 ms | 5.52 ms | 5.52 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.89 ms | 5.8 ms | 6.32 ms | 6.32 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 12.55 ms | 13.09 ms | 17.34 ms | 17.34 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 20.42 ms | 15.3 ms | 33.05 ms | 33.05 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 35.36 ms | 33.65 ms | 52.71 ms | 52.71 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 1.32 ms | 1.56 ms | 1.74 ms | 1.74 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.13 ms | 3.06 ms | 3.94 ms | 3.94 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 3.18 ms | 2.06 ms | 6.09 ms | 6.09 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.73 ms | 2.93 ms | 3.7 ms | 3.7 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 6.06 ms | 3.28 ms | 12.55 ms | 12.55 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 7.82 ms | 5.99 ms | 14.17 ms | 14.17 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 8.44 ms | 7.41 ms | 11.9 ms | 11.9 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 22.64 ms | 18.67 ms | 30.81 ms | 30.81 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 31.65 ms | 38.21 ms | 42.13 ms | 42.13 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 51.56 ms | 40.58 ms | 81.46 ms | 81.46 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 50.79 ms | 56.11 ms | 69.19 ms | 69.19 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 4.93 ms | 4.62 ms | 5.58 ms | 5.58 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 2.91 ms | 1.84 ms | 5.06 ms | 5.06 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 6.44 ms | 3.91 ms | 14.5 ms | 14.5 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 18.24 ms | 10.28 ms | 39.87 ms | 39.87 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 25.09 ms | 18.84 ms | 46.82 ms | 46.82 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 57.6 ms | 41.32 ms | 96.32 ms | 96.32 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 90.93 ms | 92.7 ms | 110.4 ms | 110.4 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 112.22 ms | 111.34 ms | 157.34 ms | 157.34 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 108.86 ms | 132.26 ms | 166.51 ms | 166.51 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 251.3 ms | 208.8 ms | 392.57 ms | 392.57 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 229.13 ms | 169.28 ms | 401.21 ms | 401.21 ms |

> nonodream@1.6.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     1.46 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.43 ms  27 trace steps
PASS two-cell-forcing-5x5                   1.30 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.64 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          4.95 ms  21 trace steps
PASS paired-line-consistency-5x5            1.02 ms  7 trace steps

6/6 fixtures passed.

> nonodream@1.6.0 bench:paired
> node benchmarks/paired-line-consistency-benchmark.js

NonoDream paired-line consistency benchmark
Runtime samples: 250 per mode after 30 warm-up solves
Unique solution: true
Baseline: stalled; mean 0.033ms, median 0.018ms, P90 0.049ms, max 0.398ms
Paired-line: solved; mean 0.064ms, median 0.041ms, P90 0.104ms, max 0.274ms
Checks: 79; patterns removed: 16
Correct reconstructed solution: true

> nonodream@1.6.0 bench:corpus
> node benchmarks/reference-corpus-benchmark.js

PASS nd13-05-1 1.95ms profile=baseline pairChecks=0
PASS nd13-05-2 0.18ms profile=developing pairChecks=0
PASS nd13-05-3 0.10ms profile=experienced pairChecks=0
PASS nd13-05-4 1.02ms profile=baseline pairChecks=0
PASS nd13-05-5 0.12ms profile=experienced pairChecks=0
PASS nd13-06-1 0.16ms profile=baseline pairChecks=0
PASS nd13-06-2 0.38ms profile=developing pairChecks=0
PASS nd13-06-3 0.19ms profile=experienced pairChecks=0
PASS nd13-06-4 0.17ms profile=baseline pairChecks=0
PASS nd13-06-5 0.16ms profile=experienced pairChecks=0
PASS nd13-07-1 0.78ms profile=baseline pairChecks=0
PASS nd13-07-2 0.16ms profile=developing pairChecks=0
PASS nd13-07-3 0.41ms profile=experienced pairChecks=0
PASS nd13-07-4 0.21ms profile=baseline pairChecks=0
PASS nd13-07-5 0.20ms profile=experienced pairChecks=0
PASS nd13-08-1 1.04ms profile=baseline pairChecks=0
PASS nd13-08-2 0.48ms profile=developing pairChecks=0
PASS nd13-08-3 0.31ms profile=experienced pairChecks=0
PASS nd13-08-4 0.57ms profile=baseline pairChecks=0
PASS nd13-08-5 0.23ms profile=experienced pairChecks=0
PASS nd13-09-1 0.30ms profile=baseline pairChecks=0
PASS nd13-09-2 1.33ms profile=developing pairChecks=0
PASS nd13-09-3 0.38ms profile=experienced pairChecks=0
PASS nd13-09-4 0.23ms profile=baseline pairChecks=0
PASS nd13-09-5 0.19ms profile=experienced pairChecks=0
PASS nd13-10-1 0.34ms profile=baseline pairChecks=0
PASS nd13-10-2 0.35ms profile=developing pairChecks=0
PASS nd13-10-3 0.23ms profile=experienced pairChecks=0
PASS nd13-10-4 0.43ms profile=baseline pairChecks=0
PASS nd13-10-5 0.25ms profile=experienced pairChecks=0
PASS nd13-11-1 0.88ms profile=baseline pairChecks=0
PASS nd13-11-2 0.45ms profile=developing pairChecks=0
PASS nd13-11-3 0.33ms profile=experienced pairChecks=0
PASS nd13-11-4 0.29ms profile=baseline pairChecks=0
PASS nd13-11-5 0.30ms profile=experienced pairChecks=0
PASS nd13-12-1 2.14ms profile=baseline pairChecks=0
PASS nd13-12-2 1.00ms profile=developing pairChecks=0
PASS nd13-12-3 1.97ms profile=experienced pairChecks=0
PASS nd13-12-4 0.35ms profile=baseline pairChecks=0
PASS nd13-12-5 1.97ms profile=experienced pairChecks=0
PASS nd13-13-1 0.66ms profile=baseline pairChecks=0
PASS nd13-13-2 0.58ms profile=developing pairChecks=0
PASS nd13-13-3 0.97ms profile=experienced pairChecks=0
PASS nd13-13-4 1.35ms profile=baseline pairChecks=0
PASS nd13-13-5 0.62ms profile=experienced pairChecks=0
PASS nd13-14-1 1.72ms profile=baseline pairChecks=0
PASS nd13-14-2 7.01ms profile=developing pairChecks=0
PASS nd13-14-3 0.85ms profile=experienced pairChecks=0
PASS nd13-14-4 2.71ms profile=baseline pairChecks=0
PASS nd13-14-5 0.82ms profile=experienced pairChecks=0
PASS nd13-15-1 3.45ms profile=baseline pairChecks=0
PASS nd13-15-2 1.23ms profile=developing pairChecks=0
PASS nd13-15-3 0.93ms profile=experienced pairChecks=0
PASS nd13-15-4 1.31ms profile=baseline pairChecks=0
PASS nd13-15-5 1.85ms profile=experienced pairChecks=0

NonoDream v1.3 reference corpus
5x5: 5 cases, avg 0.67ms, max 1.95ms
6x6: 5 cases, avg 0.21ms, max 0.38ms
7x7: 5 cases, avg 0.35ms, max 0.78ms
8x8: 5 cases, avg 0.53ms, max 1.04ms
9x9: 5 cases, avg 0.49ms, max 1.33ms
10x10: 5 cases, avg 0.32ms, max 0.43ms
11x11: 5 cases, avg 0.45ms, max 0.88ms
12x12: 5 cases, avg 1.48ms, max 2.14ms
13x13: 5 cases, avg 0.84ms, max 1.35ms
14x14: 5 cases, avg 2.62ms, max 7.01ms
15x15: 5 cases, avg 1.75ms, max 3.45ms
55/55 passed in 52.52ms

> nonodream@1.6.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 2.026 ms | 13.029 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 1.204 ms | 2.37 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.495 ms | 3.357 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.45 ms | 4.408 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 1.82 ms | 3.329 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 4.114 ms | 8.674 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 5.741 ms | 14.005 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 4.431 ms | 9.592 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 13.188 ms | 39.844 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 15.101 ms | 42.205 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 39.626 ms | 81.178 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.6.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 6.894 ms | 16.314 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 2.374 ms | 3.757 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 2.957 ms | 4.072 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 3.377 ms | 4.682 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 4.399 ms | 5.311 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 7.752 ms | 12.368 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 21.413 ms | 35.829 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 22.576 ms | 35.489 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 14.176 ms | 16.643 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 32.366 ms | 43.948 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 112.448 ms | 214.897 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.275 ms | 1.479 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.014 ms | 1.384 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 3.453 ms | 3.971 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 6.123 ms | 7.463 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 6.233 ms | 9.82 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 9.22 ms | 13.822 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 33.072 ms | 58.22 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 25.677 ms | 28.846 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 48.876 ms | 77.565 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 154.405 ms | 191.092 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 186.21 ms | 324.048 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 5.386 ms | 12.085 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 5.125 ms | 8.406 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 11.603 ms | 12.42 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 6.74 ms | 11.594 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 15.691 ms | 21.671 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 25.435 ms | 41.478 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 52.442 ms | 73.321 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 31.431 ms | 41.315 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 59.158 ms | 68.202 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 202.529 ms | 316.455 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 267.793 ms | 379.879 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.6.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.685 ms | 0.473 ms | 0.775 ms | 3.604 ms | 0.00 |
| 2 | solved | 0.730 ms | 0.693 ms | 0.925 ms | 1.306 ms | 10.00 |

> nonodream@1.6.0 bench:feedback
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

> nonodream@1.6.0 bench:progression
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

> nonodream@1.6.0 bench:calibration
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

> nonodream@1.6.0 bench:cold-start
> node benchmarks/cold-start-benchmark.js

NonoDream cold-start placement and first-candidate benchmark
Self-placement prior is generation-only and is replaced after first completion.
new         start=5x5 generationMastery=0.30 targetPercentile=0.173 contradictionBudget=0 pairBudget=0
surprise    start=7x7 generationMastery=0.40 targetPercentile=0.318 contradictionBudget=0 pairBudget=0
familiar    start=8x8 generationMastery=0.56 targetPercentile=0.551 contradictionBudget=1 pairBudget=0
experienced start=10x10 generationMastery=0.72 targetPercentile=0.784 contradictionBudget=2 pairBudget=1
First completion overrides self-placement: verified.
4/4 cold-start placements and first-completion transition passed.

> nonodream@1.6.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer             grid=15x15 mastery=0.604 pace=0.00 single=1 pair=1 line=0 depth=0 route=5x5 -> 6x6 -> 6x6 -> 6x6 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
Patient accurate     grid=15x15 mastery=0.857 pace=0.00 single=3 pair=1 line=2 depth=0 route=5x5 -> 6x6 -> 7x7 -> 8x8 -> 9x9 -> 10x10 -> 11x11 -> 12x12 -> …
Fast experienced     grid=15x15 mastery=0.858 pace=1.00 single=14 pair=2 line=8 depth=1 route=5x5 -> 8x8 -> 12x12 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> 15x15 -> …
Hint dependent       grid= 9x9  mastery=0.478 pace=0.00 single=8 pair=0 line=0 depth=0 route=5x5 -> 6x6 -> 6x6 -> 6x6 -> 7x7 -> 7x7 -> 7x7 -> 8x8 -> …
Fast but inaccurate  grid=10x10 mastery=0.527 pace=0.00 single=1 pair=0 line=0 depth=0 route=5x5 -> 6x6 -> 6x6 -> 6x6 -> 7x7 -> 7x7 -> 7x7 -> 7x7 -> …
```

## Calibration regeneration transcript

A second independent `npm run generate:calibration` run completed successfully. The 440 seeded solution boards, per-seed solver traces, score arrays and per-size quantiles matched the previous generation exactly. `createdAt` and `elapsedMs` are intentionally runtime-specific metadata and therefore differ.

```text

> nonodream@1.6.0 generate:calibration
> node benchmarks/generate-difficulty-calibration.js

5x5: 40/40 samples, failures=0
6x6: 40/40 samples, failures=0
7x7: 40/40 samples, failures=0
8x8: 40/40 samples, failures=0
9x9: 40/40 samples, failures=0
10x10: 40/40 samples, failures=0
11x11: 40/40 samples, failures=0
12x12: 40/40 samples, failures=0
13x13: 40/40 samples, failures=0
14x14: 40/40 samples, failures=0
15x15: 40/40 samples, failures=0
Wrote 440 samples with 0 failures in 12500ms.
```
