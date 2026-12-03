# NonoDream v1.24.2 project file map

This guide describes the complete versioned archive. The single development ZIP contains the runnable PWA, engine modules, test suite, synthetic simulations, benchmark tools, historical reports and all handoff documentation.

## v1.24.2 minimal action dock

- `index.html`: Share action in the header; only Fill and Cross controls; styled Settings/About sheets.
- `web-port/interaction.js`: cell-state and drag-stroke model without move-history stacks or undo/redo methods.
- `web-port/styles.css`: balanced two-control portrait layout and two-button landscape stack.
- `tests/interface-polish.test.js` and `tests/no-move-history.test.js`: assert the minimal dock and absence of undo/redo implementation.

## v1.24.0 mobile interface polish

- `web-port/layout.js`: calculates responsive board geometry and returns true internal 5-cell divider positions.
- `web-port/board-view.js`: applies major dividers only to actual 5-cell band boundaries, avoiding the stray divider on 7×7 boards.
- `web-port/styles.css`: clue spacing, grid stroke weight and portrait/landscape action-dock refinements.
- `index.html`: distinct restart icon and clearer restart tooltip.
- `tests/layout.test.js`: covers 5×5, 7×7, 10×10 and 15×15 divider positions plus responsive layout bounds.
- `benchmarks/FRESH-ARCHIVE-RETEST-V1.24.0.md`: clean extraction, 463-file manifest, 204-test and syntax-check results.

## v1.22.0 generator trace-selection audit additions

- `benchmarks/generator-trace-ranking-audit-v1.22.0.js`: reproducible controlled nested-proof sweep and production-profile ranking comparison.
- `benchmarks/GENERATOR-TRACE-SELECTION-V1.22.0.md`: candidate-pool trade-off, score-attribution results and decision not to change the current ranking policy.
- `tests/generator-trace-ranking.test.js`: checks corrected nested-branch scoring against the legacy event-count rule and validates the audit report.

## v1.21.0 reasoning-trace accuracy additions

- `web-port/puzzle-engine.js`: actual nested proof-depth attribution and per-event advanced-technique work counters.
- `web-port/difficulty-analyzer.js`: counts genuinely nested rejected-pattern proof branches and identifies analyser v14.
- `tests/reasoning-trace-accuracy.test.js`: verifies actual proof depth, unique forced-cell attribution, exact technique removal totals and non-cumulative event work across 160 seeded known-solution partial boards.
- `benchmarks/reasoning-trace-audit-v1.21.0.js` and `benchmarks/REASONING-TRACE-AUDIT-V1.21.0.md`: reproducible trace integrity audit and results.
- `benchmarks/cold-start-difficulty-calibration-v1.21.0.json`: regenerated 440-sample engine-relative reference aligned to the corrected trace analyser.
- `benchmarks/RELEASE-BENCHMARKS-V1.21.0.md` and `docs/RELEASE-NOTES-V1.21.0.md`: current release verification and scope.

## v1.19.0 grouped-band consistency additions

- `web-port/line-group-scheduler.js`: deterministic contiguous-band partitioning, including 5+3+3 at 11×11 and 5+5+5 at 15×15.
- `web-port/puzzle-engine.js`: bounded pairwise band joins over shared row/column candidate domains, complete-product budget checks and diagnostic counters.
- `tests/grouped-band-consistency.test.js` and `benchmarks/fixtures/grouped-band-consistency-cases.js`: targeted 11×11 and 15×15 known-solution partial-board regressions plus all-or-nothing budget coverage.
- `benchmarks/grouped-band-consistency-benchmark.js`: paired 220-case baseline/grouped known-solution sample across 5×5–15×15.
- `benchmarks/RELEASE-BENCHMARKS-V1.19.0.md`, `benchmarks/FRESH-ARCHIVE-RETEST-V1.19.0.md` and `docs/RELEASE-NOTES-V1.19.0.md`: release evidence, limitations and handoff priorities.

## v1.18.0 shared hybrid-domain propagation additions

- `web-port/puzzle-engine.js`: solver-invocation-scoped shared row/column candidate domains; monotonic cross-technique pruning; board filtering; domain consensus; bounded fixed-point re-propagation diagnostics.
- `tests/hybrid-domain-propagation.test.js`: targeted shared-domain fixture cooperation and 220-case known-solution soundness tests across 5×5–15×15.
- `benchmarks/hybrid-domain-propagation-benchmark.js`: reproducible 220-case propagation and commitment benchmark with per-size counts and Node timing.
- `benchmarks/five-line-consistency-benchmark.js` and `tests/five-line-consistency.test.js`: retain historical v1.17 row/column five-line proof states as isolated tests while verifying both fixtures solve through combined three-/four-line propagation with five-line work disabled.
- `benchmarks/RELEASE-BENCHMARKS-V1.18.0.md`, `benchmarks/FRESH-ARCHIVE-RETEST-V1.18.0.md`, `docs/RELEASE-NOTES-V1.18.0.md` and `NEXT-CHAT-HANDOFF.md`: release evidence, scope boundaries and next-run priorities.


## Root files

| Path | Purpose |
|---|---|
| `index.html` | Player-facing Nonogram interface and dialogs. |
| `manifest.webmanifest` | PWA name, display mode, colours and icon declarations. |
| `service-worker.js` | Offline shell cache, update lifecycle and old-cache cleanup. |
| `package.json` | Project metadata, Node requirements, test and diagnostic commands. |
| `README.md` | Product overview, current release, architecture map and setup instructions. |
| `VERSION.md` | Single authoritative version marker and compatibility notes. |
| `CHANGELOG.md` | Release-by-release change history. |
| `NEXT-CHAT-HANDOFF.md` | Product contract, current architecture and next priorities for a new chat. |
| `LICENSE` | Project's source-available license. |
| `.nojekyll` | Prevents GitHub Pages/Jekyll from rewriting static project paths if hosted later. |

## `web-port/` application and engine

| Module | Purpose |
|---|---|
| `app.js` | Main app orchestration, game state, saves, Bayesian updates, optional ratings, dialogs and preloading. |
| `puzzle-engine.js` | Seeded solution generation, clue derivation, exact uniqueness checks and deterministic reasoning solver, including bounded three-, four- and five-line consistency. |
| `difficulty-analyzer.js` | Solver trace interpretation, reasoning score and per-size engine-relative percentile. |
| `adaptive-generator.js` | Candidate batch creation, validation, reasoning budgets, evidence-triggered batch width and ranking. |
| `adaptive-controller.js` | Accuracy-gated fast-lane / steady grid-size progression, positive-only pace signal, hold-and-ease recovery, three-completion slow graduation and remembered preferred grid size. |
| `bayesian-player-model.js` | Overall Beta-Bernoulli mastery, technique readiness and local feedback history. |
| `puzzle-diversity.js` | Binary solution-grid canonicalisation, symmetry and near-repeat checks. |
| `clue-diversity.js` | Normalised row/column clue-pattern signatures and cross-size novelty. |
| `progress.js` | Journey snapshots, progress persistence and save migrations. |
| `storage.js` | Browser-storage repository and fallback behaviour. |
| `puzzle-preloader.js` | Deterministic Worker plan, plan identity and stale-result invalidation. |
| `puzzle-preload-core.js` | Shared worker-side adaptive generation pipeline. |
| `puzzle-worker.js` | Background generation Worker entrypoint. |
| `interaction.js` | Board-state changes, fill/cross/undo/hint/restart behaviour. |
| `pointer-input.js` | Touch/mouse pointer handling and axis-locked drag strokes. |
| `keyboard-input.js` | Keyboard controls. |
| `layout.js` | Responsive board and clue geometry calculations. |
| `completion.js` | Completion and scoring helpers. |
| `styles.css` | Responsive UI, themes, safe areas, dialogs and intended app-like touch handling. |

## `tests/`

Node's built-in test runner covers adaptive generation, Worker identity, Bayesian updates, local feedback, clue diversity, proof correctness, legacy migration, save migration, solution-pattern diversity, release integrity, responsive geometry and the no-pinch board gesture contract. Run with `npm test`.

## `benchmarks/`

- `generation-benchmark.js`: all grid sizes and synthetic player profiles, with configurable sample count.
- `independent-oracle-benchmark.js` and `independent-row-mask-oracle.js`: bounded independent exact-solution and production-solver differential checks; primary DFS orientation is chosen from row/column clue branching estimates.
- `expert-candidate-pool-benchmark.js`: paired deterministic 15×15 synthetic expert comparison of three- and five-candidate generation, including bounded independent exact checks.
- `performance-stress-benchmark.js`: 15×15 experienced-profile adaptive generation and process memory diagnostics (8 samples in `bench:all`; set `SAMPLES=20` for an extended standalone run).
- `human-reasoning-benchmark.js`: hand-reviewed technique fixtures.
- `five-line-consistency-benchmark.js` and `fixtures/five-line-consistency-cases.js`: five-line complete-quintuple proof fixture, exact uniqueness checks, opposite-value rejection, budget sweep and randomized known-solution soundness.
- `research-five-line-consistency.mjs`: bounded deterministic research search that found the archived unique 8×8 fixture; research-only, not part of the production runtime.
- `four-line-consistency-benchmark.js`: isolated row/column four-line propagation, multi-cycle proof behavior, budget-boundary checks and randomized known-solution soundness.
- `nested-proof-benchmark.js`: depth-one vs depth-two targeted solver case.
- `diversity-benchmark.js`: sequential solution-pattern repeat checks.
- `clue-diversity-benchmark.js`: clue-pattern novelty across grid sizes and synthetic profiles.
- `feedback-adaptation-benchmark.js`: candidate-percentile direction and bounded feedback behaviour.
- `progression-benchmark.js`: fast expert, patient accurate, fast inaccurate, low-fill/cross-accuracy fast case, legacy timing without accuracy, struggling-player slow graduation and preferred-10×10 controller assertions.
- `PAIRED-LINE-V1.3.0.md`, `REFERENCE-CORPUS-V1.3.0.md`, `DIVERSITY-V1.3.0.md`, `CLUE-DIVERSITY-V1.3.0.md` and `RELEASE-BENCHMARKS-V1.3.0.md`: current paired-line, corpus, solution-pattern, clue-rhythm and release benchmark reports.
- `RAW-RUN-V1.3.0-2026-11-22.md`: full captured output of `npm run bench:all`.
- Earlier version reports are retained as historical comparisons, not current guarantees.

## `simulations/`

`persona-simulation.js` runs deterministic synthetic newcomer, careful learner, fast experienced and hint-dependent profiles. These are controller diagnostics, not real-player evidence.

## `docs/`

| Document | Purpose |
|---|---|
| `ARCHITECTURE.md` | Data flow, solver, generator, adaptive controller, storage, Worker and PWA design. |
| `DECISIONS.md` | Dated/numbered architectural decisions and guardrails. |
| `NONODREAM-CHECKMAP.md` | Master completed/in-progress/planned work checklist. |
| `PROJECT-FILE-MAP.md` | This archive navigation guide. |
| `RELEASE-NOTES-V1.17.0.md` | Current release scope, compatibility, verification and limitations. |
| `RELEASE-NOTES-V1.16.0.md` | Historical five-line consistency and proof-safety release. |
| `RELEASE-NOTES-V1.15.0.md` | Previous release scope and verification. |
| `RELEASE-NOTES-V1.14.0.md` | Previous four-line reasoning release. |
| `RELEASE-NOTES-V1.11.0.md` | Previous release scope and verification. |
| `HUMAN-PLAYTEST-PROTOCOL.md` | Proposed consent-based privacy-preserving player study plan; not yet executed. |
| Older release notes | Historical change descriptions for v0.8 through v1.2. |

## Current v1.17.0 verification documents

- `benchmarks/RELEASE-BENCHMARKS-V1.17.0.md`: complementary row/column five-line fixture, candidate-level Worker proof metrics, Node shared-core stress, solver assurance and limitations.
- `benchmarks/FRESH-ARCHIVE-RETEST-V1.17.0.md`: final clean extraction, internal manifest verification and fresh-copy retest.
- `benchmarks/run-logs/v1.17.0/`: test/check transcripts, five-line benchmark, independent oracle, proof soundness, three-/four-line benchmarks, expert-pool smoke and 12×12/15×15 Worker-core stress output.
- `benchmarks/five-line-worker-stress-benchmark.js`: synthetic fully-ready shared Worker-preload core stress with per-candidate work and Node memory observations.
- `benchmarks/verify-active-five-line-worker-candidate.mjs`: deterministic reproduction and independent exact uniqueness check for the active 12×12 preload candidate.
- `benchmarks/five-line-consistency-benchmark.js` and `benchmarks/fixtures/five-line-consistency-cases.js`: column-primary and transposed row-primary exact fixtures, budget sweep and randomized known-solution soundness harness.
- `tests/five-line-consistency.test.js`: unique fixture, row/column isolation, opposite-value proof, propagation and budget regressions.
- `tests/adaptive-preload.test.js`: candidate-level diagnostic, selection reconciliation and batch-counter regression.
- `docs/RELEASE-NOTES-V1.17.0.md`: current release scope and compatibility.
- `benchmarks/RELEASE-BENCHMARKS-V1.16.0.md`, `benchmarks/FRESH-ARCHIVE-RETEST-V1.16.0.md` and `docs/RELEASE-NOTES-V1.16.0.md`: retained previous-release evidence.

## Retained v1.15.0 verification documents

- `benchmarks/RELEASE-BENCHMARKS-V1.15.0.md`: current test totals, axis-isolated four-line checks, budget-boundary sweep, exact-oracle coverage, proof soundness, candidate-pool smoke and 15×15 process-memory profile.
- `benchmarks/run-logs/v1.15.0/`: captured test, syntax, solver, oracle, soundness, generation, stress, candidate-pool and simulation outputs.
- `benchmarks/FRESH-ARCHIVE-RETEST-V1.15.0.md`: clean extraction, checksum-manifest and fresh-copy retest report.
- `docs/RELEASE-NOTES-V1.15.0.md`: current release behavior, compatibility and limits.

## Commands

- `npm run check`: syntax check all JavaScript and MJS source, tests, benchmarks and simulations.
- `npm test`: automated regression suite.
- `npm run bench:oracle`: run the independent exact-solution oracle.
- `npm run bench:four-line`: run the four-line axis-isolation, budget-boundary and randomized soundness benchmark.
- `npm run bench:five-line`: run the five-line unique fixture, opposite-value exact checks, budget sweep and randomized known-solution soundness benchmark.
- `npm run research:five-line`: rerun the bounded deterministic research sweep; it is development-only and is not used by the production game.
- `npm run bench:expert-pool`: run the full eight-seed paired 15×15 synthetic expert candidate-pool comparison. `bench:all` uses the four-seed smoke variant to keep the aggregate run bounded.
- `npm run bench:stress`: run the integrated 8-sample 15×15 stress and memory profile. Use `SAMPLES=20 npm run bench:stress` for an extended standalone sample.
- `npm run bench:all`: run all diagnostics and synthetic journeys in sequence, including oracle and stress smoke tests.

## Release integrity

- `ARCHIVE-MANIFEST.sha256` lists SHA-256 digests for every packaged project file except the manifest itself. It can be used to verify the integrity of an extracted archive.


## v1.3.0 additions

- `benchmarks/paired-line-consistency-benchmark.js` and `tests/paired-line-consistency.test.js`: targeted technique and soundness regression.
- `benchmarks/corpus/reference-corpus-v1.3.0.json` and `tests/reference-corpus.test.js`: 55 fixed-seed reference puzzles and independent revalidation.
- `benchmarks/PAIRED-LINE-V1.3.0.md`, `REFERENCE-CORPUS-V1.3.0.md`, `DIVERSITY-V1.3.0.md`, `CLUE-DIVERSITY-V1.3.0.md` and `RELEASE-BENCHMARKS-V1.3.0.md`: focused benchmark records.
- `benchmarks/RAW-RUN-V1.3.0-2026-11-22.md`: complete output from `npm run bench:all`.
- `docs/RELEASE-NOTES-V1.3.0.md`: historical release summary.
- `docs/RELEASE-NOTES-V1.5.0.md`: current release summary and compatibility record.


## v1.4.0 additions and changed responsibilities

- `web-port/completion.js`: active-time restore and monotonic accumulation helpers; legacy wall-clock helper retained only for compatibility.
- `web-port/app.js`: foreground timer lifecycle, save-on-hide/pagehide/freeze, fill/cross/erase classification and completed-line telemetry.
- `web-port/progress.js`: validates and persists `activeElapsedMs` plus expanded action counters in current-puzzle snapshots.
- `web-port/bayesian-player-model.js`: schema 7; stores elapsed time, fill/cross action counts, accuracy and completed line counts in local recent outcomes.
- `tests/active-time.test.js`: active-time, background exclusion, legacy migration and fill/cross telemetry tests.
- `docs/RELEASE-NOTES-V1.4.0.md`: rationale, lifecycle behaviour, compatibility and verification.

- `benchmarks/RAW-RUN-V1.4.0-2026-11-22.md`: full reproducible `bench:all` transcript for v1.4.0.
- `benchmarks/RELEASE-BENCHMARKS-V1.4.0.md`: concise release test, generation and timing summary.


## v1.5.0 additions

- `benchmarks/progression-benchmark.js` and `tests/adaptive-progression.test.js`: fast expert route, patient accurate route, fast inaccurate gating, no-timer behaviour, preferred 10×10 grid and no-progress-bounce recovery.
- `benchmarks/PROGRESSION-V1.5.0.md`: synthetic route and adaptive progression rules.
- `docs/RELEASE-NOTES-V1.5.0.md`: release scope, compatibility, tests and caveats.
- `NEXT-CHAT-HANDOFF.md`: current product contract, progression behaviour, verification commands and next priorities.
- `benchmarks/PROGRESSION-V1.5.0.md`: fast-lane, patient, struggling, accuracy-gated, legacy-data and preferred-grid progression rules.
- `benchmarks/RAW-RUN-V1.5.0-2026-11-22.md`: complete captured `npm run bench:all` transcript.
- `benchmarks/RELEASE-BENCHMARKS-V1.5.0.md`: concise release test, corpus, generation and performance summary.
- `benchmarks/TEST-RUN-V1.5.0-2026-11-22.md`: full automated test transcript and syntax-check output.


## v1.6.0 additions

- `web-port/difficulty-calibration.js`: per-grid-size engine-relative reasoning percentile reference.
- `benchmarks/cold-start-difficulty-calibration-v1.6.0.json`: original 440 deterministic calibration records, scores, technique counts and quantiles; retained as historical reference.
- `benchmarks/generate-difficulty-calibration.js`: rebuilds the deterministic 40-per-size reference set.
- `benchmarks/difficulty-calibration-benchmark.js`: validates sample counts, monotonic percentile maps and p50 anchors.
- `benchmarks/cold-start-benchmark.js`: validates the neutral 7×7 start and first-completion handover.
- `benchmarks/DIFFICULTY-CALIBRATION-V1.6.0.md`: quantiles, method, runtime use and human-calibration caveat.
- `benchmarks/COLD-START-V1.6.0.md`: starting-size priors and synthetic acceptance results.
- `tests/cold-start.test.js`: cold-start selection, migration, prior isolation and returning-save bypass tests.
- `tests/difficulty-calibration.test.js`: all-size calibration integrity, monotonic mapping and analyser output tests.
- `docs/RELEASE-NOTES-V1.6.0.md`: full release explanation and compatibility notes.
- `benchmarks/TEST-RUN-V1.6.0-2026-11-22.md`: exact automated test and syntax-check transcript.
- `benchmarks/RAW-RUN-V1.6.0-2026-11-22.md`: full output from the complete `bench:all` suite.
- `benchmarks/RELEASE-BENCHMARKS-V1.6.0.md`: concise release summary and measured caveats.
- `benchmarks/RAW-RUN-V1.6.0-2026-11-22.md`: reproducible full benchmark transcript.


## v1.7.0 release artifacts

- `benchmarks/RELEASE-BENCHMARKS-V1.7.0.md`: current release validation summary and synthetic progression spot-check.
- `benchmarks/TEST-RUN-V1.7.0-2026-11-22.md`: complete automated test transcript.
- `benchmarks/CHECK-RUN-V1.7.0-2026-11-22.md`: syntax-check transcript.
- `benchmarks/RAW-RUN-V1.7.0-2026-11-22.md`: complete benchmark-suite output.


## v1.8.0 independent validation additions

- `benchmarks/independent-row-mask-oracle.js`: independent row-mask enumerator; does not call production uniqueness or solver functions.
- `benchmarks/independent-oracle-benchmark.js`: 96-case uniqueness and solver-output differential benchmark with strict per-case DFS-node cap.
- `tests/independent-oracle.test.js`: deterministic 5×5–10×10 differential regression and bounded-oracle checks.
- `docs/TECHNICAL-AUDIT-V1.7.0.md`: source-based baseline audit, known limits and prioritised next work.

- `benchmarks/TEST-RUN-V1.8.0-2026-11-22.md`, `CHECK-RUN-V1.8.0-2026-11-22.md`, and `RAW-RUN-V1.8.0-2026-11-22.md`: exact v1.8.0 test, syntax-check and full benchmark transcripts.
- `docs/RELEASE-NOTES-V1.8.0.md`: v1.8.0 scope, results and limitations.
- `benchmarks/FRESH-ARCHIVE-RETEST-V1.8.0.md`: clean-extraction, manifest, test, syntax and benchmark retest record.


## v1.9.0 additions

- `benchmarks/independent-row-mask-oracle.js`: independent row-mask enumerator with detailed node counts, explicit cap exhaustion and a compatibility numeric wrapper.
- `benchmarks/independent-oracle-benchmark.js`: 96-case differential run over 5×5–10×10, with 2,000,000 DFS nodes per case.
- `tests/independent-oracle.test.js`: 36 new 8×8–10×10 cases plus explicit oracle-budget exhaustion regression.
- `tests/puzzle-intelligence.test.js`: solver stop-reason contract regression.
- `docs/RELEASE-NOTES-V1.9.0.md`: release scope, test results and validation limits.
- `benchmarks/RELEASE-BENCHMARKS-V1.9.0.md`, `FRESH-ARCHIVE-RETEST-V1.9.0.md`, and exact test/check/full-run transcripts.


## v1.10.0 verification additions

- `benchmarks/independent-row-mask-oracle.js` — separate bounded row-mask DFS oracle.
- `tests/independent-oracle.test.js` — 126 deterministic exact uniqueness and solver-reconstruction checks across 5×5–15×15.
- `benchmarks/independent-oracle-benchmark.js` — per-size oracle node and timing report.
- `benchmarks/performance-stress-benchmark.js` — 15×15 experienced-profile adaptive generation latency and Node memory diagnostics; defaults to eight samples and accepts `SAMPLES=20` for an extended run.
- `benchmarks/INDEPENDENT-ORACLE-V1.10.0.md` and `PERFORMANCE-STRESS-V1.10.0.md` — final exact-solver and extended performance measurements.
- `docs/HUMAN-PLAYTEST-PROTOCOL.md` — proposed human study protocol, not executed.
- `tests/puzzle-intelligence.test.js` — tight-budget adversarial checks that compare every committed cell against the known solution.


- `benchmarks/RELEASE-BENCHMARKS-V1.10.0.md`: consolidated test, oracle, adversarial and 15×15 performance report.
- `benchmarks/TEST-RUN-V1.10.0-2026-11-22.md`, `CHECK-RUN-V1.10.0-2026-11-22.md` and `RAW-RUN-V1.10.0-2026-11-22.md`: captured release test, syntax-check and complete integrated benchmark transcripts.
- `benchmarks/FRESH-ARCHIVE-RETEST-V1.10.0.md`: fresh extraction, manifest verification and clean-directory retest record.


## v1.11.0 randomized proof-soundness additions

- `benchmarks/proof-soundness-property-benchmark.js` — deterministic known-solution partial-board property benchmark, 300 cases by default.
- `tests/puzzle-intelligence.test.js` — 125 deterministic randomized regression cases checking no false contradiction, no changed known cell and no incorrect commitment.
- `benchmarks/RELEASE-BENCHMARKS-V1.11.0.md` — v1.11 historical test, oracle, property-soundness and performance results.
- `benchmarks/TEST-RUN-V1.11.0-2026-11-22.md`, `CHECK-RUN-V1.11.0-2026-11-22.md` and `RAW-RUN-V1.11.0-2026-11-22.md` — exact development test, syntax and complete benchmark transcripts.
- `benchmarks/RAW-STRESS-20-RUN-V1.11.0-2026-11-22.md` — standalone extended 20-run 15×15 performance profile.
- `benchmarks/FRESH-ARCHIVE-RETEST-V1.11.0.md` plus `FRESH-TEST-RUN-V1.11.0-2026-11-22.md` and `FRESH-CHECK-RUN-V1.11.0-2026-11-22.md` — clean-extraction retest record and exact transcripts.
- `docs/RELEASE-NOTES-V1.11.0.md` — release scope and limitations.
- `benchmarks/FRESH-ORACLE-RUN-V1.11.0-2026-11-22.md`, `FRESH-SOUNDNESS-RUN-V1.11.0-2026-11-22.md`, `FRESH-STRESS-RUN-V1.11.0-2026-11-22.md` and `FRESH-SIMULATION-RUN-V1.11.0-2026-11-22.md` — isolated benchmark component results from the extracted archive.


## v1.12.0 additions

- `benchmarks/expert-candidate-pool-benchmark.js`: deterministic paired 15×15 comparison of three- and five-candidate batches, including advanced technique trace counts, engine score, attempts, latency and bounded independent exact uniqueness checks.
- `tests/adaptive-generator.test.js`: thresholds for expanding the background pool only after sufficient mastery or technique-specific evidence.
- `tests/adaptive-preload.test.js`: candidate-pool size participates in deterministic preload identity.
- `tests/release-integrity.test.js`: confirms the app requests evidence-triggered candidate counts for background preloading while the foreground fallback remains at three.
- `tests/independent-oracle.test.js`: verifies the independent oracle selects a column-first orientation for a fixture where its estimated branching cost is lower.
- `benchmarks/independent-row-mask-oracle.js`: chooses row/column primary DFS orientation using legal-line-pattern estimates and reports the selected orientation.
- `benchmarks/RELEASE-BENCHMARKS-V1.12.0.md`, raw test/check/benchmark transcripts, `docs/RELEASE-NOTES-V1.12.0.md` and the current next-run handoff.

## New v1.13.0 verification files

- `benchmarks/three-line-consistency-benchmark.js`: reproducible 220-case known-solution partial-board benchmark.
- `tests/three-line-soundness.test.js`: 220 deterministic randomized soundness regression cases across 5×5–15×15.
- `benchmarks/FRESH-ARCHIVE-RETEST-V1.13.0.md`: final ZIP clean-extraction retest summary.
- `benchmarks/FRESH-RAW-TEST-RUN-V1.13.0-2026-11-23.md`, `FRESH-FINAL-RAW-BENCHMARK-ATTEMPT-V1.13.0-2026-11-23.md`, `FRESH-FINAL-RAW-STRESS-RUN-V1.13.0-2026-11-23.md` and `FRESH-FINAL-RAW-THREE-LINE-RUN-V1.13.0-2026-11-23.md`: exact final fresh-copy test and benchmark transcripts.

| `benchmarks/four-line-consistency-benchmark.js` | Targeted four-line partial-state fixture, independent opposite-value checks and randomized soundness benchmark. |
| `tests/four-line-consistency.test.js` | Four-line proof fixture, exact opposite-value rejection, budget exhaustion and randomized known-solution regression tests. |

## Historical v1.14.0 verification files

- `benchmarks/four-line-consistency-benchmark.js`: 11×11 partial-state fixture, independent opposite-value checks and randomized soundness benchmark.
- `tests/four-line-consistency.test.js`: four-line fixture, exact opposite-value rejection, budget-exhaustion and randomized known-solution regression tests.
- `benchmarks/RELEASE-BENCHMARKS-V1.14.0.md`: release benchmark summary and measured scope.
- `benchmarks/FRESH-ARCHIVE-RETEST-V1.14.0.md`: clean extraction and release retest record.

- `benchmarks/run-logs/v1.14.0/`: exact test, syntax, four-line, oracle, soundness, expert-pool, stress, persona and aggregate-timeout transcripts.


## v1.15.0 solver-assurance files

- `web-port/puzzle-engine.js`: axis-specific four-line check/removal diagnostics and diagnostic-only axis filter.
- `tests/four-line-consistency.test.js`: isolated column-primary proof, propagation-cycle, budget-boundary and invalid-filter regressions.
- `benchmarks/four-line-consistency-benchmark.js`: v2 axis-isolation and seven-budget sweep benchmark.
- `benchmarks/RELEASE-BENCHMARKS-V1.15.0.md`: consolidated v1.15 test and benchmark results with limitations.
- `benchmarks/FRESH-ARCHIVE-RETEST-V1.15.0.md`: clean extraction and final ZIP retest record.
- `benchmarks/run-logs/v1.15.0/`: test, syntax, four-line, three-line, paired-line, oracle, proof-soundness, generation, candidate-pool, stress and simulation transcripts.
- `docs/RELEASE-NOTES-V1.15.0.md`: current release changes, compatibility and verification boundaries.


## v1.17.0 additions

- `web-port/adaptive-generator.js`: emits immutable per-candidate five-line proof-work diagnostics and batch totals without changing candidate ranking.
- `benchmarks/fixtures/five-line-consistency-cases.js`: complementary transposed row-primary unique 8×8 fixture alongside the original column-primary fixture.
- `tests/five-line-consistency.test.js`: independent row-axis proof, propagation and budget regressions.
- `tests/adaptive-preload.test.js`: verifies candidate-by-candidate five-line work is exposed and aggregate counters reconcile.
- `benchmarks/five-line-worker-stress-benchmark.js`: synthetic fully-ready profile for the shared Worker-preload core, with candidate-level checks, latency and Node heap/RSS diagnostics.
- `benchmarks/run-logs/v1.17.0/`: exact five-line, oracle, soundness and Worker-core benchmark outputs.
- `benchmarks/RELEASE-BENCHMARKS-V1.17.0.md`, `FRESH-ARCHIVE-RETEST-V1.17.0.md`, `docs/RELEASE-NOTES-V1.17.0.md`, and the current `NEXT-CHAT-HANDOFF.md`: release evidence, limitations and next-run priorities.

- `benchmarks/FRESH-ARCHIVE-RETEST-V1.17.0.md`: final clean-extraction verification report.

## v1.23.0 Worker profiling (retained in v1.24)

- `benchmarks/node-worker-runtime-profile-v1.23.0.mjs` runs the production puzzle Worker in a Node Worker thread and records latency, worker-isolate heap, main-thread timer drift and cancellation.
- `benchmarks/worker/node-worker-adapter.mjs` bridges Node `worker_threads` messages to the production Worker entrypoint.
- `benchmarks/NODE-WORKER-RUNTIME-PROFILE-V1.23.0.md` records results and limitations; repeat-run JSON is in `benchmarks/run-logs/v1.23.0/`.
- `web-port/puzzle-preloader.js` terminates invalidated pending work and lazily recreates the Worker on the next request.
- `benchmarks/FRESH-ARCHIVE-RETEST-V1.23.0.md` records the clean-extraction release verification.
