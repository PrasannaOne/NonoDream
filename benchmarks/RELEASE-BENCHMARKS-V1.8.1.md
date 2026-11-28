# NonoDream v1.8.1 release verification

**Run date:** 2026-11-22  
**Runtime:** Node.js v22.16.0 · linux/x64  
**Baseline:** v1.8.0  
**Runtime gameplay code changed:** no (documentation and release-integrity metadata/tests only)

## Verification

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
| Natural cold start | Passed; unclassified profile starts at 7×7 |

## Independent oracle timing

| Component | Time |
|---|---:|
| Independent row-mask oracle, 60 cases | 25.94 ms |
| Production logical solver, same 60 cases | 3.07 ms |
| Benchmark wall time | 69.31 ms |

The benchmark wall time includes generation and test orchestration. Timings vary by run and are Node/Linux measurements, not mobile performance guarantees.

## Fresh archive retest

The packaged ZIP was extracted into a new empty directory. The 136-entry archive manifest verified, all 124 tests passed, the syntax check passed and the full benchmark suite passed again. Fresh-run oracle timings were 30.64 ms for the independent oracle and 4.16 ms for the production solver (81.88 ms total benchmark wall time). See `FRESH-ARCHIVE-RETEST-V1.8.1.md`.

## Documentation reconciliation

The implementation and cold-start tests confirm immediate neutral 7×7 entry with no self-placement prompt. The master checklist and architecture documentation now state that behavior. Historical v1.6 placement notes remain in their clearly labelled historical sections, and decision D-044 supersedes the earlier starting-size decisions.

## Scope and caveats

The patch did not change runtime gameplay, UI, puzzle generation, solver behavior, player-model schema, progress key or service-worker shell. The independent oracle covers only the 60 tested 5×5–7×7 cases. Difficulty remains engine-relative, not human-calibrated. Synthetic progression is not real-player research. Physical Android/browser/PWA QA remains outstanding.

## Exact transcripts

- `TEST-RUN-V1.8.1-2026-11-22.md`
- `CHECK-RUN-V1.8.1-2026-11-22.md`
- `RAW-RUN-V1.8.1-2026-11-22.md`
