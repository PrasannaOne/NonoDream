# NonoDream v1.18.0 · Release benchmark report

**Release:** Shared Hybrid-Domain Propagation  
**Runtime:** Node v22.16.0 · Linux · x64  
**Source:** v1.18.0 working tree; raw command transcripts are under `benchmarks/run-logs/v1.18.0/`.

## Engineering change

The advanced three-line, four-line, five-line and paired-line reasoning stages now share one solver-local set of candidate domains for every row and column. Previously each stage reconstructed domains from the current board. A pattern removed by a complete proof could therefore disappear from that stage's local state and be rediscovered by the next stage. The new shared domains preserve sound eliminations across stages, filter further when proven board cells are added, derive only complete row/column consensus, and rerun the ordered reasoning ladder when domains shrink without immediately forcing a cell.

This is a hybrid propagation improvement, not a sixth-line technique. It adds no new player setting, technique posterior, onboarding step or save migration. The shared state is scoped to one `solveLogically` invocation, so hypothetical probes have isolated domains.

## Targeted exact-unique fixture comparison

Both 8×8 fixtures were independently confirmed unique by the row-mask oracle (2,449 DFS nodes each). In the v1.17 baseline, the combined three-/four-line path stalled and the isolated five-line proof made two additional forced deductions. In v1.18, shared domains let three-/four-line reasoning cooperate to solve both complete boards from blank with `maxFiveLineChecks: 0`.

| Fixture | Three-line checks / removals | Four-line checks / removals | Five-line checks | Shared-domain prunings | Independent oracle nodes |
|---|---:|---:|---:|---:|---:|
| Column-primary original | 49,703 / 15 | 49,986 / 24 | 0 | 39 | 2,449 |
| Row-primary transpose | 49,770 / 15 | 49,860 / 24 | 0 | 39 | 2,449 |

The historical v1.17 post-four-line-stall states remain in the fixtures to isolate five-line correctness:

| Fixture axis | Five-line checks | Pattern removals | Forced cells | Opposite values independently rejected |
|---|---:|---:|---:|---:|
| Column-primary | 5,647 | 4 | 2 | 2 |
| Row-primary | 11,303 | 4 | 2 | 2 |

This demonstrates cooperation on two deliberately selected 8×8 fixtures. It does not establish that five-line reasoning is unnecessary for other puzzles or that the engine's output is human-calibrated.

## Shared hybrid-domain soundness and propagation

`npm run bench:hybrid`:

- 220 deterministic known-solution partial boards across 5×5–15×15, 20 cases per size.
- 159 solved; 61 safely stalled.
- Zero false contradictions and zero incorrect commitments.
- 617 shared-domain pattern prunings; 769 board-filter removals; nine re-propagation rounds.
- Total solver CPU time: 332.96 ms; maximum single-case time: 22.91 ms; benchmark wall time: 343.58 ms.

This corpus checks commitments against known solutions. It is not an independent uniqueness benchmark or a formal proof over all Nonogram clue sets.

## Other solver assurance

| Component | Cases | Result |
|---|---:|---|
| Independent row-mask exact oracle | 126 | 126 completed; zero failures or cap exhaustion |
| Randomized proof-soundness corpus | 300 | 0 false contradictions; 0 wrong commitments; 239 solved and 61 safely stalled |
| Three-line randomized soundness | 220 | 0 false contradictions; 0 wrong deductions; targeted fixture forces 13 cells |
| Four-line randomized soundness | 220 | 0 false contradictions; 0 wrong deductions; six sampled activations |
| Five-line randomized soundness | 220 | 0 false contradictions; 0 wrong deductions; two sampled activations |

The independent oracle processed 805,865 DFS nodes in total; its largest case used 315,063 nodes. Production logical-solver time reported by that benchmark was 18.44 ms. Randomized activation counts describe only these deterministic samples and should not be interpreted as population rates.

## Generation and performance

### Full-grid generation benchmark

Three samples per profile and grid size; nine candidates validated per profile/size; zero candidate rejections. Experienced 15×15 profile: mean 279.34 ms, median 208.73 ms, maximum 500.52 ms. This is a Node development-host measurement.

### Expert candidate-pool smoke

Four-seed deterministic comparison: four selected puzzles in each arm and six unique selected fingerprints independently confirmed across the comparison. Mean generation time was 394.52 ms for the three-candidate arm and 604.16 ms for the five-candidate arm. The trace differences are engine-relative evidence only, not human difficulty or perceived challenge.

### 15×15 generation stress

Eight runs, 24 candidates, zero generation failures. Mean 437.17 ms, median 325.23 ms, P90/maximum 962.04 ms. Maximum observed Node heap-used increase before GC was 11,410.4 KiB; post-GC retained heap delta 263.7 KiB; RSS delta 20,488 KiB.

### Synthetic fully-ready Worker-preload shared-core stress

The harness invokes `generatePreloadedPuzzle`, the shared core called by the Worker handler. It is not a browser Worker thread or physical device test.

| Grid | Batches | Candidates | Candidate failures | Candidates with five-line work | Max five-line checks | Median | P90 / max | Max transient heap | Max retained heap delta | Max RSS delta |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 12×12 | 8/8 | 40 | 0 | 1 | 49,858 | 323.59 ms | 402.94 ms | 13,843.45 KiB | 244.67 KiB | 21,004 KiB |
| 15×15 | 8/8 | 40 | 0 | 0 | 0 | 590.45 ms | 2,016.59 ms | 18,321.06 KiB | 356.45 KiB | 25,208 KiB |

The 12×12 active candidate consumed almost all of its configured five-line checks but removed no patterns in this v1.18 run. The 15×15 sample did not activate five-line work. These numbers report workload and latency, not a demonstrated five-line deduction or a worst-case active 15×15 proof.

## Release gate

- Automated tests: **179/179 passed**.
- JavaScript and `.mjs` syntax checks: passed.
- Full `bench:all` aggregate: not claimed; component benchmarks above were run independently to avoid treating an environment timeout as a successful benchmark.
- Fresh ZIP extraction and retest: recorded separately in `FRESH-ARCHIVE-RETEST-V1.18.0.md`.

## What these measurements do not prove

- They do not prove a formal solver theorem for all possible clue sets or execution paths.
- They do not show human-perceived difficulty, expert recognition or beginner friendliness.
- Node shared-core timing and memory figures are not browser Worker isolation, Android, thermal or low-end-device measurements.
- No real-player calibration study was conducted in this release.
