# NonoDream v1.3.0 · Paired-Line Intelligence

**Release date:** 2026-11-22  
**Package:** `NonoDream-v1.3.0-Development.zip`

## The major engine upgrade

NonoDream now implements **paired-line consistency**, a deterministic Nonogram deduction that reasons about two complete row or column arrangements together.

For two candidate rows, the solver checks every crossing column. A pair of row patterns remains compatible only if that column has at least one legal clue pattern supporting both crossing cell values at once. If a row pattern has no compatible partner after the full partner domain has been checked, it is impossible and can be removed. The same method is applied to pairs of columns against row domains.

This is stronger than considering each crossing cell independently because it checks whether two line arrangements can coexist across every crossing clue. It is still sound constraint reasoning: the pattern of any real solution must have a compatible partner. No untested pattern is treated as impossible.

## Bounded-work safety

- `maxPairedLineChecks` is a strict integer budget from 0 to 50,000.
- Line domains larger than 64 patterns are skipped in this pass to bound pair comparisons.
- The adaptive first-exposure budget is 160 checks and is available only after high general mastery.
- Subsequent budgets depend on observed `paired-line-consistency` readiness and global mastery, up to 5,000 checks in adaptive generation.
- When the budget interrupts a domain scan, the current and all untested patterns are retained. Only fully examined, unsupported patterns can be removed.
- The 360-board deterministic soundness sweep checks that the method never reports a contradiction for a valid seeded solution and never returns a different completed board.

## Player learning and difficulty analysis

The new technique is added to the shared solver catalogue and Bayesian technique registry. Its exposure is recorded only when it appears in the validated solver trace for a completed first-time puzzle. Old player-model evidence is preserved during schema-5→6 normalisation; the new technique begins with an unobserved prior.

The difficulty analyser now counts paired-line consistency and records pair checks and eliminated patterns. Scores remain provisional and must not be described as human-calibrated.

## Reference corpus

Added `benchmarks/corpus/reference-corpus-v1.3.0.json`:

- 55 fixed-seed puzzles.
- Five puzzles at each size from 5×5 through 15×15.
- Baseline, developing and experienced reasoning budgets.
- Stored solutions, clues, generation-attempt indices, validation budgets and trace summary metadata.
- Automated verification checks clue consistency, exactly one solution and solver reconstruction.

This is an engine regression corpus generated and independently revalidated by code. It is not a claim that 55 puzzles have been reviewed by human playtesters or calibrated for subjective difficulty. The focused paired-line teaching fixture is separately hand-authored and independently checked for uniqueness and solution correctness.

## Tests and commands

```bash
npm run check
npm test
npm run bench:paired
npm run bench:corpus
npm run bench:all
```

The new tests include strict budget-boundary behaviour, deterministic repeatability, a 360-case soundness sweep, the targeted paired-line fixture, Bayesian exposure, candidate budget gating and all 55 reference puzzles.

## Existing adaptive behaviour retained

At least two of the latest three matching challenge ratings still create a one-shot one-grid-step adjustment. The adjustment is applied to the next newly saved and rendered puzzle, stays within the 5×5–15×15 range, and never changes Bayesian mastery.

## Compatibility and delivery

- package version: 1.3.0
- player-model schema: 6; schema-5 evidence is preserved and the new technique posterior starts with zero observations
- progress key: `prasannaone.nonodream.progress.v6` (unchanged)
- service-worker cache: `prasannaone-nonodream-shell-v13`
- no server, account, neural network, telemetry upload or dependency added
- no UI redesign; board gestures remain app-like and pinch zoom remains disabled over the puzzle board

All files, including source, tests, fixtures, reference corpus, benchmark scripts, README and detailed documentation, are in the single version-stamped development ZIP.
