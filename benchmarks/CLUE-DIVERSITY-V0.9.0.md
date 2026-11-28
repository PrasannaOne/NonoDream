> `npm run bench:clues` · 2026-11-22


> nonodream@0.9.0 bench:clues
> node benchmarks/clue-diversity-benchmark.js

# NonoDream clue-rhythm diversity benchmark
Node v22.16.0; linux/x64; 3 selected puzzles per grid/profile; 3 candidates per selection.
Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.

| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |
|---|---:|---:|---:|---:|---:|---:|
| newcomer | 5×5 | 3/3 | 0.575 | 0.339 | 7.907 ms | 19.256 ms |
| newcomer | 6×6 | 3/3 | 0.379 | 0.29 | 3.408 ms | 5.709 ms |
| newcomer | 7×7 | 3/3 | 0.273 | 0.254 | 3.537 ms | 6.545 ms |
| newcomer | 8×8 | 3/3 | 0.391 | 0.358 | 3.424 ms | 4.423 ms |
| newcomer | 9×9 | 3/3 | 0.403 | 0.34 | 4.216 ms | 4.484 ms |
| newcomer | 10×10 | 3/3 | 0.378 | 0.353 | 8.656 ms | 13.788 ms |
| newcomer | 11×11 | 3/3 | 0.415 | 0.405 | 20.403 ms | 33.473 ms |
| newcomer | 12×12 | 3/3 | 0.431 | 0.424 | 17.714 ms | 21.749 ms |
| newcomer | 13×13 | 3/3 | 0.426 | 0.422 | 13.795 ms | 16.769 ms |
| newcomer | 14×14 | 3/3 | 0.442 | 0.423 | 30.805 ms | 44.043 ms |
| newcomer | 15×15 | 3/3 | 0.435 | 0.432 | 109.071 ms | 202.677 ms |
| developing | 5×5 | 3/3 | 0.283 | 0.249 | 1.375 ms | 1.91 ms |
| developing | 6×6 | 3/3 | 0.372 | 0.26 | 1.196 ms | 1.328 ms |
| developing | 7×7 | 3/3 | 0.335 | 0.308 | 3.241 ms | 3.644 ms |
| developing | 8×8 | 3/3 | 0.385 | 0.308 | 5.989 ms | 7.021 ms |
| developing | 9×9 | 3/3 | 0.399 | 0.389 | 5.386 ms | 8.553 ms |
| developing | 10×10 | 3/3 | 0.361 | 0.346 | 7.713 ms | 12.85 ms |
| developing | 11×11 | 3/3 | 0.385 | 0.382 | 28.974 ms | 46.335 ms |
| developing | 12×12 | 3/3 | 0.437 | 0.423 | 27.78 ms | 31.448 ms |
| developing | 13×13 | 3/3 | 0.417 | 0.397 | 54.498 ms | 99.394 ms |
| developing | 14×14 | 3/3 | 0.44 | 0.409 | 145.23 ms | 172.915 ms |
| developing | 15×15 | 3/3 | 0.432 | 0.412 | 190.228 ms | 322.734 ms |
| experienced | 5×5 | 3/3 | 0.32 | 0.281 | 5.145 ms | 12.078 ms |
| experienced | 6×6 | 3/3 | 0.28 | 0.202 | 4.975 ms | 8.012 ms |
| experienced | 7×7 | 3/3 | 0.34 | 0.304 | 12.691 ms | 15.194 ms |
| experienced | 8×8 | 3/3 | 0.325 | 0.274 | 5.156 ms | 9.635 ms |
| experienced | 9×9 | 3/3 | 0.396 | 0.362 | 12.467 ms | 19.1 ms |
| experienced | 10×10 | 3/3 | 0.348 | 0.316 | 23.796 ms | 41.511 ms |
| experienced | 11×11 | 3/3 | 0.389 | 0.386 | 44.693 ms | 58.168 ms |
| experienced | 12×12 | 3/3 | 0.374 | 0.329 | 30.92 ms | 42.477 ms |
| experienced | 13×13 | 3/3 | 0.415 | 0.397 | 61.611 ms | 69.128 ms |
| experienced | 14×14 | 3/3 | 0.441 | 0.419 | 195.884 ms | 285.835 ms |
| experienced | 15×15 | 3/3 | 0.405 | 0.395 | 298.082 ms | 419.922 ms |

Total: 99/99 puzzles; 0 generation failures.
