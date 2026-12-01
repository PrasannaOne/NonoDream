# NonoDream v1.3.0 · Release benchmark summary

Run date: 2026-11-22  
Runtime: Node.js v22.16.0, Linux x64  
Full stdout: `benchmarks/RAW-RUN-V1.3.0-2026-11-22.md`

## Release gates

| Check | Result |
|---|---:|
| Automated test suite | 90/90 passed |
| JavaScript syntax check | Passed |
| Hand-authored reasoning fixtures | 6/6 passed |
| Paired-line soundness regression | 360 seeded boards passed |
| Fixed-seed reference corpus | 55/55 passed |
| Sequential solution-pattern diversity | 132/132 generated, zero repeat violations, zero generation failures |
| Cross-size clue-rhythm selection | 99/99 selected, zero generation failures |
| Adaptive generation matrix | 11 sizes × 3 profiles, 3 samples/profile/size; 297 candidate validations and zero candidate rejects |
| Synthetic persona scenarios | Newcomer, careful learner, fast experienced and hint-dependent completed |

## Generation matrix timing

Each sample creates and evaluates a three-candidate batch, including generation, uniqueness, logical validation, trace capture, difficulty analysis and candidate ranking. In this recorded run, the experienced 15×15 profile averaged **374.02 ms** per adaptive selection, with a maximum sample of **645.34 ms**. The separate clue-novelty run averaged **391.663 ms** for its experienced 15×15 three-candidate batch, maximum **572.615 ms**. These are separate benchmark executions and should not be combined into a single performance claim.

New-player 15×15 averaged 60.96 ms and careful-learner 15×15 averaged 66.57 ms in the full generation matrix. The experienced profile uses more proof work and is expected to cost more.

## Paired-line targeted result

The hand-authored 5×5 paired-line fixture stalls under the baseline logic and solves with paired-line consistency enabled, reconstructing the exact unique solution. The 250-sample paired benchmark (after 30 warm-ups) measured 0.042 ms mean baseline stall and 0.082 ms mean paired-line solve, with 79 checks and 16 removed patterns. Median times were 0.024 ms and 0.054 ms respectively. This small targeted fixture is not a broad speed benchmark.

## Nested proof diagnostic

On the single hand-authored 7×7 nested-proof case, depth one stalled (mean 0.910 ms across 40 repetitions) and depth two solved (mean 1.520 ms, 10 nested probes on average). This is a targeted regression fixture, not a general difficulty calibration.

## Interpretation and limits

- All synthetic profiles are deterministic engineering diagnostics, not real-player research.
- No timing in this report is a low-end phone promise. Physical-device tests remain intentionally deferred.
- Puzzle difficulty scores and technique readiness remain provisional. Readiness is inferred from validated solver traces plus outcome evidence, not direct observation of private reasoning.
- The 55-puzzle corpus is machine-validated, not human-calibrated.
- The product remains a normal abstract Nonogram; no image generation, import or object-recognition features are included.

Re-run with `npm run check`, `npm test` and `npm run bench:all`.
