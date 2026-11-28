# NonoDream v1.5.0 progression benchmark

**Purpose:** verify that the adaptive controller can distinguish fast accurate play, patient accurate play, fast inaccurate play and a player who prefers a challenging 10×10 grid.

**Method:** deterministic synthetic completion records are fed into the same Bayesian player model and adaptive controller used by the app. Active elapsed milliseconds are supplied per grid area. The script asserts route and preference outcomes. No real player data is used. The seven focused synthetic assertions are fast expert, patient accurate, fast error-prone, fast with low cell accuracy, legacy fast without accuracy fields, struggling-but-persistent and preferred-10×10.

## Results

| Synthetic persona | Result | Interpretation |
|---|---|---|
| Fast accurate expert | `5×5 → 8×8 → 12×12 → 15×15` | Reaches the maximum grid after three clean completions. |
| Patient accurate player | `5×5 → 6×6 → 7×7 → 8×8 → 9×9 → 10×10` in the first five transitions | Slow active time is not penalised; progression remains steady. |
| Fast but inaccurate | Remains at `5×5` in the focused benchmark | Speed alone does not unlock fast-track jumps. |
| Fast with low measured fill/cross accuracy | Advances only `5×5 → 6×6` | Sub-90% weighted accuracy disables both multi-size acceleration and tempo-based challenge boost. |
| Legacy fast timing without accuracy fields | Advances only `5×5 → 6×6` | Old outcomes without accuracy telemetry are not presumed expert; they keep steady progression. |
| Struggling but persistent player | Holds the current grid for the first two low-evidence completions, then advances one size after the third | The candidate difficulty eases before the board changes; explicit repeated `Too hard` feedback can still request a smaller grid. |
| 10×10 specialist | Remains at `10×10` after an `About right` rating | The player can prefer a smaller grid without being forced toward 15×15. |

The longer persona simulation shows the patient accurate profile eventually reaching 15×15 through steady one-step progress. Newcomer and hint-dependent profiles first hold their current size when repeated assistance/error evidence is high, then graduate by one size after three completions at that size. This creates slow forward movement without rushing puzzle complexity. The fast experienced profile reaches 15×15 in its first three completions. These are synthetic controller checks, not claims about how actual humans solve Nonograms.

## Rules exercised

- Pace is calculated from foreground active time divided by grid area.
- Pace is clamped to [0, 1]; no timing data yields zero pace signal.
- Pace contributes only in proportion to recent completion evidence and only when the latest weighted fill/cross accuracy is at least 90%.
- Missing fill/cross accuracy telemetry disables the tempo fast lane for legacy outcomes; it does not prevent steady progress.
- Fast, accurate completions can advance up to four grid sizes in one transition.
- Accurate but slow completions advance one grid size at a time.
- Repeated low-quality outcomes hold the current grid size and ease logical complexity rather than automatically shrinking the grid.
- Three completed puzzles at the same size then allow a one-size graduation, preserving slow progress for persistent players.
- Fast but inaccurate or hint-heavy sessions do not earn a fast-lane jump.
- A single latest `About right` rating remembers the current grid size as a soft preference until the player changes the rating. This allows logical difficulty to vary independently of board size.
- A latest `About right` rating also suppresses the automatic tempo-based percentile boost; explicit `Too easy` / `Too hard` feedback remains the stronger challenge signal.
- The 5×5 and 15×15 limits are always enforced.
- Pace is included in the Worker preload key and passed into the worker-side candidate selector, avoiding stale or mismatched difficulty selection.

## Caveats

The 90% fill/cross accuracy gate, 4-second-per-cell upper pace threshold, pace-to-signal scaling and 0.20 maximum candidate-percentile boost are provisional engineering choices. They have not been calibrated with human play sessions. The score used to select candidate complexity is also provisional. This benchmark checks internal rules and regressions, not subjective fairness or universal player typing.
