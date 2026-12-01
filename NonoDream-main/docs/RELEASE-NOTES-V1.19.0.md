# NonoDream v1.19.0 · Grouped-Band Consistency

## What changed

NonoDream's solver can now compare complete bands of rows or columns in pairs. For an 11×11 board, the bands are 5+3+3; at 15×15 they are 5+5+5. The bands are not independent mini-puzzles: each pair is checked together against every perpendicular clue, with row and column deductions flowing through the solver's shared candidate domains.

The new stage is deliberately bounded. A pair is processed only when its complete worst-case candidate-product and crossing checks fit the remaining 0–50,000 budget. If the full pair cannot fit, the solver skips it without pruning. A skipped proof is never treated as a contradiction.

## Targeted results

- 11×11, 5+3+3: 19 candidate patterns removed and three more cells forced than the previous reasoning stages on the same partial board.
- 15×15, 5+5+5: five candidate patterns removed and twelve more cells forced than the previous reasoning stages on the same partial board.
- Every commitment in these fixtures was checked against the known completion.

## Randomised sample

In a matched 220-case known-solution sample across 5×5–15×15, grouped pruning activated in 2/220 cases. Five patterns were removed in 29,536 crossing checks. There were zero false contradictions and zero incorrect commitments. This is a niche technique in the current sample, not a general solving-rate upgrade. See `benchmarks/RELEASE-BENCHMARKS-V1.19.0.md` for the full per-size results.

## Player adaptation and compatibility

Grouped-band consistency is level 8 and is enabled only for highly experienced profiles in background Worker generation. It requires mastery of at least 0.995 plus repeated five-line readiness before the first 5,000-check exposure. Later work depends on grouped-band's own observations. Foreground generation and standalone analysis keep the budget at zero.

Player-model schema 12, progress key v6 and existing player evidence are preserved. Older schema-12 saves automatically receive a neutral grouped-band technique prior. Service-worker shell v27 caches the new scheduler module.

## Validation

- Automated suite: 188/188 passed.
- JavaScript and `.mjs` syntax checks: passed.
- The grouped-band sample and established hybrid, exact-oracle, proof-soundness, three-line, four-line and five-line component benchmarks are documented in the release benchmark report.

## Still unverified

The finite fixture and randomized corpora are not formal proofs over all Nonogram states or exact uniqueness claims for these two partial-board fixtures. Human difficulty calibration, browser Worker profiling, Android performance and low-end-device behaviour remain open.
