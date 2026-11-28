# NonoDream v1.3.0 · Paired-line consistency report

## Targeted hand-authored fixture

The new 5×5 fixture is exactly unique. With the paired-line pass disabled, the baseline solver stalls. Enabling paired-line consistency reconstructs the exact reference solution. The final repeated benchmark uses 30 warm-up solves and 250 timed solves per mode. It recorded:

| Mode | Outcome | Mean | Median | P90 | Maximum |
|---|---|---:|---:|---:|---:|
| Baseline | Stalled | 0.042 ms | 0.024 ms | 0.065 ms | 0.618 ms |
| Paired-line enabled | Solved | 0.082 ms | 0.054 ms | 0.127 ms | 0.258 ms |

The paired result used 79 pair checks, removed 16 unsupported line patterns and reconstructed the correct solution. This is one small hand-authored diagnostic fixture. It demonstrates an additional deduction, not a general performance improvement; the extra reasoning has a runtime cost.

## Soundness and bounded work

- Maximum explicit option: `maxPairedLineChecks`, integer 0–50,000.
- Adaptive generator ceiling: 5,000 checks after readiness evidence; conservative first exposure is 160 checks only after high overall mastery.
- Candidate domains above 64 patterns are skipped. Propagation cycles are bounded.
- A candidate is removed only after all potential partner candidates have been checked and none is compatible.
- If the budget ends mid-domain, the current and every untested candidate remain viable.
- A seeded 360-board sweep across sizes 5×5–10×10 exercises multiple budgets. The automated regression also checks that any completed result matches the unique source board and that a tiny interrupted budget does not invent a contradiction.

## Interpretation

This is a deterministic constraint-consistency method, not a guessed solution and not a claim that every human Nonogram solver uses this formal technique. It is one additional sound engine deduction. The technique's difficulty rating remains provisional until independently compared with human solvers.

Re-run with `npm run bench:paired`; the broad seeded soundness tests run with `npm test`.
