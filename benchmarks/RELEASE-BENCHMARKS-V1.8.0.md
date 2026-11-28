# NonoDream v1.8.0 release benchmarks

**Run date:** 2026-11-22  
**Runtime:** Node.js v22.16.0 · linux/x64  
**Baseline:** v1.7.0 source archive  
**Runtime gameplay code changed:** no

## Automated verification

| Check | Result |
|---|---:|
| Automated tests | 124/124 passed |
| JavaScript syntax check | Passed |
| Full `npm run bench:all` | Passed |
| Reasoning fixtures | 6/6 passed |
| Fixed reference corpus | 55/55 passed |
| Solution-pattern diversity | 132/132 generated, zero repeat violations |
| Clue-diversity batch | 99/99 generated, zero generation failures |
| Synthetic progression assertions | 7/7 passed |
| Engine-relative calibration | 440/440 valid, 40 per grid size |
| Independent differential oracle | 60/60 unique; production solver matched every generated board |
| Natural cold start | Passed |

## Independent oracle timing

| Component | Time |
|---|---:|
| Independent row-mask oracle, 60 cases | 27.65 ms |
| Production logical solver, same 60 cases | 3.72 ms |
| Benchmark wall time | 79.40 ms |

The benchmark wall time includes generation and test orchestration, so it is not the sum of the two measured component totals.

## Scope and caveats

The independent oracle exhaustively verifies the tested 5×5–7×7 cases, not every supported grid size. It uses a separate row-mask enumeration implementation and does not invoke production solver/uniqueness helpers. The production solver is compared against the original generated board.

The 440-sample difficulty reference remains engine-relative, not human-calibrated. Synthetic progression is not real-player research. Node/Linux timings are not mobile performance guarantees. Physical Android/browser/PWA lifecycle QA remains outstanding.

## Exact transcripts

- `TEST-RUN-V1.8.0-2026-11-22.md`
- `CHECK-RUN-V1.8.0-2026-11-22.md`
- `RAW-RUN-V1.8.0-2026-11-22.md`
