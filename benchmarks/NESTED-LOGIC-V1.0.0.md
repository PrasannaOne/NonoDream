
> nonodream@1.0.0 bench:nested
> node benchmarks/nested-proof-benchmark.js

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 50 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.624 ms | 0.505 ms | 0.754 ms | 1.891 ms | 0.00 |
| 2 | solved | 0.667 ms | 0.630 ms | 0.781 ms | 1.371 ms | 10.00 |
