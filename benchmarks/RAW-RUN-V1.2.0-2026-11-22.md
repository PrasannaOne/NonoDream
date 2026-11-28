# NonoDream v1.2.0 full benchmark run · 2026-11-22

> Captured from `npm run bench:all` after the one-shot feedback-nudge correction. Node.js/Linux development environment. Profiles are synthetic; no human playtest data is represented.

```text

> nonodream@1.2.0 bench:all
> npm run bench && npm run bench:reasoning && npm run bench:diversity && npm run bench:clues && npm run bench:nested && npm run bench:feedback && npm run simulate


> nonodream@1.2.0 bench
> node benchmarks/generation-benchmark.js

# NonoDream full-grid adaptive generation benchmark
Node v22.16.0; linux/x64; 3 samples per profile and size.
All timings include generation, uniqueness + logical validation, trace collection, difficulty analysis and candidate selection.

| Profile | Grid | Single-cell budget | Pair budget | Line-proof budget | Nested depth | Nested probes avg | Samples | Candidates validated | Candidate rejects | Mean | Median | P90 | Max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| new-player | 5×5 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.84 ms | 1.59 ms | 2.63 ms | 2.63 ms |
| new-player | 6×6 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 1.61 ms | 1.62 ms | 1.73 ms | 1.73 ms |
| new-player | 7×7 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.02 ms | 2.92 ms | 3.43 ms | 3.43 ms |
| new-player | 8×8 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.81 ms | 2.85 ms | 3.56 ms | 3.56 ms |
| new-player | 9×9 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 2.54 ms | 2.58 ms | 2.67 ms | 2.67 ms |
| new-player | 10×10 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 3.71 ms | 3.66 ms | 4.16 ms | 4.16 ms |
| new-player | 11×11 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 4.6 ms | 4.5 ms | 5.91 ms | 5.91 ms |
| new-player | 12×12 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 5.97 ms | 5.85 ms | 6.61 ms | 6.61 ms |
| new-player | 13×13 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 13.86 ms | 12.85 ms | 21.07 ms | 21.07 ms |
| new-player | 14×14 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 20.31 ms | 15.78 ms | 32.48 ms | 32.48 ms |
| new-player | 15×15 | 0 | 0 | 0 | 0 | 0 | 3/3 | 9/9 | 0 | 35.78 ms | 33.58 ms | 54.5 ms | 54.5 ms |
| careful-learner | 5×5 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 1.38 ms | 1.62 ms | 1.89 ms | 1.89 ms |
| careful-learner | 6×6 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.93 ms | 3.13 ms | 3.79 ms | 3.79 ms |
| careful-learner | 7×7 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.42 ms | 1.85 ms | 4.25 ms | 4.25 ms |
| careful-learner | 8×8 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 2.41 ms | 2.57 ms | 3.33 ms | 3.33 ms |
| careful-learner | 9×9 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 5.25 ms | 2.41 ms | 11.01 ms | 11.01 ms |
| careful-learner | 10×10 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 7.37 ms | 5.41 ms | 13.68 ms | 13.68 ms |
| careful-learner | 11×11 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 10.34 ms | 7.85 ms | 16.06 ms | 16.06 ms |
| careful-learner | 12×12 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 19.75 ms | 22.3 ms | 24.47 ms | 24.47 ms |
| careful-learner | 13×13 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 29.01 ms | 35.6 ms | 38.62 ms | 38.62 ms |
| careful-learner | 14×14 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 45.42 ms | 41.09 ms | 69.84 ms | 69.84 ms |
| careful-learner | 15×15 | 2 | 1 | 2 | 0 | 0 | 3/3 | 9/9 | 0 | 42.2 ms | 36.26 ms | 63.58 ms | 63.58 ms |
| experienced | 5×5 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 3.38 ms | 3.25 ms | 4.27 ms | 4.27 ms |
| experienced | 6×6 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 1.81 ms | 1.13 ms | 3.27 ms | 3.27 ms |
| experienced | 7×7 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 7.05 ms | 3.94 ms | 16.3 ms | 16.3 ms |
| experienced | 8×8 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 17.68 ms | 11.17 ms | 36.05 ms | 36.05 ms |
| experienced | 9×9 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 25.22 ms | 18.04 ms | 48.09 ms | 48.09 ms |
| experienced | 10×10 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 57.62 ms | 40.07 ms | 95.1 ms | 95.1 ms |
| experienced | 11×11 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 84.29 ms | 86.29 ms | 105.05 ms | 105.05 ms |
| experienced | 12×12 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 96.41 ms | 94.03 ms | 127.23 ms | 127.23 ms |
| experienced | 13×13 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 98.98 ms | 124.81 ms | 150.55 ms | 150.55 ms |
| experienced | 14×14 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 237.32 ms | 201.93 ms | 358.7 ms | 358.7 ms |
| experienced | 15×15 | 14 | 2 | 10 | 2 | 0 | 3/3 | 9/9 | 0 | 243.1 ms | 217.98 ms | 396.65 ms | 396.65 ms |

> nonodream@1.2.0 bench:reasoning
> node benchmarks/human-reasoning-benchmark.js

NonoDream human-reasoning regression benchmark
Fixtures are correctness checks, not human-calibrated difficulty labels.

PASS line-consensus-5x5                     1.30 ms  15 trace steps
PASS single-cell-contradiction-7x7          1.15 ms  27 trace steps
PASS two-cell-forcing-5x5                   1.17 ms  12 trace steps
PASS line-pattern-contradiction-5x5         0.61 ms  15 trace steps
PASS nested-line-pattern-proof-7x7          3.70 ms  21 trace steps

5/5 fixtures passed.

> nonodream@1.2.0 bench:diversity
> node benchmarks/diversity-benchmark.js

# NonoDream solution-pattern diversity benchmark
Node v22.16.0; linux/x64; 12 sequential puzzles per grid size.
Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.

| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-image novelty | Min distance (cells) | Mean generation | Max generation |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 12/12 | 0 | 0 | 0.347 | 5 | 1.687 ms | 11.053 ms |
| 6×6 | 12/12 | 0 | 0 | 0.382 | 10 | 0.744 ms | 1.755 ms |
| 7×7 | 12/12 | 0 | 0 | 0.41 | 15 | 1.011 ms | 1.979 ms |
| 8×8 | 12/12 | 0 | 0 | 0.417 | 20 | 1.337 ms | 3.683 ms |
| 9×9 | 12/12 | 0 | 0 | 0.443 | 28 | 1.491 ms | 2.736 ms |
| 10×10 | 12/12 | 0 | 0 | 0.443 | 36 | 3.672 ms | 7.664 ms |
| 11×11 | 12/12 | 0 | 0 | 0.453 | 45 | 4.831 ms | 12.391 ms |
| 12×12 | 12/12 | 0 | 0 | 0.463 | 56 | 3.803 ms | 7.53 ms |
| 13×13 | 12/12 | 0 | 0 | 0.453 | 64 | 8.924 ms | 19.844 ms |
| 14×14 | 12/12 | 0 | 0 | 0.463 | 75 | 14.126 ms | 43.557 ms |
| 15×15 | 12/12 | 0 | 0 | 0.476 | 91 | 39.144 ms | 76.158 ms |

Total: 132/132 puzzles generated; 0 generation failures.

> nonodream@1.2.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 6.285 ms | 14.66 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 2.22 ms | 3.495 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 2.807 ms | 4.096 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 3.266 ms | 4.345 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 4.676 ms | 4.953 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 7.34 ms | 11.649 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 18.738 ms | 30.346 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 14.99 ms | 19.942 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 12.825 ms | 15.627 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 29.387 ms | 42.244 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 105.177 ms | 200.642 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.324 ms | 1.4 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.045 ms | 1.309 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 3.07 ms | 3.386 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 5.546 ms | 6.411 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 5.212 ms | 8.261 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 7.184 ms | 12.057 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 23.346 ms | 31.266 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 24.221 ms | 28.294 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 44.875 ms | 72.105 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 132.523 ms | 171.646 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 177.417 ms | 303.06 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 4.454 ms | 10.565 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 4.576 ms | 7.083 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 7.791 ms | 9.248 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 6.882 ms | 12.226 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 14.604 ms | 20.568 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 20.745 ms | 32.766 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 42.054 ms | 55.986 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 29.358 ms | 39.532 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 55.778 ms | 65.204 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 178.298 ms | 259.187 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 257.242 ms | 362.723 ms |

Total: 99/99 puzzles; 0 generation failures.

> nonodream@1.2.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.638 ms | 0.488 ms | 0.797 ms | 1.884 ms | 0.00 |
| 2 | solved | 0.670 ms | 0.662 ms | 0.770 ms | 1.042 ms | 10.00 |

> nonodream@1.2.0 bench:feedback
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

> nonodream@1.2.0 simulate
> node simulations/persona-simulation.js

NonoDream deterministic Bayesian persona simulation
Synthetic outcomes only. These are model-behaviour checks, not real player research.

Newcomer           grid= 5x5  mastery=0.231 single=0 pair=0 line=0 depth=0 advanced=0.500
Careful learner    grid=15x15 mastery=0.853 single=3 pair=1 line=2 depth=0 advanced=0.500
Fast experienced   grid=15x15 mastery=0.853 single=14 pair=2 line=8 depth=1 advanced=0.854
Hint dependent     grid= 5x5  mastery=0.174 single=3 pair=0 line=0 depth=0 advanced=0.500
```
