# NonoDream v0.3.0 generation performance report

Date: 2026-11-21  
Environment: Node.js v22.16.0, Linux x64, development container.  
Method: deterministic seeds, Node `performance.now()`. Adaptive rows include three complete candidates, uniqueness validation, logical validation, trace capture, difficulty scoring and percentile selection. These are not Android benchmarks.

## 15×15 single-puzzle comparison

The following 30 deterministic seeds (`nd-perf-15-000` through `nd-perf-15-029`) were run before and after the v0.3.0 solver optimisations on the same development environment. The default single-puzzle proof budget is 16.

| Metric | v0.2 baseline | v0.3.0 | Change |
|---|---:|---:|---:|
| Mean | 111.84 ms | 62.47 ms | −44.1% |
| Median | 64.35 ms | 32.94 ms | −48.8% |
| P90 | 282.05 ms | 148.56 ms | −47.3% |
| Maximum | 586.71 ms | 292.55 ms | −50.1% |

The main improvements are cached line-pattern masks, computing clues once per random solution, bitwise forced-cell consensus and removing redundant end-of-pass line rescans. Uniqueness checking was not the dominant cost in the baseline profile; repeated logical validation was.

## 15×15 adaptive three-candidate batches

| Profile | Proof budget | Samples | Mean | Median | P90 | Maximum |
|---|---:|---:|---:|---:|---:|---:|
| New player (mastery 0.3) | 5 | 12 | 98.38 ms | 97.29 ms | 153.12 ms | 221.77 ms |
| Expert profile (mastery 1.0) | 16 | 12 | 197.85 ms | 226.75 ms | 273.70 ms | 399.73 ms |

For reference, an earlier 12-seed adaptive run with the line-mask cache but before proof-budget scaling and solver-trace reuse averaged 210.19 ms (median 232.05 ms, P90 304.46 ms, maximum 455.46 ms). The current expert-profile mean is about 5.9% lower than that intermediate measurement. The beginner profile also uses a lower proof budget, so it is a different workload rather than a like-for-like algorithm-only comparison.

## Current all-size benchmark

Eight adaptive three-candidate samples per cell, run by `npm run bench`:

| Profile | Grid | Proof budget | Mean | Median | P90 | Maximum |
|---|---:|---:|---:|---:|---:|---:|
| New player | 5×5 | 5 | 1.98 ms | 0.74 ms | 3.10 ms | 8.45 ms |
| New player | 8×8 | 5 | 2.66 ms | 1.68 ms | 3.48 ms | 8.85 ms |
| New player | 11×11 | 5 | 10.69 ms | 10.01 ms | 11.70 ms | 26.25 ms |
| New player | 13×13 | 5 | 40.92 ms | 38.83 ms | 49.71 ms | 67.39 ms |
| New player | 14×14 | 5 | 52.65 ms | 34.59 ms | 76.72 ms | 127.20 ms |
| New player | 15×15 | 5 | 80.12 ms | 61.02 ms | 114.90 ms | 151.78 ms |
| Expert | 5×5 | 16 | 1.35 ms | 1.28 ms | 2.39 ms | 2.54 ms |
| Expert | 8×8 | 16 | 3.24 ms | 1.43 ms | 5.73 ms | 7.14 ms |
| Expert | 11×11 | 16 | 19.08 ms | 18.83 ms | 26.67 ms | 32.82 ms |
| Expert | 13×13 | 16 | 73.35 ms | 81.99 ms | 107.20 ms | 113.49 ms |
| Expert | 14×14 | 16 | 140.24 ms | 69.80 ms | 259.93 ms | 303.27 ms |
| Expert | 15×15 | 16 | 148.31 ms | 100.81 ms | 207.12 ms | 384.08 ms |

## Interpretation and remaining limits

- The initial 15×15 baseline's mean fell by about 44% on the same 30 seeds.
- A new-player 15×15 adaptive batch averaged about 81 ms in the eight-sample report. An expert-profile batch averaged about 159 ms.
- The tail is variable: the expert 15×15 sample reached 419 ms. Background generation is still important.
- The browser Worker should keep normal generation away from the game UI thread. Actual Android Worker startup, memory, CPU throttling and the synchronous fallback have not been tested yet.
- Difficulty scores remain provisional. More proof probes do not automatically mean a puzzle is more enjoyable or objectively harder to every human.
- All v0.3.0 benchmark samples completed successfully. A larger multi-device run is still required before setting a release performance promise.

## Reproduce

```bash
npm run bench
```

Use `SAMPLES=20 npm run bench` for a larger local sample. The benchmark has no external dependencies.
