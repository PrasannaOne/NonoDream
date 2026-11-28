# NonoDream 15×15 performance and memory profile · v1.10.0

This is the extended standalone profile (`SAMPLES=20 npm run bench:stress`). The full `npm run bench:all` suite also ran its integrated 8-sample smoke profile. Both use the generator default `maxAttempts: 500`, three candidates per 15×15 adaptive batch, and an experienced synthetic skill profile.

## Extended 20-run profile

```text
> nonodream@1.10.0 bench:stress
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
| Mean latency | 558.76 ms |
| Median latency | 378.86 ms |
| P90 latency | 1030.96 ms |
| Maximum latency | 1940.02 ms |
| Maximum observed heap-used increase before GC | 13181.2 KiB |
| Maximum retained heap delta after forced GC | 218.0 KiB |
| Maximum retained external-memory delta after forced GC | 0.0 KiB |
| Maximum RSS delta during measured generation | 31808.0 KiB |

GC available: yes (explicit GC used between samples).
Memory values are Node process observations, not browser heap peaks, Android device measurements or device-independent guarantees.
A negative retained delta can occur when garbage collection releases previously retained runtime objects; it is not a negative allocation.
```

The run completed 20/20 batches and validated 60 candidates with zero candidate failures. The measured latency was 558.76 ms mean, 378.86 ms median, 1,030.96 ms P90 and 1,940.02 ms maximum. The maximum observed RSS delta was 31,808 KiB. These figures describe this Node v22.16.0 Linux x64 development host only, not browser heap peaks, Android measurements or device-independent limits.

The separate 8-run integrated profile is captured in `RAW-RUN-V1.10.0-2026-11-22.md`.
