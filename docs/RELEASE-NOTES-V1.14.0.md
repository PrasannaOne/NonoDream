# NonoDream v1.14.0 · Four-Line Reasoning & Proof Safety

**Release date:** 2026-11-23  
**Player-model schema:** 11  
**Progress key:** v6 (unchanged)  
**Service-worker shell:** v22

## What changed

### New four-line consistency reasoning

The production solver now has an opt-in `four-line-consistency` pass. It examines complete tuples of four candidate rows or columns. For each perpendicular clue line, it builds a 16-state support mask. A four-line tuple is retained only if every perpendicular clue domain contains at least one legal pattern supporting all four crossing states.

The pass skips any primary line domain above seven patterns. It starts a quadruple only if the complete worst-case crossing-check count fits the remaining `maxFourLineChecks` budget (0–50,000). If the complete tuple product cannot fit, that quadruple is not started. No partially examined quadruple can prune a candidate or create a contradiction.

### Evidence-gated learning

The local Bayesian player model adds a technique-specific readiness posterior for four-line consistency. Player-model schema advances from 10 to 11. Existing global mastery, previous technique posteriors, recent outcomes and difficulty feedback are preserved; the new technique starts with a neutral prior and zero observations.

The first 50,000-check sampling window opens at mastery ≥0.90 and remains available until two completed-puzzle observations exist. After two observations, sustained work requires four-line readiness ≥0.86. If readiness remains low, a 5,000-check re-probe is allowed only at mastery ≥0.96. The technique is available only to background Worker generation. The synchronous foreground fallback explicitly sets `maxFourLineChecks: 0`.

### No player-facing changes

No onboarding, questionnaire, manual difficulty selector, new game mode, setting or account requirement was added. The board, clue interactions, disabled pinch-to-zoom behavior, offline-first design and save progress key remain unchanged.

## Verification evidence

- **Automated tests:** 154/154 passed.
- **Syntax check:** passed.
- **Targeted 11×11 partial-state fixture:** the three-line baseline stalls; four-line consistency removes six patterns and forces two cells. An independent row-mask DFS completed searches and found zero completions when either opposite value was assumed under the same initial marks.
- **Generated 15×15 unique puzzle:** with four-line reasoning disabled, the production logical solver stalls. With the new technique enabled, it removes eight patterns and forces three cells, solving the puzzle. The independent column-first row-mask oracle completed the uniqueness check with exactly one solution after 492,954 nodes.
- **Randomized four-line soundness:** 220 known-solution partial boards across 5×5–15×15, four budgets, zero false contradictions and zero wrong commitments. Four-line pruning activated in 11 cases.
- **15×15 generation sweep:** 60/60 puzzles generated successfully, zero generator failures, one four-line activation. Maximum observed generation time was 1,086.80 ms in the final rerun (an earlier run measured 945.61 ms) on the development Node/Linux host.
- **Independent full-range uniqueness corpus:** 126/126 completed cases across 5×5–15×15; zero failures. This is the existing bounded oracle corpus, not a universal proof.
- **Existing proof-soundness corpus:** 300/300 known-valid partial boards; zero false contradictions and zero wrong commitments.
- **Existing three-line corpus:** 220/220 known-valid partial boards; zero false contradictions and zero wrong commitments.
- **Expert candidate-pool smoke:** 4/4 successful results in each arm; engine-trace advanced-technique presence 1/4 versus 3/4 for three versus five candidates. This is a small synthetic engine comparison, not human-difficulty evidence.
- **15×15 process stress:** 8/8 successful runs, 24 candidate validations, zero failures. Final rerun: mean 1,012.95 ms, median 678.92 ms, P90/maximum 1,939.96 ms. Maximum observed heap-used increase 11,593.9 KiB, retained heap delta after forced GC 278.8 KiB, external-memory delta 0 KiB, and RSS delta 20,220 KiB. An earlier run measured lower latency; the final rerun is reported here. These are Node/Linux observations, not Android or browser measurements. The selected puzzles in this stress sample did not use four-line pruning despite the 50,000-check budget being available.

## Limitations and open work

- Randomized tests are bounded samples, not formal proofs for every clue set or every possible proof path.
- Four-line pruning is sparse in randomly generated full puzzles: it activated in one of 60 deterministic 15×15 generation seeds. The targeted generated fixture proves the capability exists, not that the technique will be common.
- The solver's engine-relative difficulty score is not calibrated to real human perception or solve performance.
- The benchmark aggregate `npm run bench:all` exceeded the execution environment's 300-second limit while entering the four-line benchmark. The constituent benchmark commands were run separately and their results are recorded in the raw logs; the aggregate is not marked passed.
- Physical Android/browser Worker latency, memory, PWA lifecycle and offline update QA remain outstanding.
- A consent-based human playtest has not yet been conducted.

## Compatibility

- Player-model schema: 10 → 11. The new four-line posterior is added with a neutral prior; prior player evidence is retained.
- Progress storage key: v6, unchanged.
- Service-worker shell: v21 → v22.
- No player-facing configuration or onboarding was added.
