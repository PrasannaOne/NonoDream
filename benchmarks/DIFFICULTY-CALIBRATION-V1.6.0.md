# NonoDream v1.6.0 · Engine-relative difficulty calibration

Generated 2026-11-22. Deterministic reference set: **440 valid unique puzzles**, 40 at each square size from 5×5 through 15×15. Generation failures: **0**.

## Method

40 deterministic seeded valid unique logically solvable generated puzzles per square grid size; provisional engine-relative difficulty reference only, not human-calibrated.

For every generated puzzle the current deterministic human-logic solver produced a reasoning trace. The reasoning score was compared only against puzzles of the same grid size. The module maps that score to a provisional engine-relative percentile using the stored p05–p95 quantiles.

## Quantile reference

| Grid | p10 | p50 | p90 | samples |
|---:|---:|---:|---:|---:|
| 5×5 | 8.036 | 8.559 | 10.040 | 40 |
| 6×6 | 8.839 | 10.053 | 12.384 | 40 |
| 7×7 | 10.175 | 11.810 | 14.740 | 40 |
| 8×8 | 11.796 | 13.452 | 18.568 | 40 |
| 9×9 | 13.954 | 15.499 | 29.237 | 40 |
| 10×10 | 15.308 | 17.437 | 21.426 | 40 |
| 11×11 | 17.381 | 20.062 | 30.895 | 40 |
| 12×12 | 17.534 | 20.554 | 24.233 | 40 |
| 13×13 | 20.935 | 22.788 | 33.734 | 40 |
| 14×14 | 22.399 | 26.541 | 34.874 | 40 |
| 15×15 | 23.173 | 26.891 | 35.691 | 40 |

## How gameplay uses this

- Each candidate receives an engine-relative percentile based on its reasoning score and grid size.
- Candidate batches are ranked by this percentile, then use solution-pattern and clue-rhythm novelty only as tie-breakers.
- Bayesian mastery selects the target percentile. A higher mastery aims higher within the same grid size.
- Cold-start self-placement supplies a generation-only prior for the first puzzle; the stored Bayesian posterior remains unchanged.
- Once the first puzzle is completed, measured gameplay replaces the temporary prior.

## Important limitations

**This is not a human difficulty calibration.** It measures how difficult the current solver finds puzzles relative to a generated reference set. It does not prove that humans experience the same ordering. The reference sample is 40 seeds per size and should be expanded as more solver revisions and hand-reviewed examples are added. Candidate ranking can only choose among candidates generated in the current batch.

No object/image recognition is involved. NonoDream remains a conventional Nonogram built from grids and clues.
