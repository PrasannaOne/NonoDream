# NonoDream v1.25.0 · Polished Input, Palette Contrast & Leaner Runtime

**Release date:** 4 December 2026

## Smoother board input

- Pointer, click, keyboard and animation-end events are delegated through four listeners on the stable board root rather than adding three listeners to every cell. On a 15×15 grid this removes 675 cell-level listener registrations and replaces them with four root registrations.
- Cell elements are cached by row and column. Refresh, keyboard focus and line-completion highlighting use those references rather than querying the DOM repeatedly.
- The existing interaction contract remains: tap/click, drag painting, keyboard navigation, reduced-motion support and subtle animation only on newly completed rows/columns.

## Palette and typography quality

- All six palettes meet at least 3:1 contrast for ordinary grid lines and major separators against the cell surface.
- Primary text meets at least 4.5:1 contrast against each theme's page background.
- Browser theme-colour metadata and visible swatches match their CSS backgrounds.
- Removed unloaded Inter/Raleway font declarations. The interface now uses native system font stacks without external font requests.

## Legacy cleanup and safe migration

- Removed the obsolete multi-mode game repository and profile-wrapper runtime. The active app now stores one adaptive journey.
- Removed unreferenced engine/model compatibility helpers and stale CSS rules for deleted settings controls.
- Progress advances to `prasannaone.nonodream.progress.v7`. One-time readers still accept v6, v5 and older Nonogram/NonoDream keys. The selected legacy profile is migrated into a flat progress record.
- Migration retains the current level, completed-level history, points, journey seed, current puzzle seed and legacy flag, board state, hints, active elapsed time, action counters, and recent puzzle-pattern histories. Old records are left in place as rollback-safe sources until a deliberate full reset.
- The legacy deterministic puzzle restore path remains because active saves can depend on it; it is not dead code.

## Verification boundaries

- Regression coverage includes event delegation, palette contrast, swatch/theme metadata consistency and save migration fidelity.
- The release archive must pass the complete automated test suite and syntax checks after extraction. The recorded source-snapshot oracle run passed 126/126 cases; the known-solution soundness run passed 300/300 with no contradictions or wrong commitments. Full details and limits are in `docs/QUALITY-AUDIT-V1.25.0.md`.
- Headless browser navigation and physical-device QA could not be completed in this runner. Automated responsive/layout tests do not replace real rendering checks on Android, iOS, tablets and desktop browsers.
- The solver/generator algorithm and player-model schema 12 are unchanged.
- Offline app-shell cache advances from v37 to v38.
