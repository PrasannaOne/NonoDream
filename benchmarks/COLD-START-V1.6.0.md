# NonoDream v1.6.0 · Cold-start acceptance benchmark

This benchmark verifies the generation-only prior and first-puzzle placement, not actual human skill. It is deliberately kept separate from the stored Bayesian posterior.

| Choice | Initial grid | Generation-only mastery prior | Target candidate percentile |
|---|---:|---:|---:|
| New | 5×5 | 0.30 | 0.173 |
| Surprise | 7×7 | 0.40 | 0.318 |
| Familiar | 8×8 | 0.56 | 0.551 |
| Experienced | 10×10 | 0.72 | 0.784 |

- 4/4 choices select the intended starting size.
- 4/4 temporary priors leave the stored Bayesian posterior at its original 0.30.
- First completion replaces the temporary prior with observed posterior evidence.
- Returning journeys with progress, a saved puzzle, an outcome record or an existing placement skip the dialog.
- Learning-only reset carries the current size forward; full reset opens the dialog again.

The mapping intentionally provides a helpful head start, not an ironclad classification. A self-reported experienced player who struggles will receive gentler subsequent puzzles based on measured outcomes. A newcomer who solves cleanly and quickly can accelerate.
