# NonoDream v1.14.0 release benchmark report

**Runtime:** Node v22.16.0 · Linux x64  
**Release:** Four-Line Reasoning & Proof Safety  
**Date:** 2026-11-23

## Release gate

| Check | Result |
|---|---:|
| Automated tests | 154/154 passed |
| JavaScript syntax checks | Passed |
| Four-line targeted fixture | Passed |
| Four-line randomized soundness | 220/220 passed |
| Generated 15×15 four-line puzzle | Solved; independent uniqueness completed |
| Existing independent uniqueness corpus | 126/126 passed |
| Existing proof-soundness corpus | 300/300 passed |
| Existing three-line soundness corpus | 220/220 passed |
| Expert candidate-pool smoke | 4/4 per arm; all oracle checks completed |
| 15×15 stress | 8/8 runs; 24 candidate validations; zero failures |
| Full `bench:all` aggregate | Timed out at 300 seconds; not marked passed |

## New four-line reasoning results

### Targeted 11×11 partial-state fixture

- Existing three-line reasoning stalls.
- Four-line consistency removes six line patterns and forces two cells.
- The final rerun used 49,996 crossing checks (the earlier recorded run used 49,952).
- An independent row-mask exact-search oracle separately tested each opposite cell value under the same initial marks. Both searches completed with zero solutions.

### Generated 15×15 unique puzzle

- Seed: `nonodream-v114-fourline-activation-34`.
- Without four-line reasoning, the production logical solver stalls.
- With four-line reasoning, it solves the generated puzzle after removing eight patterns and forcing three cells.
- Four-line checks: 49,988 in the final rerun (the earlier recorded run used 48,232).
- Independent exact oracle: column-first orientation, exactly one solution, completed in 492,954 DFS nodes (below the 5,000,000 node cap).

### Randomized soundness

| Measure | Result |
|---|---:|
| Cases | 220 |
| Grid sizes | 5×5–15×15 |
| Budgets | 1, 1,000, 12,000, 50,000 |
| False contradictions | 0 |
| Wrong commitments | 0 |
| Committed cells checked against known solutions | 23,701 |
| Cases with four-line pruning | 11 |
| Total four-line crossing checks | 587,839 in the final rerun (586,013 in the earlier run) |

This is sampled soundness evidence, not a formal proof.

### 15×15 generation activation sweep

| Measure | Result |
|---|---:|
| Deterministic seeds | 60 |
| Successful generated puzzles | 60 |
| Generator failures | 0 |
| Four-line activations | 1 |
| Maximum observed four-line checks | 49,988 |
| Maximum generation time | 1,086.80 ms (final rerun; earlier run: 945.61 ms) |
| Total sweep time | 8,851.77 ms (final rerun) |

The generator performs its production uniqueness validation for all 60 puzzles. Only the named 15×15 fixture above was independently exact-oracle checked. The low activation rate is explicitly retained as a limitation; the technique is not yet common in the random generated sample.

## Existing verification reruns

### Independent exact uniqueness oracle

- 126 deterministic cases across 5×5–15×15.
- 805,865 total DFS nodes; maximum case 315,063 nodes.
- Row-first orientation: 59; column-first: 67.
- Zero failures and no oracle budget exhaustion.
- This is a bounded sample, not a universal uniqueness proof.

### Randomized proof-soundness property benchmark

- 300 known-valid partial boards across 5×5, 7×7, 10×10, 12×12 and 15×15.
- Zero false contradictions; zero wrong commitments.
- 239 solved; 61 safely stalled.

### Three-line consistency

- 220 known-valid partial boards across 5×5–15×15.
- Zero false contradictions; zero wrong commitments.
- Three random cases activated three-line pruning; the targeted 5×5 fixture forced 13 cells.

### Expert candidate-pool smoke

| Measure | 3 candidates | 5 candidates |
|---|---:|---:|
| Successful selected puzzles | 4/4 | 4/4 |
| Advanced-technique engine traces | 1/4 | 3/4 |
| Mean engine score | 48.383 | 84.710 |
| Mean generation time | 556.83 ms | 808.86 ms |
| Independent unique confirmations | 4 | 4 |

This final four-seed smoke benchmark explicitly sets `maxFourLineChecks: 0` to isolate candidate-pool behavior. Mean generation time was 556.83 ms (three candidates) versus 808.86 ms (five candidates); all six selected fingerprints received completed independent uniqueness confirmations. It is a small synthetic comparison, not human-difficulty evidence.

### 15×15 generation and memory stress

| Measure | Result |
|---|---:|
| Successful runs | 8/8 |
| Candidate validations | 24 |
| Candidate failures | 0 |
| Four-line budget available per candidate | 50,000 |
| Four-line checks in selected candidates | 0 |
| Mean latency | 1,012.95 ms |
| Median latency | 678.92 ms |
| P90 / maximum latency | 1,939.96 ms |
| Maximum heap-used increase before GC | 11,593.9 KiB |
| Maximum retained heap delta after GC | 278.8 KiB |
| Maximum retained external-memory delta | 0 KiB |
| Maximum RSS delta | 20,220 KiB |

The selected candidates in this sample did not require four-line pruning. Measurements are Node/Linux process observations, not browser or Android device measurements.

## Final rerun logs

The final release rerun logs are preserved in `benchmarks/run-logs/v1.14.0/final-release/`: 154-test run, syntax check, four-line benchmark, 126-case independent oracle, 300-case proof-soundness benchmark, 220-case three-line benchmark, four-seed expert-pool smoke, eight-run 15×15 stress profile and persona simulation. The four-line final rerun reported 49,996 checks for the 11×11 fixture, 49,988 for the generated 15×15 fixture, 1,086.80 ms maximum in the 60-seed generation sweep, and 587,839 total crossing checks in the randomized sample.

## Aggregate benchmark limitation

`npm run bench:all` exceeded the environment's 300-second execution limit after the three-line benchmark while entering the four-line benchmark. The four-line benchmark, expert-pool smoke, stress benchmark and persona simulation completed as separate commands. The aggregate is therefore recorded as timed out, not passed. Exact command transcripts are retained under `benchmarks/run-logs/v1.14.0/`.

## Human calibration and device QA

No real-player study was conducted. Synthetic personas and engine trace counts do not establish human skill recognition or perceived difficulty. Physical Android/browser Worker responsiveness, memory, service-worker upgrade, offline operation and lifecycle QA remain outstanding.
