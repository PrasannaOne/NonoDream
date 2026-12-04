# NonoDream v1.24.4 UI release check

**Date:** 2026-12-04

## Automated checks

- `npm test`: 213 tests passed, 0 failed.
- `npm run check`: all project JavaScript and MJS syntax checks passed.
- Responsive layout regressions cover compact Android portrait, modern phone portrait, small tablet, desktop window and phone landscape.
- Release-integrity tests confirm every offline shell asset exists in the package and validate the social preview image dimensions and icon files.

## Changes covered

- Compact, non-scrolling Settings chooser.
- Separate challenge-feedback and learning-profile dialogs.
- Bounded learning summary (maximum three visible skill rows).
- Centred Fill/Cross dock; compact landscape keeps the stacked side dock.
- Reduced ordinary grid stroke and softened 5-cell band separators to 1.25×.
- Desktop keyboard guidance and preserved pointer/touch/drag controls.

## Visual QA limitation

The scripted browser smoke runner could not be executed in this environment because the optional `jsdom` package is not installed. A Chromium headless screenshot attempt also did not complete in the allotted run. Automated tests and syntax checks passed, but a final visual check on a real phone and desktop browser is still recommended.
