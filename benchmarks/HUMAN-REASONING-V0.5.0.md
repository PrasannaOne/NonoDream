> Historical v0.5.0 snapshot. Its board-gesture note predates the product-owner correction in v0.6.0. The current contract intentionally blocks browser pinch/pan on the puzzle board with `touch-action: none`; see `docs/DECISIONS.md` D-018.

# NonoDream v0.5.0 human-reasoning and proof-trail report

Date: 2026-11-21  
Runtime: Node.js v22.16.0, Linux x64, development container.

## What changed

The solver already had two bounded contradiction mechanisms: a single-cell assumption and a two-cell four-case forcing proof. This release makes those proofs auditable when requested:

- A single-cell proof can retain up to 24 ordinary line-deduction events, the rejected cell assumption and the final conflicting line.
- A two-cell proof retains the four assignments. Every rejected assignment includes its final conflict and, when trace capture is requested, its bounded deduction trail. Viable assignments record the number of propagation events.
- An assumption that immediately leaves a row or column with no valid pattern receives an explicit `direct-line-conflict` explanation step.
- Detailed nested proof traces are opt-in (`includeProofTrails: true`). Normal generation still collects the top-level difficulty trace but does not allocate every branch's inner trace, protecting normal generation time and memory.

These records are explanation data for future UI work. They are not a formal proof certificate, and they are not displayed to players yet.

## Hand-reviewed regression fixtures

Run with:

```bash
npm run bench:reasoning
```

| Fixture | Grid | Expected reasoning | Result |
|---|---:|---|---|
| `line-consensus-5x5` | 5×5 | Line pattern / overlap | PASS |
| `single-cell-contradiction-7x7` | 7×7 | Single-cell contradiction | PASS |
| `two-cell-forcing-5x5` | 5×5 partial board | All four pair assignments | PASS |

Every fixture checks clue consistency, exactly one complete solution, reconstructed solution equality and the expected technique trace. The two-cell fixture starts from a partial board to isolate that technique. This is a regression pack, not a human-ranked difficulty corpus.

Latest local smoke timings were approximately 1.1–1.5 ms per fixture, with 12–27 top-level reasoning events. Timings are incidental and should not be treated as device performance data.

## Adaptive generation performance

Run with `SAMPLES=5 npm run bench`. Each sample generates and validates a three-candidate batch, records top-level reasoning traces, analyses the candidates and selects a target percentile. Values below were measured on the development container, not a phone.

| Player profile | Grid | Mean batch time | Maximum sample |
|---|---:|---:|---:|
| New player | 13×13 | 26.52 ms | 50.73 ms |
| New player | 14×14 | 52.71 ms | 78.93 ms |
| New player | 15×15 | 103.43 ms | 202.66 ms |
| Expert | 13×13 | 83.63 ms | 138.91 ms |
| Expert | 14×14 | 169.57 ms | 257.46 ms |
| Expert | 15×15 | 366.97 ms | 492.07 ms |

The expert budget is intentionally more expensive because it allows up to 16 single-cell probes and 3 two-cell pair checks per solver run. The candidate work normally runs in a Web Worker; the synchronous generation path remains a fallback and can be noticeably slower on low-end devices. Mobile profiling and fallback-latency testing remain open.

## Screen and input accessibility

- The board's cell size is calculated from both available width and height.
- The app uses `viewport-fit=cover` and safe-area insets.
- Short landscape layouts move the tile tools into a vertical side rail.
- The board now uses `touch-action: pinch-zoom`: one-finger painting remains application-handled while browser pinch-zoom is allowed for users who need to enlarge small 15×15 cells.
- Pure layout tests cover representative 320×480, 390×844, 768×1024, 1365×768, 844×390 and 667×375 viewports.

An interactive Chromium screenshot could not be completed in this development container because the headless browser process timed out before producing an image. CSS parsing and layout invariants passed, but that is not equivalent to browser rendering or physical-device QA. Before release, test Android Chrome, Samsung Internet, iOS Safari, desktop Chrome/Firefox/Safari, browser zoom, keyboard navigation, pointer drag, pinch-zoom, safe-area cutouts, offline launch and service-worker updates.

## Verification

```bash
npm test
npm run check
npm run bench:reasoning
SAMPLES=5 npm run bench
```

The project test suite currently contains 34 automated tests. These verify engine correctness, proof trails, migrations, adaptive generation, responsive-layout invariants and offline asset references. Real-device and human playtesting are still mandatory release gates.
