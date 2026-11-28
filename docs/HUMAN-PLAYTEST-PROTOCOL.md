# NonoDream human playtest protocol · proposed, not yet executed

**Status:** Design proposal only. No participants have been recruited and no human data has been collected in v1.10.0.

## Purpose

Calibrate the game's cold-start recognition and perceived logical difficulty against real solving behaviour, without asking players to choose a difficulty mode and without adding telemetry upload to the product.

The game continues to start a new journey directly on a neutral 7×7 puzzle. Study recruitment and consent happen separately from normal gameplay. No study questionnaire, experience selector, account, analytics SDK, remote endpoint or new game setting is part of this proposal.

## Study questions

1. Does the initial neutral puzzle provide enough evidence to distinguish a player who needs a gentler sequence from a player ready for harder logic?
2. Do engine-relative reasoning scores and technique-specific readiness correlate with completion, foreground solve time, mistakes, hints, undo and optional challenge ratings?
3. Can a slow but accurate player be distinguished from a fast but inaccurate player without using speed as a negative skill signal?
4. Do players who prefer a fixed grid dimension receive useful logical variation without being pushed to larger boards?

## Suggested pilot

Run an explicitly voluntary, small pilot with approximately 12–20 participants in each broad experience stratum (new/nonogram beginner, occasional solver and experienced solver). These are exploratory pilot targets, not a statistical power calculation or a claim of representativeness. Record nonogram experience only if participants choose to provide it in the separate research consent process; never write it into the game profile or use it as an input to the adaptive controller.

Participants use the normal game flow. Researchers should observe the initial 7×7 puzzle and several subsequent puzzles, then stop or continue only with participant agreement. Avoid coaching during timed observations. Provide breaks and allow participants to stop at any time.

## Data minimisation

The smallest useful session record is:

- Random study-local participant code, generated outside NonoDream and not derived from a name, email, device ID or account.
- Puzzle fingerprint, grid size and engine-relative reasoning/technique summary.
- Foreground active solving time, completion result, correct/incorrect fill and cross counts, hints, undo, restart and completed-line counts.
- Optional post-puzzle `Too easy` / `About right` / `Too hard` rating.
- Whether the puzzle was abandoned or interrupted; do not treat an abandoned puzzle as a failed solve.

Do not collect names, contact details, precise location, advertising IDs, browsing history, unrelated device information, photos, audio or free-form personal information. Do not include raw board tap coordinates when aggregate action counts suffice. Keep the participant-code mapping, if any, separate from puzzle records.

## Consent, storage and deletion

- Obtain plain-language, affirmative consent before any research observation or data sharing. Explain purpose, fields, retention period, who can access the data and how withdrawal/deletion works.
- Keep gameplay telemetry on the participant's device by default. If a participant chooses to contribute, have them inspect and export a minimised anonymised session record manually; do not introduce automatic uploads.
- Store contributed records in an access-controlled research folder with a documented deletion date. Delete withdrawn participant records and any link table, where technically feasible.
- Do not reuse records for a different purpose or publish raw individual sessions. Review any future external sharing separately.
- Do not collect from minors in this pilot unless a separate appropriate ethics/guardian process has been designed and approved.

## Analysis plan

Compare cold-start outcomes with later outcomes using completion rate, foreground seconds per cell, fill/cross accuracy, hints, undo, restarts, interruptions and optional challenge ratings. Report distributions and uncertainty, not only averages. Separate slow/accurate from fast/inaccurate cases. Analyse each grid size separately and keep reasoning difficulty separate from dimensions.

Technique traces are engine-observed puzzle requirements, not direct observations of a person's thoughts. A trace that says a puzzle required line-pattern reasoning does not prove that a player consciously used that technique. Use interviews or think-aloud methods only in a separately consented qualitative sub-study; do not infer cognition from taps alone.

Do not change progression thresholds from a tiny pilot. First preregister the primary comparisons, inspect data quality, report missingness and assess whether a larger study is warranted. Any model change should be supported by held-out players and regression tests so it does not overfit the pilot.

## Release gate

This protocol is not evidence of human calibration. Mark human-calibration work complete only after the study is actually run, consent and privacy handling are reviewed, analysis is reproducible, and the resulting controller changes pass independent validation. Until then, describe all current difficulty metrics as engine-relative and all persona simulations as synthetic.
