# NonoDream v1.20.0 release benchmarks

## Hybrid adversarial stress

- 100 deterministic known-solution cases: five grid sizes (11×11–15×15), five structural families and four reveal rates.
- 66 solved; 34 safely stalled.
- Zero false contradictions, zero incorrect commitments and zero paired/three/four/five/grouped proof-budget overruns.
- Maximum hybrid re-propagation rounds: 1; maximum line candidate count: 495.
- Grouped-band checks: 109,719 total; maximum single case: 42,396/50,000.
- Shared-domain pattern prunings: 1,364.
- Node/Linux latency: mean 3.470 ms, median 0.135 ms, P90 7.226 ms, maximum 34.227 ms. First-run/JIT effects create a skewed distribution; these are not Android/browser performance guarantees.

## Existing shared hybrid-domain benchmark

- 220 known-solution partial boards across 5×5–15×15.
- 159 solved; 61 safely stalled; zero false contradictions and zero incorrect commitments.
- 617 shared-domain pattern prunings; 769 board-filter removals; nine re-propagation rounds.
- Current rerun: 452.07 ms total solver time, 42.86 ms maximum case. Timing is runtime-dependent and not directly comparable with the historical v1.18 snapshot.

## Verification scope

These tests check consistency against known completions and proof-work caps. They do not prove uniqueness, global CSP consistency, universal solver soundness or human-calibrated difficulty. The synthetic benchmarks execute the shared core under Node/Linux; browser Worker and physical Android profiling remain outstanding.

## Fresh-extraction release gate

The frozen archive was extracted to a clean directory. Its internal SHA-256 manifest verified, `npm test` passed 190/190, `npm run check` passed, and the 100-case adversarial benchmark passed again with zero false contradictions, wrong commitments or budget overruns. Fresh-extraction Node/Linux timing was mean 3.957 ms, median 0.153 ms, P90 9.271 ms, maximum 39.577 ms.
