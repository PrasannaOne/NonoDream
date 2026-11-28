# Aggregate benchmark execution note · v1.12.0

`npm run bench:all` was started twice. Both invocations reached the expert candidate-pool stage after the preceding benchmark commands had emitted successful completion summaries, but each aggregate invocation exceeded the 300-second execution limit of the command environment. The aggregate command is not claimed as completed.

The benchmarks that had run before the limit were:

- generation across supported sizes and profiles;
- human reasoning fixtures;
- paired-line consistency;
- fixed reference corpus;
- solution-pattern diversity;
- clue-pattern diversity;
- nested proof;
- difficulty feedback;
- adaptive progression personas;
- 440-sample engine-relative calibration;
- natural cold-start;
- 126-case independent uniqueness / logical-solver differential benchmark;
- 300-case known-solution soundness benchmark.

After the aggregate limit, the integrated four-seed expert-pool smoke, full eight-seed expert-pool benchmark, 8-run 15×15 stress benchmark and persona simulation were run individually and completed. The full component list therefore has individual results, but the aggregate command's own exit status is a timeout and remains disclosed as such.

The attempt `SAMPLES=20 ORACLE_SAMPLE_LIMIT=8 npm run bench:expert-pool` also exceeded the command environment limit. It is explicitly not counted as a completed experiment. The completed comparative result is the eight-seed run.
