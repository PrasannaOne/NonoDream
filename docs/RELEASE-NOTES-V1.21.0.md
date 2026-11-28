# NonoDream v1.21.0 · Reasoning-Trace Accuracy

## What changed

- Corrected nested line-pattern proof depth. A trace now reports the deepest proof layer actually used by a rejected candidate, not the configured maximum depth. The explanation only mentions nested reasoning when a rejected branch genuinely used it.
- Each rejected line pattern records its own `proofDepth` and `nestedProofPatternsRejected`; each trace event records the number of nested proof branches it actually used. Captured proof trails retain child rejected-pattern counts and nested probe summaries.
- Difficulty analysis now counts genuinely nested rejected-pattern proof branches. Its analyser version advances to `human-logic-trace-v14-actual-proof-depth-and-event-work`. The 440-sample engine-relative percentile reference was regenerated with the corrected analyser; all 40 seeds at each of 11 grid sizes succeeded.
- Changed three-, four-, five-line, paired-line and grouped-band trace work counters from cumulative solver totals to per-event deltas. Four-/five-line row/column checks and removal counts are also event-local.
- Added a deterministic 160-case known-solution trace-attribution audit. It checks committed-cell correctness, unique cell attribution, trace-vs-solver deduction totals, technique removal totals, shared-domain pruning reconciliation and per-event work overcounting.
- No new solving technique, player-facing feature, save migration, progress-key change or player-model schema change.
- Service-worker shell advances from v27 to v28 so updated engine/analyser modules replace cached versions.

## Verification

- Automated regression suite: 194/194 passed; JavaScript and `.mjs` syntax checks passed. The regenerated calibration benchmark passed 440/440 samples with monotonic per-size percentile maps.
- The 160-case audit recorded 7,461 trace steps and 19,572 committed deductions.
- Zero false contradictions, incorrect commitments, forced-cell trace mismatches, duplicate cell attributions, pattern-removal attribution mismatches or per-event work overcounts.
- Technique trace events: three-line 48, four-line 8, five-line 2, paired-line 17 and grouped-band 8. The corpus included repeated events for three-line, paired-line and grouped-band reasoning.
- The simple line-pattern fixture configured with depth 2 but requiring no nested probes is now reported at actual depth 1. The nested 7×7 regression continues to report depth 2 when nested proof work is genuinely used.
- Full regression and syntax results are recorded in `benchmarks/RELEASE-BENCHMARKS-V1.21.0.md`.

## Scope limits

This is an instrumentation and difficulty-accounting correction, not a change to the solver's logical deductions. The 160 deterministic cases are finite sampled assurance, not formal proof over every puzzle. Trace complexity and engine scores remain proxies, not calibrated human difficulty. Browser Worker and physical Android profiling remain outstanding.
