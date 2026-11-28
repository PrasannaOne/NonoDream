
> nonodream@1.11.0 bench:stress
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
| Mean latency | 547.04 ms |
| Median latency | 374.1 ms |
| P90 latency | 1250.2 ms |
| Maximum latency | 1250.2 ms |
| Maximum observed heap-used increase before GC | 9153.2 KiB |
| Maximum retained heap delta after forced GC | 186.7 KiB |
| Maximum retained external-memory delta after forced GC | 0.0 KiB |
| Maximum RSS delta during measured generation | 27160.0 KiB |

GC available: yes (explicit GC used between samples).
Memory values are Node process observations, not browser heap peaks, Android device measurements or device-independent guarantees.
A negative retained delta can occur when garbage collection releases previously retained runtime objects; it is not a negative allocation.
