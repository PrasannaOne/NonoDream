# NonoDream v1.16.0 · Release benchmark report

**Release:** Five-Line Consistency & Bounded Proof Safety  
**Date:** 2026-11-23  
**Runtime:** Node v22.16.0, Linux x64 for performance runs

## Automated checks

| Check | Result | Scope |
|---|---:|---|
| Automated regression suite | 168/168 | Node test suite, including Worker budget integration, legacy model migration and release integrity |
| Syntax | Passed | `web-port/`, `tests/`, `benchmarks/`, `simulations/` JavaScript and MJS, plus `service-worker.js` |
| Five-line targeted fixture | Passed | Independently unique 8×8 partial state, four-line stall, column-primary quintuple and opposite-value rejection |
| Five-line randomized soundness | 220/220 | Known-solution partial boards across 5×5–15×15, five budgets |
| Independent exact uniqueness | 126/126 | Deterministic puzzle sample across all supported sizes; no incomplete cases |
| Existing proof soundness | 300/300 | Known-valid partial boards, no false contradictions or wrong commitments |
| Three-line randomized soundness | 220/220 | Known-solution partial boards |
| Four-line randomized soundness | 220/220 | Known-solution partial boards |

## Deterministic fixture research

The packaged `npm run research:five-line` command was rerun after correcting its script path. The seeded search examined 42,724 partial boards: 14,297 stalled after four-line reasoning, 216 produced fresh five-line forced cells, 215 were rejected as ambiguous by the independent exact oracle, and one unique fixture was confirmed. The search completed in 29,802 ms. This development-only search is reproducible but is not part of normal gameplay.

## Full-grid generation sample

The generation benchmark exercised three synthetic profiles across all 11 supported grid sizes (5×5–15×15): 33 profile/size combinations, 297 candidates validated, zero candidate rejects. The experienced 15×15 profile averaged 240.20 ms across its three samples (maximum 414.45 ms). These are Node/Linux generator measurements, not human solve times or mobile-device timings.

## Five-line targeted fixture and budget sweep

The exact 8×8 fixture is `five-line-unique-8x8-column-quintuple-01`. The independent row-mask oracle confirms one solution after 2,449 DFS nodes using column-first search. The ordinary three-/four-line baseline stalls after 49,823 four-line checks. The five-column group `[1,2,3,4,7]`, with candidate-domain sizes `[2,4,7,4,3]`, requires 5,376 crossing checks as a complete group. At a 6,000 budget, the production pass uses 5,647 total checks across fully completed groups, removes four patterns in the recorded full trace, and forces the two expected cells. The independent oracle finds zero completions for either opposite cell assumption.

| Five-line budget | Checks used | Pattern removals | Target cells forced | Budget exhausted |
|---:|---:|---:|---:|---|
| 1 | 0 | 0 | 0 | Yes |
| 1,000 | 0 | 0 | 0 | Yes |
| 5,000 | 4,348 | 3 | 0 | Yes |
| 6,000 | 5,647 | 4 | 2 | Yes |
| 12,000 | 11,736 | 5 | 2 | Yes |
| 50,000 | 16,365 | 9 | 2 | No |

The budget is all-or-nothing at the quintuple level. No partial group is used to remove candidate patterns.

## Five-line randomized known-solution checks

| Measure | Result |
|---|---:|
| Cases | 220 |
| Grid sizes | 5×5 through 15×15 |
| Budgets | 1, 1,000, 6,000, 25,000, 50,000 |
| False contradictions | 0 |
| Wrong deductions | 0 |
| Committed cells compared with known completion | 23,663 |
| Cases with five-line pruning | 8 |
| Total five-line checks | 688,115 |
| Maximum checks in one case | 49,999 |
| Wall time | 329.67 ms |

This harness is known-solution soundness sampling. It does not establish uniqueness of the random boards, completeness of the solver or human-perceived difficulty.

## Existing solver assurance

### Independent exact oracle

The 126-case exact oracle completed across 5×5–15×15 with zero failures and zero node-budget exhaustion. Aggregate oracle work was 805,865 DFS nodes and 5,875.04 ms; the slowest sampled case was 696.87 ms. The benchmark independently chooses row- or column-first search from estimated line-pattern branching. It does not call production uniqueness helpers.

### Existing proof-soundness property benchmark

300 known-valid partial boards: zero contradictions, zero wrong commitments; 239 solved and 61 safely stalled. Total solver CPU time 635.96 ms; maximum case 59.04 ms. This remains sampled evidence across current proof paths, not a formal proof.

### Three-line consistency

220/220 known-solution partial boards: zero false contradictions, zero wrong deductions; the targeted fixture forces 13 cells. Randomized activation occurred in 3 cases.

### Four-line consistency

220/220 known-solution partial boards: zero false contradictions and zero wrong deductions; 11 random cases activated four-line pruning. Existing 11×11 isolated column-axis fixture and independently unique 15×15 fixture passed. The 60-seed 15×15 generation sweep produced 60/60 valid puzzles; one activated four-line reasoning. Maximum observed generation time 742.48 ms in this run; the 60-seed sweep completed in 5,881.89 ms.

## Adaptive generation and performance

### Expert candidate-pool smoke

Four paired deterministic seeds on 15×15 with the same synthetic expert profile:

| Measure | 3 candidates | 5 candidates |
|---|---:|---:|
| Successful selected puzzles | 4/4 | 4/4 |
| Selected puzzles with advanced technique trace | 1/4 (25%) | 3/4 (75%) |
| Mean engine score | 48.383 | 84.710 |
| Mean generation time | 366.95 ms | 603.96 ms |
| Median generation time | 370.68 ms | 601.52 ms |
| P90 / max generation time | 632.78 ms | 819.48 ms |
| Mean attempts to first valid puzzle | 2.75 | 4.75 |

All six unique selected fingerprints were independently confirmed in completed oracle searches. The advanced-technique category includes contradiction, forcing-pair, line-pattern, three-line, four-line, five-line and paired-line trace techniques. This is engine trace coverage, not human difficulty.

### 15×15 stress and memory

Eight measured 15×15 runs, three candidates requested per run: 8/8 successful, 24 candidate validations, zero failures.

| Measure | Result |
|---|---:|
| Mean latency | 388.53 ms |
| Median latency | 252.85 ms |
| P90 / maximum latency | 868.96 ms |
| Maximum pre-GC heap-used increase | 9,641.7 KiB |
| Maximum post-GC retained heap delta | 189.3 KiB |
| Maximum post-GC external-memory delta | 0 KiB |
| Maximum RSS delta | 23,364 KiB |

The stress profile used mastery 0.95, below the five-line gate at 0.97. It therefore does not measure worst-case generation with five-line reasoning active. All memory and timing values are Node process observations, not browser or Android measurements.

## Worker/foreground safety

A preload integration test confirms that an expert profile with global mastery 0.97, two four-line observations and readiness 0.90 receives a 6,000-check introductory five-line budget in the Worker path. The synchronous app fallback explicitly sets `maxFiveLineChecks: 0`; standalone difficulty analysis also defaults to zero. Candidate analysis reuses the Worker solver result rather than invoking a second five-line solve.

## Limits and non-claims

- The `npm run bench:all` aggregate ran through the expert-pool smoke and then exceeded the 300-second command limit after entering the stress stage. The stress benchmark passed when run independently (8/8); each other component benchmark also completed independently. The aggregate is therefore not claimed as a complete pass.
- The unique fixture demonstrates two extra forced cells, not that five-line reasoning is broadly required or frequently activated.
- The randomized benchmark is finite soundness evidence, not a formal proof for all clue sets or search paths.
- Engine-relative difficulty is not human-calibrated. Synthetic expert profiles and trace scores do not substitute for real players.
- Physical Android, browser Worker, device memory, offline upgrade and cross-browser QA remain outstanding.
