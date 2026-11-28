# NonoDream v1.9.0 release benchmark summary

| Check | Result |
|---|---:|
| Automated regression tests | 127/127 passed |
| JavaScript syntax checks | Passed |
| Complete benchmark suite | Passed |
| Human-reasoning fixtures | 6/6 |
| Paired-line consistency fixture | Unique and reconstructed correctly; 79 checks, 16 removals |
| Reference corpus | 55/55 |
| Solution-pattern diversity | 132/132; zero repeat violations |
| Clue-diversity selections | 99/99 |
| Synthetic progression assertions | 7/7 |
| Engine-relative calibration | 440/440; 11/11 size distributions valid |
| Independent exact-oracle differential cases | 96/96 across 5×5–10×10 |
| Oracle DFS nodes | 47,207 total; 2,000,000 maximum per case |
| Oracle runtime | 282.22 ms total in full-suite run; 288.62 ms in final isolated rerun, 16.98 ms maximum case |
| Production solver runtime in oracle run | 8.93 ms total |

## Interpretation

The 96 independent cases strengthen differential confidence through 10×10. They are not a proof for every puzzle or for 11×11–15×15. The solver's new stop metadata distinguishes an ordinary stall from a stall caused by an exhausted configured proof budget while retaining the previous `status` values.

The generation benchmark ran on Node v22.16.0, Linux x64. Experienced-profile 15×15 generation measured 326.52 ms mean and 561.31 ms maximum across three samples. Clue-diversity 15×15 candidate batches reached 544.856 ms. These are development-host measurements, not mobile guarantees; physical Android profiling and memory measurement remain outstanding.

Synthetic personas and engine-relative calibration do not establish real-player skill recognition or human-perceived difficulty.

## Included transcripts

- `TEST-RUN-V1.9.0-2026-11-22.md`
- `CHECK-RUN-V1.9.0-2026-11-22.md`
- `RAW-RUN-V1.9.0-2026-11-22.md`
- `FRESH-ARCHIVE-RETEST-V1.9.0.md`
