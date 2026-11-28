# NonoDream v1.13.0 · Three-Line Reasoning & Solver Hardening

**Release date:** 2026-11-23

## Product changes

No player-facing screens, modes, onboarding questions or manual difficulty controls were added. The board, clue interaction, local-only learning and offline-first product contract remain unchanged.

## Solver improvement

The production solver now includes `three-line-consistency`. It evaluates complete combinations of three row candidates or three column candidates and checks whether each perpendicular clue has at least one candidate supporting the three crossing cell states together. This can remove patterns and force cells that are not resolved by individual line overlap or pairwise consistency.

The algorithm is bounded and conservative:

- Primary line domains larger than eight candidates are skipped.
- The complete Cartesian product must fit within the remaining 0–50,000 check budget before a triple begins.
- A triple is never pruned from a partial scan.
- Cell values are committed only when every remaining candidate in a line domain agrees.
- The synchronous foreground fallback sets the new budget to zero; evidence-gated use is limited to background Worker generation.

A hand-reviewed unique 5×5 fixture stalls under ordinary line logic and is solved by the new technique, which forces 13 cells.

## Adaptation and compatibility

The local Bayesian player model adds a technique-specific readiness posterior for three-line consistency. Player-model schema advances from 9 to 10. Existing global posterior, prior technique posteriors, recent outcomes and challenge ratings are retained; the new technique starts with a neutral prior and zero observations. Progress storage key v6 is unchanged. Service-worker shell advances to v21.

The first exposure requires global mastery of at least 0.86 and receives a 1,500-check budget. Subsequent budgets are bounded by both global mastery and the new technique's readiness estimate. This readiness remains an indirect proxy based on solver trace exposure, not direct observation of a player's private reasoning.

## Verification

`npm test`: 144/144 passed. `npm run check`: passed. `npm run bench:three-line`: 220/220 known-solution partial boards passed across 5×5–15×15 with five budgets; zero false contradictions and zero wrong commitments. The new technique activated in three random cases, while the targeted hand-reviewed fixture forced 13 cells and solved.

The benchmark took approximately 82 ms on the development Node host. This is a local diagnostic, not an Android/browser benchmark.

## Limitations

The 220-case randomized sample does not prove solver soundness for every possible clue set or solver path; it is not a formal proof. The fixture demonstrates a real additional deduction on one unique puzzle, not broad human difficulty. Engine-relative scores and technique traces remain uncalibrated against human solving sessions. Physical Android/browser performance and memory testing remain outstanding.

## Fresh archive verification

The packaged ZIP was extracted into a new directory. All 205 internal file hashes verified, 144/144 tests passed, syntax checks passed, the 220-case three-line benchmark passed and the standalone 15×15 stress benchmark passed 8/8. The complete benchmark suite passed in the development directory and an earlier clean extraction of the same runtime source; the final re-export aggregate command timed out at the stress stage, which is documented rather than marked as an aggregate pass. See `benchmarks/FRESH-ARCHIVE-RETEST-V1.13.0.md` for the execution-timeout history and exact host limitations.
