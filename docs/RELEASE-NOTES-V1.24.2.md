# NonoDream v1.24.2 · Minimal Action Dock

**Release date:** 3 December 2026  
**Product version:** 1.24.2  
**Service-worker shell:** v33

## Interface and interaction changes

- Removed Undo and Redo from the gameplay toolbar. Fill and Cross are the only tile tools.
- Removed Undo/Redo event handlers, Ctrl/Cmd+Z and Ctrl/Cmd+Y shortcuts, and board-level undo/redo stacks.
- Removed the 50-move board history buffer. Cell changes and drag painting no longer record reversible move snapshots.
- Reduced the portrait action dock to two balanced circular controls and the compact-landscape dock to two vertically stacked controls.
- Kept Fill/Cross selection, tap and drag painting, restart, hints, Share, Settings and all board behaviour intact.

## Save and learning compatibility

- Existing progress remains readable. Legacy `undoActions` values in saved per-puzzle counters are discarded during normalisation.
- Legacy player-model outcomes are accepted, but obsolete undo counters are ignored and no longer influence learning evidence.
- Progress storage key v6 and player-model schema 12 are unchanged. Puzzle generation, solver logic, adaptive progression, points and completion rules are unchanged.
- Advanced the offline app-shell cache from v32 to v33 so installed copies refresh the changed HTML, CSS and modules.

## Verification

- Regression coverage confirms the board no longer exposes undo/redo methods or history stacks.
- UI tests confirm only Fill and Cross are present and compact landscape uses two stacked targets.
- Existing save migration tests confirm legacy data remains readable while obsolete undo counters are discarded.
- Full automated tests and JavaScript syntax checks are recorded with the packaged release.

Physical Android browser verification remains outstanding.
