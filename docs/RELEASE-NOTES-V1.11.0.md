# NonoDream v1.11.0 · Randomized Proof-Soundness Assurance

**Date:** 2026-11-22

## What changed

This release adds a deterministic randomized property harness to complement the independent exact uniqueness oracle and the existing hand-authored reasoning fixtures.

- 300 generated binary solution grids across 5×5, 7×7, 10×10, 12×12 and 15×15 (60 each).
- Exact row/column clues are derived from each known completion. A subset of correct cell values is revealed as an initial partial board.
- The production solver runs with bounded single-cell contradiction, forcing-pair, line-pattern and paired-line reasoning.
- The harness rejects a false contradiction, any change to a revealed cell, or any committed cell that disagrees with the known completion.
- The regular test suite adds 125 deterministic randomized cases.

## Measured result

- Property benchmark: **300/300 passed**.
- False contradictions: **0**.
- Incorrect commitments: **0**.
- Fully solved cases: **239**.
- Safely stalled cases: **61**.
- Maximum single-case solver time in this run: **60.43 ms** on Node v22.16.0, Linux x64.

The random partial-board benchmark did not naturally activate the forcing-pair trace. That technique remains covered by the existing dedicated hand-reviewed 5×5 fixture.

## Scope and limitations

This is sampled property-based evidence against known valid completions. It does not prove solver soundness for every possible clue set, prove uniqueness, prove completeness, establish expected human reasoning order, or calibrate human difficulty. The 126-case independent exact oracle and 72 adversarial low-budget checks from v1.10.0 remain in the project.

## Compatibility

No production solver code, game UI, player model, progress save, or runtime app-shell asset changed. Progress key remains v6, player-model schema remains 9, and service-worker shell remains v19. No migration is required.
