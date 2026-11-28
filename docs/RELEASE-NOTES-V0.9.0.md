# NonoDream v0.9.0 release notes · Clue Rhythm

## Goal

Improve journey variety for a conventional Nonogram by remembering not only recent binary solution grids, but also the broad statistical rhythm of their row and column clue numbers. No image generation, photo import or object recognition is included.

## Implementation

- Added `web-port/clue-diversity.js` with a 34-feature descriptor plus canonical per-line clue tokens.
- The 34 features include empty-line share, line run-count categories, fill ratio, maximum/minimum run ratios, normalised run density, clue fill-density buckets, run-length buckets, first/last run ratios, monotonic sequence share and within-line run-length variation. Canonical per-line tokens retain a multiset of normalised run sequences.
- Combined row/column statistics and reversal-canonical line tokens make the score invariant to rotation of square boards; normalised features and run-length tokens enable cross-size comparisons.
- Added a bounded 32-signature local history in progress storage.
- Included clue history in foreground generation and worker preload identity.
- Candidate order uses logical reasoning score, then solution-pattern novelty, then clue-rhythm novelty. Novelty only breaks ties.
- No valid candidate is rejected by clue-rhythm scoring.
- Migrated canonical progress key v5 to v6 and retained existing progress, points, current puzzle, learning profile and solution-pattern history.
- Added the new module to service-worker v9 app-shell precache.

## Validation

Automated checks cover signature parsing, fixed feature length and bounds, orientation invariance, cross-size comparison, bounded save history, migration, preloader identity, and candidate tie-break ordering. The benchmark covers 11 grid sizes × 3 synthetic profiles × 3 candidates = 99 successful selected puzzles, with no generation failures. The full report is `benchmarks/CLUE-DIVERSITY-V0.9.0.md`.

## Known limitations

The clue signature blends aggregate feature distance (55%) with canonical line-token multiset distance (45%). The token multiset preserves line clue sequences but not each line's exact board position. It is not a human-validated perceptual metric. It can assign similar scores to puzzles that feel different, or different scores to puzzles a human considers similar. The metric must remain a tie-breaker until checked against human judgement.
