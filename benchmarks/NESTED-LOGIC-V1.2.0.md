# NonoDream v1.2.0 nested proof benchmark

# NonoDream nested line-pattern proof benchmark
Node v22.16.0; linux/x64; 40 repetitions per depth.
Fixture: one hand-authored 7×7 unique puzzle. This measures solver work on one targeted regression case, not general puzzle difficulty.

| Proof depth | Outcome | Mean | Median | P90 | Max | Mean nested probes |
|---:|---|---:|---:|---:|---:|---:|
| 1 | stalled | 0.622 ms | 0.486 ms | 0.804 ms | 1.889 ms | 0.00 |
| 2 | solved | 0.667 ms | 0.651 ms | 0.786 ms | 1.016 ms | 10.00 |
