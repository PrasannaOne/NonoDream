<div align="center">

# 🧩 NonoDream

<p>
  <a href="https://prasannaone.github.io/NonoDream/"><img src="https://img.shields.io/badge/▶_PLAY_NOW-OPEN_NONODREAM-8b72d6?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Play NonoDream" /></a>
</p>

**[Play NonoDream](https://prasannaone.github.io/NonoDream/)** · **[Source repository](https://github.com/PrasannaOne/NonoDream)**

<p>
  <img src="https://img.shields.io/badge/Release-v1.25.0-8b72d6?style=flat-square" alt="Version 1.25.0" />
  <img src="https://img.shields.io/badge/Boards-5x5_to_15x15-0ea5e9?style=flat-square" alt="5 by 5 to 15 by 15 boards" />
  <img src="https://img.shields.io/badge/Platform-Mobile_%26_Desktop-16a085?style=flat-square" alt="Mobile and desktop" />
  <img src="https://img.shields.io/badge/Offline--first-PWA-64748b?style=flat-square" alt="Offline first Progressive Web App" />
  <img src="https://img.shields.io/badge/Runtime-Vanilla_JavaScript-facc15?style=flat-square" alt="Vanilla JavaScript" />
  <img src="https://img.shields.io/badge/License-Source--available-bc8cf2?style=flat-square" alt="Source available license" />
</p>

<img src="icons/nonodream-512.png" alt="NonoDream app icon" width="128" />

*An adaptive Nonogram that learns from how you solve.*

<img src="og-image.png" alt="NonoDream social share preview card" width="100%" />

<sub>App icon and share preview artwork</sub>

</div>

---

## What is NonoDream?

NonoDream is a browser-based **Nonogram logic puzzle** built around one idea: the game should adapt to the person playing it.

Read the clues beside each row and above each column. Fill the cells that belong, cross the cells that do not, and reveal the completed pattern. The puzzles are conventional abstract logic grids, not photographs or imported artwork.

There is no account to create and no difficulty question interrupting each puzzle. Start playing, and NonoDream gradually builds a private picture of your solving style. Optional challenge feedback is tucked into Settings for players who want to give it.

## Play

| Action | What it does |
|---|---|
| **Fill** | Mark a cell as filled |
| **Cross** | Mark a cell as empty |
| **Hint** | Ask for help when you need it |
| **Complete** | Solve the row and column clues to finish the puzzle |

The interface supports touch screens, mouse and drag input, and keyboard cell navigation in desktop browsers. On a computer, focus a cell, use the arrow keys to move, then press Enter or Space to mark it.

## A journey that adapts to you

NonoDream supports square boards from **5×5 through 15×15**. New players begin directly at 7×7. From there, the game responds to observed play rather than asking players to choose an ability level.

- **Learns from play:** active solving time, fills and crosses, accuracy, hint use, restart behaviour, completed lines and other gameplay evidence contribute to the local player model.
- **Adapts the challenge:** fast, accurate solving can lead to larger boards; careful play can progress steadily. Taking longer is not treated as a penalty.
- **Separates size from difficulty:** a familiar 15×15 can be easier than a demanding 10×10. Grid size is not used as a shortcut for deciding how challenging a puzzle should be.
- **Adjusts with care:** after a difficult stretch, the logical challenge can be eased before the board itself is reduced.
- **Listens to feedback:** after a puzzle, players can optionally choose **Too easy**, **About right** or **Too hard**.


## Logic before luck

NonoDream has its own deterministic Nonogram solver. Puzzle generation and difficulty analysis use its reasoning evidence rather than relying only on board size or filled-cell density.

The solver combines:

- Line-pattern enumeration and overlap deductions.
- Single-cell contradiction and two-cell forcing proofs.
- Nested line-pattern reasoning.
- Paired-line consistency.
- Three-line, four-line and five-line consistency.
- Shared hybrid-domain propagation.
- Grouped-band consistency across combined row or column groups.

Advanced proof stages use explicit work budgets. A group is checked completely before its candidates can be removed; groups that do not fit the remaining budget are skipped rather than partially pruned. Budget exhaustion is not treated as a contradiction.

Grouped-band support is a necessary-consistency filter, **not** a claim of complete global constraint-satisfaction proof. Likewise, solver-relative scores are useful for comparing generated candidates, but they are not presented as calibrated measurements of human difficulty.

## Puzzles built to be checked

Before a generated puzzle is accepted, NonoDream checks that it has a unique solution. Candidate selection also considers the solver's reasoning evidence and separates solution-pattern novelty from clue-pattern rhythm, helping avoid a journey filled with near-identical boards.

Generation is prepared ahead in a dedicated Worker where possible. The active game retains a bounded, synchronously validated fallback, so it does not depend on a preload being ready. Stale background jobs are cancelled when their plan is invalidated.

## Made for everyday play

- **Offline-first PWA:** the app includes a web manifest and service worker. It can be installed where the browser supports Progressive Web Apps.
- **Local progress:** completed levels, points and the learning profile stay in the browser on that device.
- **No gameplay upload:** NonoDream has no player accounts, cloud gameplay telemetry or gameplay-data upload.
- **Personal appearance:** choose from Lavender, Ocean, Rose, Forest, Midnight and AMOLED themes.
- **Simple game screen:** the board stays central, with Fill and Cross controls close at hand, plus Restart and Hint.

For the most reliable offline experience, open the game once while online so the app shell and resources can be cached. Offline availability can depend on which resources have already been requested and cached.

## Current release · v1.25.0

**Polished Input, Palette Contrast & Leaner Runtime** · 4 December 2026

The board now delegates pointer, click, keyboard and animation events at one stable root instead of attaching three listeners to every cell. Cell updates use cached node references, reducing work and listener count on larger boards. The Fill/Cross dock, compact Settings and desktop layout from v1.24.4 are retained.

All six palettes now meet at least 3:1 contrast for grid boundaries against cells, while primary text meets 4.5:1 against the theme background. The app uses native system font stacks without external font downloads. Theme swatches and browser theme-colour metadata are aligned.

The old multi-mode workspace wrapper was removed from active runtime state. A one-time migration reads older save keys, preserves the selected profile, active board, points, time and action counters, then writes a flat v7 journey. Old source records remain as rollback-safe migration inputs until a full reset. Unused engine/model helpers and stale CSS selectors were removed. The offline shell cache advances to v38.

[Read the v1.25.0 release notes](docs/RELEASE-NOTES-V1.25.0.md) · [Previous v1.24.4 release notes](docs/RELEASE-NOTES-V1.24.4.md) · [Version marker](VERSION.md)

## Verification and engineering notes

The independent oracle check covers 126 deterministic generated puzzles across every supported size (5×5 to 15×15), with zero failures in the current v1.25.0 run. A separate known-solution property check covered 300 valid partial boards with zero contradictions or incorrect commitments (239 solved and 61 safely stalled). The v1.25.0 build passes **220 automated tests** and project-wide JavaScript syntax checks. These finite checks are engineering evidence, not a formal proof; rendered-browser and physical-device review remains outstanding. See the [deep quality audit](docs/QUALITY-AUDIT-V1.25.0.md) for scope and limits.

Human difficulty calibration remains a separate question: engine traces and candidate percentiles are not substitutes for real-player testing. The repository includes a playtest protocol, but no completed human-calibration study is claimed here.

## Run locally

NonoDream is a static browser project with no runtime package dependencies. Serve the repository over HTTP rather than opening `index.html` directly, since service workers and browser resource APIs require an HTTP(S) origin.

With Python installed:

~~~sh
python -m http.server 8000
~~~

Then open **http://localhost:8000**.

For development checks and benchmarks, use **Node.js 20 or later**:

~~~sh
npm test
npm run check
npm run bench
npm run bench:worker-profile
~~~

## Project map

| Path | Purpose |
|---|---|
| `index.html` | App shell, game interface and social metadata |
| `icons/` | PWA, browser-tab and Apple touch icons |
| `og-image.png` | 1200×630 social share preview card |
| `web-port/app.js` | Game lifecycle, input and interface behaviour |
| `web-port/puzzle-engine.js` | Core Nonogram puzzle and solving logic |
| `web-port/bayesian-player-model.js` | Local Bayesian learning model |
| `web-port/adaptive-controller.js` | Player progression and challenge adaptation |
| `web-port/adaptive-generator.js` | Puzzle generation and candidate selection |
| `web-port/puzzle-preloader.js` | Background next-puzzle preparation |
| `web-port/puzzle-worker.js` | Worker-side generation and analysis |
| `web-port/styles.css` | Responsive interface and themes |
| `tests/` | Automated tests and regression fixtures |
| `benchmarks/` | Solver, generator, calibration and runtime benchmarks |
| `docs/` | Architecture, decisions, implementation map and playtest protocol |
| `VERSION.md` / `CHANGELOG.md` | Current version metadata and release history |

## Documentation

- [Architecture](docs/ARCHITECTURE.md): application structure, solver, generator and adaptive systems.
- [Project file map](docs/PROJECT-FILE-MAP.md): module responsibilities and source navigation.
- [Implementation checkmap](docs/NONODREAM-CHECKMAP.md): detailed implementation and verification checklist.
- [Human playtest protocol](docs/HUMAN-PLAYTEST-PROTOCOL.md): proposed privacy-preserving approach to real-player calibration.
- [Version marker](VERSION.md): release version, storage schema and service-worker shell.
- [Changelog](CHANGELOG.md): historical release changes.
- [v1.25.0 release notes](docs/RELEASE-NOTES-V1.25.0.md): delegated board input, accessible palettes, save migration and runtime cleanup.
- [v1.25.0 deep quality audit](docs/QUALITY-AUDIT-V1.25.0.md): source cleanup, theme contrast, migration safeguards and reproducible verification results.
- [v1.24.4 release notes](docs/RELEASE-NOTES-V1.24.4.md): compact settings, calmer grid dividers and responsive play.
- [v1.24.3 release notes](docs/RELEASE-NOTES-V1.24.3.md): app icon, social preview and quiet completion.
- [v1.24.1 release notes](docs/RELEASE-NOTES-V1.24.1.md): Nonogram-style visual harmony and four-control action dock.
- [v1.24.0 release notes](docs/RELEASE-NOTES-V1.24.0.md): mobile board clarity and responsive touch-control changes.
- [v1.23.0 Worker profile](benchmarks/NODE-WORKER-RUNTIME-PROFILE-V1.23.0.md): methodology, measurements and limitations.

## Privacy, credits and rights

Created by **PrasannaOne**.

NonoDream stores game progress and its learning profile locally in the browser. It does not require an account and does not upload gameplay data.

The project is distributed under the **Sovereign Source License v1.1**, a proprietary source-available license, not an OSI-approved open-source license. Public repository visibility does not grant general permission to redistribute, republish, host, commercialise or reuse the project. Read the [LICENSE](LICENSE) before using the source.

---

<div align="center">

**[Play NonoDream](https://prasannaone.github.io/NonoDream/)** · **[Explore the source](https://github.com/PrasannaOne/NonoDream)**

*One puzzle at a time.*

</div>
