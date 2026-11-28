# NonoDream v1.19.0 · Release benchmark report

**Release:** Grouped-Band Consistency  
**Runtime:** Node v22.16.0 · Linux · x64  
**Source:** v1.19.0 working tree; raw grouped benchmark output is `benchmarks/run-logs-v1.19.0-grouped-band.txt`.

## Engineering change

The new `grouped-band-consistency` stage joins two complete contiguous bands of rows or columns and checks their combined candidate assignments against every perpendicular clue domain. The row and column bands share the solver-invocation monotonic candidate domains introduced in v1.18. Bands are coupled by pairwise joins; they are not independent mini-puzzles.

Default layouts include 11×11 = 5+3+3, 12×12 = 5+4+3, 13×13 = 5+5+3, 14×14 = 5+5+4 and 15×15 = 5+5+5. For each band pair, the complete candidate Cartesian product multiplied by the perpendicular line count must fit the remaining `maxGroupedLineChecks` budget (0–50,000). Otherwise, that entire pair is skipped without pruning. A completed pair can remove only line patterns that have no supported tuple. A supported tuple is a necessary condition, not proof that all unselected bands can be jointly completed; this is not a complete global CSP solver.

## Targeted partial-board regressions

Two deterministic fixtures compare the same starting marks with the existing paired/three/four/five-line budgets and with an additional grouped budget.

| Fixture | Layout | Baseline deductions | Grouped deductions | Additional deductions | Grouped pattern removals | Grouped checks |
|---|---|---:|---:|---:|---:|---:|
| 11×11 | 5+3+3 | 84 | 87 | 3 | 19 | 40,499 |
| 15×15 | 5+5+5 | 154 | 166 | 12 | 5 | Within 50,000 |

Both solvers stall on these partial boards; the grouped stage does not claim to solve either complete puzzle. Every committed cell in both grouped runs matched the known completed grid. These are targeted examples selected to demonstrate the technique, not a representative estimate of average improvement or an exact uniqueness proof.

## Matched 220-case known-solution sample

`npm run bench:grouped-band` runs the same deterministic 220 known-solution partial boards through a baseline arm and a grouped arm. Both arms use identical contradiction, forcing-pair, line-pattern, paired-line, three-line, four-line and five-line budgets. Only the grouped arm receives up to 50,000 grouped checks. Every commitment in both arms is compared with the hidden solution.

| Grid | Cases | Baseline solved | Grouped solved | Cases with extra deductions | Group removals | Group checks | Mean grouped-arm solver ms | Max grouped-arm solver ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 5×5 | 20 | 17 | 17 | 0 | 0 | 0 | 0.194 | 1.796 |
| 6×6 | 20 | 15 | 15 | 0 | 0 | 308 | 0.540 | 5.186 |
| 7×7 | 20 | 14 | 14 | 0 | 0 | 244 | 0.548 | 1.979 |
| 8×8 | 20 | 12 | 12 | 0 | 0 | 435 | 0.996 | 4.520 |
| 9×9 | 20 | 17 | 17 | 0 | 0 | 492 | 0.605 | 4.290 |
| 10×10 | 20 | 15 | 15 | 0 | 0 | 1,042 | 0.702 | 4.146 |
| 11×11 | 20 | 9 | 9 | 0 | 1 | 7,606 | 1.775 | 5.633 |
| 12×12 | 20 | 12 | 12 | 0 | 0 | 3,734 | 0.739 | 3.322 |
| 13×13 | 20 | 11 | 11 | 0 | 0 | 6,311 | 0.956 | 3.172 |
| 14×14 | 20 | 12 | 12 | 0 | 0 | 2,873 | 1.057 | 3.356 |
| 15×15 | 20 | 9 | 9 | 1 | 4 | 6,491 | 1.870 | 5.933 |

- 220/220 known-solution cases completed with zero false contradictions and zero incorrect commitments.
- Grouped pruning activated in 2/220 cases. One case gained an additional committed cell; one case had pattern removals without an additional cell.
- Five candidate patterns were removed across the sample after 29,536 grouped crossing checks.
- 354 complete band-pair evaluations were completed; 62 pairs were skipped because the remaining budget could not cover their complete worst-case scan.
- Grouped-arm solver time was 199.64 ms total; mean 0.91 ms per case; maximum 5.93 ms; benchmark wall time 423.84 ms. This timing is from the root-level clean extracted-copy rerun.

The activation rate is low in this random sample. The release therefore treats grouped-band consistency as a rare specialist technique for difficult states, not a broad solving-rate improvement or performance optimisation. The matched benchmark is finite sampled assurance, not a formal proof over all clue sets, branches, or device runtimes.


## Existing solver regression checks rerun for v1.19

The release candidate also reran the established reasoning checks independently of the grouped-band sample:

- Shared hybrid-domain propagation: 220 known-solution cases, 159 solved and 61 safely stalled; zero false contradictions and zero incorrect commitments; 617 shared-domain prunings, 769 board-filter removals and nine re-propagation rounds.
- Independent exact row-mask oracle: 126/126 cases completed; 805,865 DFS nodes total; no cap-exhausted cases. The largest individual case used 315,063 nodes.
- Proof-soundness corpus: 300/300 cases; zero false contradictions and zero wrong commitments.
- Three-line consistency: 220 cases; zero false contradictions and zero wrong deductions.
- Four-line consistency: targeted 11×11 and 15×15 regressions plus 220 randomized known-solution cases; zero false contradictions and zero wrong deductions.
- Five-line consistency: both historical axis fixtures passed; 220 randomized known-solution cases; zero false contradictions and zero wrong deductions.

Raw component transcripts are retained in `benchmarks/run-logs-v1.19.0-regression-benchmarks.txt`. These bounded corpora complement, but do not replace, the grouped-band benchmark or a formal solver proof.

## Adaptive and compatibility guardrails

- Technique level: 8 (`grouped-band-consistency`).
- First exposure requires global mastery ≥0.995 plus at least two five-line observations with readiness ≥0.92. The initial grouped budget is 5,000 checks.
- After two grouped observations, sustained work follows the grouped-band readiness estimate and global mastery, capped at 50,000 checks. A low-readiness 1,000-check re-probe is reserved for mastery ≥0.999.
- The budget is zero in the synchronous foreground fallback and standalone difficulty analysis. The feature is used only in evidence-gated background Worker generation.
- Player-model schema 12 and progress key v6 are unchanged. Older schema-12 saves receive the new neutral technique prior during normalisation, preserving earlier evidence.
- Service-worker shell advances v26→v27 and includes `web-port/line-group-scheduler.js` in the offline app shell.

## Release validation

- Full automated suite: **188/188 passed**, zero failures.
- `npm run check`: passed for project JavaScript, `.mjs` scripts and the service worker.
- Fresh-extracted grouped-band rerun: 220/220 known-solution cases, zero false contradictions and zero incorrect commitments; 29,536 checks, five pattern removals, 354 complete band-pair evaluations and 62 budget skips. Grouped-arm solver time was 199.64 ms total (0.91 ms mean, 5.93 ms maximum).
- Targeted grouped-band tests: 4/4 passed; adaptive-generator, Worker and player-model integration coverage is included in the full suite.

## Verification boundaries

The targeted fixtures and 220-case random sample validate commitments against known completed grids. They do not prove uniqueness, establish a formal proof across every possible puzzle, or measure human difficulty. The Node/Linux timing is not browser Worker-thread, Android, low-end-device or thermal profiling. Real-player calibration and physical-device QA remain open.
