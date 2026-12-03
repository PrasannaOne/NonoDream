# NonoDream v1.24.0 · Mobile Board Clarity & Touch Controls

**Date:** 1 December 2026  
**Base:** v1.23.0  
**Progress key:** v6, unchanged  
**Player-model schema:** 12, unchanged  
**Service-worker shell:** v31

## Changes

- Corrected 5-cell grid grouping. Major separators are now placed only at internal boundaries divisible by five. A 7×7 board stays visually continuous, while 10×10 and 15×15 retain the intended 5-cell bands.
- Increased separation and contrast for clue runs so adjacent values are easier to distinguish on narrow phone screens.
- Reduced the ordinary grid stroke and retained a slightly stronger 5-cell band boundary.
- Refined the portrait action dock: consistent button heights, compact icons, readable labels and matched disabled states.
- Kept the compact landscape control rail and safe-area handling.
- Changed the restart glyph from an undo-like arrow to a circular refresh mark.

## Compatibility

No puzzle solver, puzzle generator, candidate ranking, adaptive progression, points, hints, undo/redo, progress persistence, learning profile or save format was changed. Existing local progress remains compatible. The service-worker shell advances from v30 to v31 so installed copies refresh the changed interface files.

## Verification

- Fresh archive extraction: ZIP integrity passed and all 463 entries in `ARCHIVE-MANIFEST.sha256` verified.
- Automated regression suite: 204/204 passed from the extracted archive.
- JavaScript and `.mjs` syntax checks: passed.
- A headless Chromium attempt could not complete local navigation in this runner, so no rendered-browser screenshot check is claimed.
- Physical Android/browser QA remains outstanding. The layout changes have responsive geometry tests, but those tests do not replace visual checks on real devices.
