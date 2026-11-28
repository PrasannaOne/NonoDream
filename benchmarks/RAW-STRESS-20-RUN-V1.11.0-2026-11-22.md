
> nonodream@1.11.0 bench:stress
> node --expose-gc benchmarks/performance-stress-benchmark.js

# NonoDream 15×15 adaptive generation stress and memory benchmark
Runtime: v22.16.0; linux/x64; 20 measured runs; 3 candidates requested per run.
Path includes puzzle generation, clue/shape gates, production solver, uniqueness, trace analysis, difficulty ranking and novelty tie-breakers.
Profile: experienced mastery 0.95 with technique-specific evidence; grid size fixed at 15×15.

| Measure | Result |
|---|---:|
| Successful generation runs | 20/20 |
| Candidate validations | 60 |
| Candidate failures | 0 |
| Nested line-pattern probes (selected candidates) | 0 |
| Mean latency | 533.67 ms |
| Median latency | 345.54 ms |
| P90 latency | 967.98 ms |
| Maximum latency | 1983.66 ms |
| Maximum observed heap-used increase before GC | 13804.8 KiB |
| Maximum retained heap delta after forced GC | 206.3 KiB |
| Maximum retained external-memory delta after forced GC | 0.0 KiB |
| Maximum RSS delta during measured generation | 34076.0 KiB |

GC available: yes (explicit GC used between samples).
Memory values are Node process observations, not browser heap peaks, Android device measurements or device-independent guarantees.
A negative retained delta can occur when garbage collection releases previously retained runtime objects; it is not a negative allocation.
