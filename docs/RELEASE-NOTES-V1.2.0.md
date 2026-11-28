# NonoDream v1.2.0 release notes · Adaptive Challenge Control

## Release intent

This release makes optional human challenge feedback affect the next puzzle in a predictable, visible and bounded way. It also hardens local feedback data, expands regression coverage and records a reproducible full-grid diagnostic snapshot. The game remains a conventional abstract Nonogram.

## Player-visible behaviour

- After completion, players may select **Too easy**, **About right** or **Too hard**. This is optional and never blocks the Next action.
- One rating adjusts the target percentile used to choose among already validated candidates.
- If at least two of the latest three ratings agree on Too easy or Too hard, a one-shot pending adjustment moves the next newly generated grid exactly one step up or down respectively. The pending adjustment is consumed only after that new puzzle has been saved and rendered successfully, so an old rating cluster cannot repeatedly push every later grid.
- Mixed feedback does not force a grid-size change. At 5×5, further easier nudges stop; at 15×15, further harder nudges stop.
- The existing one-step-per-completion cap remains in force.
- Ratings do not alter global Bayesian mastery or technique-readiness posteriors. Subjective difficulty feedback remains separate from evidence derived from completion behaviour and solver traces.

## Controller correctness fix

The previous v1.1 feedback nudge adjusted a long-term target. When that target was far above the current grid size, a “Too hard” rating could still result in the next puzzle becoming larger. The v1.2 controller corrects that: repeated consistent feedback now steers the immediate next grid directly by one step from the current size. This is covered by explicit direction, mixed-rating and boundary tests.

## Data and compatibility

- At most twelve ratings are retained locally, keyed by completed level and 16-character hexadecimal puzzle fingerprint.
- Re-rating a replay replaces its prior record.
- Invalid ratings, missing/invalid levels and malformed fingerprints are discarded during model normalisation.
- Player-model schema moves v4→v5. Existing Bayesian evidence and recent ratings are preserved; the pending one-shot adjustment defaults to zero for schema-4 saves.
- Progress storage key remains `prasannaone.nonodream.progress.v6`.
- Service-worker shell moves from v11 to v12.
- Feedback remains part of the deterministic background-preload identity. A new rating invalidates a stale preload and schedules a replacement.

## Engine behaviour retained

- Seeded generation for 5×5 through 15×15.
- Exact-one-solution validation and enabled deterministic human-logic validation for each candidate.
- Bounded contradiction proofs, including the experienced-profile depth-two nested line-pattern proof.
- Candidate ordering: logical reasoning target first, solution-pattern novelty second, clue-rhythm novelty third. Novelty remains a tie-breaker, never a difficulty multiplier or validity gate.
- Local Bayesian mastery, technique readiness, separate learning-only reset and full-game reset.
- App-like board touch behaviour remains intentional: browser pan/pinch does not hijack cell painting.

## Verification

- `npm run check` passed.
- `npm test`: **83/83 automated tests passed** in the final clean-extraction run.
- 99/99 adaptive generation batches completed across 11 grid sizes and 3 synthetic profiles; 297/297 candidate validations passed.
- 132 sequential diversity puzzles generated across 5×5–15×15 with zero exact-repeat or near-repeat violations in the tested run.
- 99/99 clue-diversity selections passed across all sizes and profiles.
- 5/5 human-reasoning regression fixtures passed.
- Depth-two nested proof solved the targeted 7×7 fixture that stalled at depth one; this is one controlled fixture, not proof of general human difficulty.
- `npm run bench:all` is available to rerun all local diagnostics.

Detailed environment, per-grid timings, synthetic profiles and limitations are in [`../benchmarks/RELEASE-BENCHMARKS-V1.2.0.md`](../benchmarks/RELEASE-BENCHMARKS-V1.2.0.md).

## Known limitations

- Difficulty scoring and feedback weights are provisional, not calibrated on a representative set of human players.
- The technique-readiness estimate is inferred from the engine's own validated reasoning trace and outcome proxies, not direct observation of a player's internal reasoning.
- Benchmarks run on Node.js/Linux development hardware. They are not Android/iOS or low-end device performance claims.
- Synthetic player profiles are deterministic diagnostics, not substitutes for human testing.
- Physical-device and broad browser QA are intentionally deferred while engine quality remains the priority.
- No “world first” claim is made without a more exhaustive literature, patent and product review.

## Included in the complete archive

The versioned ZIP contains the full PWA, all engine and UI source, icons, tests, benchmarks, synthetic simulations, historical benchmark snapshots, current v1.2.0 benchmark reports, the captured full benchmark run, README, architecture, decisions, master checklist, file map, changelog, version marker and next-chat handoff.
