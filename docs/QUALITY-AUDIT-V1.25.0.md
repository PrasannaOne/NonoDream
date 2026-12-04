# NonoDream v1.25.0 · Deep quality audit

**Audit date:** 4 December 2026  
**Scope:** source health, board interaction path, themes, save migration, puzzle-engine checks, offline packaging and release integrity.

## Findings and changes

### Board input path

The previous board bound pointer, click and keyboard handlers individually to each cell. A 15×15 board therefore carried 675 cell-level registrations before accounting for the board's own animation handling. The current board delegates pointerdown, click, keydown and animationend from its stable root: four registrations total. Cells and clue nodes are cached during board construction and reused for state updates, focus movement and completion highlighting. Pointer strokes still use the existing window-level move/up lifecycle so dragging can continue outside the grid.

### Theme system

All six palettes (Lavender, Ocean, Rose, Forest, Midnight and AMOLED) are checked by automated contrast tests. Grid boundaries and stronger band separators meet at least 3:1 against the cell surface; primary and muted text meet at least 4.5:1 against the page surface; hero titles meet the 3:1 large-text threshold. Cross marks are checked against the cell surface. Theme swatches, CSS backgrounds and browser theme-colour metadata are checked for consistency. Ocean's JavaScript theme surface was aligned with its CSS value.

The interface now uses the platform system font stack. The old Inter/Raleway declarations were not backed by bundled font files and would have implied a font dependency that the app did not actually ship.

### Runtime and legacy cleanup

Removed from active runtime:

- the old multi-mode repository and profile-wrapper state;
- unused level-page/batch helpers and obsolete settings selectors;
- unreferenced `serializePlayerModel`, `isLogicallySolvable`, `generateEasyPuzzle` and `isSolved` exports;
- repeated per-cell event registration.

Some old code is intentionally retained because it is still part of player-data compatibility. The v7 progress reader understands older save keys and extracts the selected old profile. The deterministic legacy puzzle generator remains available only for unfinished saved puzzles whose original seed/size rules need to be reproduced. Legacy records remain as rollback-safe migration sources; removing them before a deliberate reset risks losing a recovery path. Historical benchmark fixtures and run logs remain as research evidence, not active runtime code.

### Save migration protection

Migration tests cover old workspace wrappers, the selected profile, current puzzle seed and legacy marker, current board state, action counters, points, elapsed active time, completed-level history, journey seed and recent puzzle signatures. A sparse completed-level record now contributes to the highest-unlocked calculation, avoiding accidental re-locking of a previously completed later level.

## Verification evidence

| Check | Result | Scope |
|---|---:|---|
| Automated regression suite | **220/220 passed** | Runtime, UI structure, migration, engine and release-integrity tests |
| JavaScript syntax | **Passed** | `web-port`, `tests`, `benchmarks`, `simulations` and service worker |
| Independent oracle differential benchmark | **126 cases, 0 failures** | Deterministic puzzles from 5×5 through 15×15; exact uniqueness and production-solver agreement |
| Known-solution soundness benchmark | **300 cases, 0 contradictions, 0 wrong commitments** | Random valid partial boards from 5×5 through 15×15; solver may safely stall |
| Expert candidate-pool smoke | **4/4 valid at each pool size** | Four paired deterministic 15×15 engine-profile seeds; six unique fingerprints independently confirmed |
| Theme contrast / consistency | **Passed** | Six palettes, grid/cell, text/background, swatch and browser theme-colour metadata |

The soundness run solved 239 of 300 cases and safely stalled on 61. This is expected for a bounded logical solver: soundness is the invariant; completeness is not claimed. The oracle benchmark is a bounded deterministic sample, not a proof over every possible puzzle. Candidate-pool technique counts are engine-relative and are not claims about perceived human difficulty.

A separate Node Worker runtime profile was rerun against this source snapshot. Worker generation completed for 8×8, 10×10, 12×12, 15×15 (three candidates) and 15×15 (five candidates) in 135–1,762 ms. The maximum observed main-thread timer drift in that run was 8.81 ms; terminating an active worker took 11.21 ms and produced no late result. This validates the worker boundary in the Node benchmark harness only; browser Worker scheduling and device-class performance still need real-device measurement.

## Verification boundary

The headless browser launch/navigation stalled in this environment, and physical-device checks were not available. The automated responsive tests and source checks do not substitute for rendered QA on real Android, iOS, tablet, laptop and desktop browsers. Therefore this audit does **not** claim that every device is visually perfect or that real-world frame timing has been measured. The release is ready for that final hands-on pass, with the code-level findings and automated checks recorded above.

## Reproduction

Run from the repository root with Node.js 20 or later:

```sh
npm test
npm run check
npm run bench:oracle
npm run bench:soundness
npm run bench:expert-pool:smoke
npm run bench:worker-profile
```
