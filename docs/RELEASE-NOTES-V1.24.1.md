# NonoDream v1.24.1 · Visual Harmony & Action Dock

**Release date:** 2 December 2026  
**Product version:** 1.24.1  
**Service-worker shell:** v32

## Interface changes

- Re-aligns the main NonoDream screen with the original `PrasannaOne/Nonogram` visual language: quiet typography, subtle surfaces, restrained shadows and circular icon-led controls.
- Keeps all four actions visible: **Undo**, **Redo**, **Fill** and **Cross**. Redo is not removed; it stays disabled while there is no undone action to restore and activates after Undo.
- Retains accessible names and hidden text labels, so the icon-only visual treatment does not remove labels from assistive technology.
- Moves **Share** to the header beside the heart link and Settings.
- Refines Settings and About presentation, including a three-column theme picker and a direct NonoDream repository link.
- Supports four action targets in portrait and four vertically stacked targets in compact landscape.

## Preserved behaviour

- Undo/redo history, Fill/Cross selection, pointer painting, keyboard shortcuts and save behaviour remain unchanged.
- The v1.24.0 clue spacing, contrast, lighter grid and corrected real 5-cell divider positions are retained.
- Puzzle generation, uniqueness/logical-solvability checks, adaptive difficulty, progression, points, progress key v6, player-model schema 12 and save format are unchanged.
- The service-worker shell advances from v31 to v32 to refresh the updated HTML and CSS on installed copies.

## Verification

- `npm test` including UI, undo/redo and engine regressions.
- `npm run check` for JavaScript syntax.
- Release archive SHA-256 manifest and ZIP integrity check.
- Headless Chromium launch/screenshot was attempted but timed out even on a simple data URL in this runner; no rendered-browser QA result is claimed.

Physical Android device verification remains outstanding; the CSS includes responsive portrait and compact-landscape layouts, but those still need visual confirmation on a real browser/device.
