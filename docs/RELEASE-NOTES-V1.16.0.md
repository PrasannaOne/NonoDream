# NonoDream v1.16.0 · Five-Line Consistency & Bounded Proof Safety

**Date:** 2026-11-23  
**Progress key:** v6 (unchanged)  
**Player-model schema:** 11 → 12  
**Service-worker shell:** v23 → v24

## What changed

### Five-line consistency

The deterministic solver now includes `five-line-consistency`. It examines complete tuples of five row or column candidate patterns. A tuple remains viable only when every perpendicular clue domain has at least one legal candidate supporting all five crossing states (32 possible five-bit states). Candidate patterns are removed only after the complete tuple product has been evaluated.

The pass skips primary line domains above seven candidates. Before beginning a quintuple, it calculates the full worst-case work as the product of the five domain sizes multiplied by the number of perpendicular lines. The whole group must fit the remaining `maxFiveLineChecks` budget (0–50,000). Incomplete groups are never used to prune candidates. Groups that do not fit are skipped; budget exhaustion is not treated as a contradiction.

### Targeted unique fixture

The archived 8×8 partial-state fixture was found through a bounded deterministic research sweep and independently verified:

- The existing three-/four-line solver stalls with the two target cells still unknown after 49,823 four-line checks.
- The five-column group `[1, 2, 3, 4, 7]` has candidate-domain sizes `[2, 4, 7, 4, 3]`. Its complete product is 672 tuples × 8 crossings = 5,376 checks.
- The production column-primary pass uses 5,647 total five-line checks within the 6,000 introductory budget, removes patterns and forces both target cells.
- The independent row-mask exact oracle completes with exactly one solution after 2,449 DFS nodes, searching columns first.
- Independently assuming the opposite value for either forced cell results in a completed zero-solution exact search.

The fixture demonstrates two additional forced cells. It does not claim the whole puzzle is solved by five-line consistency. The bounded seeded research command examined 42,724 partial boards: 14,297 four-line stalls, 216 candidate five-line deductions, 215 ambiguous clue sets rejected, and one independently unique fixture accepted.

### Adaptive gating and safety

A new technique-specific Bayesian readiness posterior is added in schema 12. Existing global/technique evidence, recent outcomes and challenge ratings are retained; the new posterior starts neutral with zero observations.

The Worker can request the introductory 6,000-check budget only after global mastery ≥0.97 and at least two completed-puzzle four-line exposures with readiness ≥0.88. The first two five-line exposures keep the introductory window open. After two five-line observations, sustained work requires readiness ≥0.90. A 1,500-check low-readiness re-probe is allowed only at mastery ≥0.995. Every budget is capped at 50,000 checks per candidate.

The synchronous app fallback sets `maxFiveLineChecks: 0`. The standalone difficulty analyser also defaults to zero, so a non-Worker call cannot unexpectedly execute the new high-order pass on the main thread. Worker candidate analysis reuses its completed solver result.

## Verification

- Automated regression suite: **168/168 passed** after final integration updates.
- Syntax checks: passed for `.js`, `.mjs` and the service worker.
- Five-line benchmark: **220/220** known-solution partial-board checks across 5×5–15×15; zero false contradictions, zero wrong deductions, 23,663 committed cells and five-line pruning activated in 8 cases. Maximum observed five-line checks in one case: 49,999.
- Independent exact uniqueness corpus: **126/126** completed across 5×5–15×15, no oracle cap exhaustion.
- Existing proof-soundness benchmark: **300/300** passed; zero false contradictions and zero wrong commitments.
- Three-line randomized soundness: **220/220**, zero false contradictions and zero wrong deductions.
- Four-line randomized soundness: **220/220**, zero false contradictions and zero wrong deductions.
- Expert candidate-pool smoke: **4/4** selected puzzles in each arm. Advanced technique traces appeared in 1/4 (three candidates) versus 3/4 (five candidates); this remains synthetic engine-trace evidence, not human difficulty evidence.
- 15×15 stress: **8/8** runs, 24 candidate validations, zero failures. Median 252.85 ms, P90/maximum 868.96 ms, maximum pre-GC heap increase 9,641.7 KiB, retained post-GC heap delta 189.3 KiB and RSS delta 23,364 KiB on Node v22.16.0 Linux/x64. The stress profile's mastery was 0.95, below the new five-line gate; it does not measure five-line-active worst-case performance.

The aggregate `npm run bench:all` ran through the expert-pool smoke and exceeded the 300-second command limit after entering the stress stage. The stress benchmark completed independently at 8/8; other component benchmarks also completed independently. The aggregate is not claimed as a complete pass. Raw outputs are stored under `benchmarks/run-logs/v1.16.0/`.

## Compatibility and scope limits

- Player-model schema: 11 → 12. Old evidence and outcomes are preserved; the five-line prior begins with zero observations.
- Progress key v6 is unchanged.
- Service-worker cache advances v23 → v24; old-cache cleanup remains enabled.
- No player-facing UI, setup, mode or setting was added.
- The 220 randomized cases are bounded sample evidence, not a formal proof across all clue sets or execution paths.
- Five-line pruning activated in 8/220 random partial boards. The targeted fixture is essential evidence; broad natural activation has not been established.
- Engine-relative difficulty remains uncalibrated against human solving experience. No real-player study was conducted.
- Node/Linux stress results do not establish browser or Android performance. Physical Android/browser Worker and memory testing remain outstanding.
