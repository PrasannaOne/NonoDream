# NonoDream v1.24.3 · Quiet Completion & Share Identity

**Date:** 3 December 2026

## Player-facing changes

- Completion now shows the result and the Next/Replay choices without asking the player to rate the puzzle.
- Optional difficulty feedback is available in Settings and applies to the most recently completed puzzle. It is never required; the adaptive model continues learning from solving behaviour automatically.
- Recurring Ko-fi prompts have been removed. A discreet Support NonoDream link is available in About.
- Replaced the earlier placeholder icon with the purple NonoDream nonogram-grid identity across PWA, browser-tab and Apple touch assets.
- Rebuilt the 1200×630 share preview card with matching purple artwork and surfaced it in the README, alongside Open Graph/Twitter metadata. Share text is shortened to “A puzzle that learns.”

## Technical changes

- Added `og-image.png` at 1200×630 and included it in the offline app shell.
- Updated the 192×192 and 512×512 PWA icons, 180×180 Apple touch icon and 32×32 favicon.
- Advanced the service-worker shell cache from v35 to v36 for the refreshed identity assets.
- Progress key v6 and player-model schema 12 remain unchanged.
- Existing stored difficulty feedback remains compatible and can still influence future candidate selection.

## Verification

- 210 automated tests passed.
- JavaScript syntax checks passed.
- Share preview dimensions and metadata paths are checked by regression tests.
