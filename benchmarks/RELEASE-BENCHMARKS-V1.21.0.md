# NonoDream v1.21.0 · release verification

Runtime: Node.js v22.16.0, Linux x64. These are reproducible development checks and synthetic benchmarks, not physical-device performance claims.

## Release gates

| Check | Result |
|---|---:|
| Automated tests | **194/194 passed** |
| Regenerated engine-relative calibration | **440/440 passed**, monotonic per-size maps |
| JavaScript / `.mjs` syntax check | Passed |
| Reasoning-trace attribution audit | **160/160 cases, 0 failures** |
| Human-reasoning fixtures | 7/7 passed |
| Nested proof regression | Depth 1 stalls; depth 2 solves with 10 nested probes |
| Independent exact uniqueness corpus | 126/126 cases passed |
| Randomized proof-soundness corpus | 300/300, 0 false contradictions, 0 wrong commitments |
| Four-line known-solution sample | 220/220, 0 false contradictions, 0 wrong deductions |
| Five-line known-solution sample | 220/220, 0 false contradictions, 0 wrong deductions |
| Paired-line targeted benchmark | Solved fixture, 79 checks, 16 patterns removed |
| Grouped-band matched sample | 220/220, 0 false contradictions, 0 wrong commitments |
| Shared hybrid-domain sample | 220/220, 159 solved, 61 safely stalled, 0 contradictions, 0 wrong commitments |

## Trace-attribution audit

The deterministic 160-case audit across 8×8–15×15 recorded 7,461 trace steps and 19,572 committed deductions. It found zero false contradictions, incorrect commitments, forced-cell trace mismatches, duplicate cell attributions, per-technique pattern-removal attribution mismatches, shared-domain pruning reconciliation mismatches or per-event work overcounts.

Technique trace events: three-line 48 (four cases with repeated events), four-line 8, five-line 2, paired-line 17 (two cases with repeated events), grouped-band 8 (two cases with repeated events).

## Reasoning and engine assurance

- The regenerated calibration contains 40 deterministic unique logic-solvable puzzles at each size 5×5–15×15, 440/440 total and zero failures. It remains engine-relative, not human-calibrated.
- The seven hand-authored human-reasoning fixtures passed, including the nested 7×7 case.
- The nested proof benchmark repeated the target fixture 40 times per depth. Depth 1 safely stalled; depth 2 solved with a mean of 10 nested probes. The benchmark is one targeted fixture, not a general difficulty study.
- The independent row-mask oracle completed 126 exact differential cases across 5×5–15×15 with zero failures; 805,865 DFS nodes total, 694.73 ms maximum single-case oracle time.
- The randomized proof-soundness benchmark completed 300 known-valid partial boards with zero false contradictions and zero wrong commitments; 239 solved and 61 safely stalled.
- The four-line benchmark's 220-case random sample recorded zero false contradictions and wrong deductions. Its targeted 11×11 and 15×15 exact-oracle fixtures remain valid.
- The five-line benchmark's 220-case sample recorded zero false contradictions and wrong deductions. Both isolated 8×8 row/column fixtures remain valid.
- The grouped-band matched 220-case sample recorded zero false contradictions and wrong commitments. Grouped pruning remained rare (2/220 cases), so no broad solving improvement is claimed.
- The shared hybrid-domain 220-case sample recorded 159 solved and 61 safely stalled, with zero false contradictions and wrong commitments.

## Scope and remaining QA

This release corrects instrumentation and difficulty accounting; it does not change which deductions the solver makes. Deterministic and randomized finite samples are not formal proof for all possible puzzles. Trace complexity and engine-relative scores are not human-difficulty calibration. Browser Worker isolation, physical Android/low-end device behavior, thermal performance and consent-based human playtests remain outstanding.
