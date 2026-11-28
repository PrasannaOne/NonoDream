# NonoDream v1.11.0 fresh archive retest

**Archive:** `NonoDream-v1.11.0-Development.zip`  
**Final extraction:** `/mnt/data/nd_v111_final_fresh/NonoDream`  
**Runtime:** Node v22.16.0, Linux x64

## Final ZIP verification

- ZIP SHA-256 sidecar matched the final archive.
- Internal archive manifest: **167/167 files verified**.
- `npm test`: **132/132 passed** from the final extracted ZIP.
- `npm run check`: passed from the final extracted ZIP.

## Full benchmark suite caveat

The first fresh-copy `npm run bench:all` aggregate invocation exceeded the environment's 240-second command window while entering the independent-oracle stage. This is recorded as an aggregate timeout, not a pass. The components were then run independently on that extracted copy:

- All pre-oracle benchmark stages completed successfully before the aggregate timeout.
- Independent exact oracle: **126/126**, zero cap exhaustion.
- Randomized proof-soundness: **300/300**, zero false contradictions and zero incorrect commitments.
- 15×15 stress smoke: **8/8**, 24 candidates, zero candidate failures.
- Synthetic persona simulation completed.

The complete `npm run bench:all` suite passed in the development directory. The isolated fresh-copy components passed, but the aggregate clean-copy command timeout remains disclosed.

## Fresh-copy randomized property result

- 300/300 cases passed.
- Zero false contradictions; zero incorrect commitments.
- 239 solved; 61 safely stalled.
- Maximum single-case solver time: 99.07 ms on this host.

## Fresh-copy 15×15 stress smoke

- 8/8 successful batches; 24 candidates validated; zero candidate failures.
- Median: 374.10 ms; P90 / maximum: 1,250.20 ms.
- Maximum observed heap-used increase before GC: 9,153.2 KiB.
- Maximum RSS delta: 27,160.0 KiB.

These are Node/Linux observations, not Android or mobile-browser measurements.

## Captured transcripts

- `FRESH-TEST-RUN-V1.11.0-2026-11-22.md`
- `FRESH-CHECK-RUN-V1.11.0-2026-11-22.md`
- `FRESH-ORACLE-RUN-V1.11.0-2026-11-22.md`
- `FRESH-SOUNDNESS-RUN-V1.11.0-2026-11-22.md`
- `FRESH-STRESS-RUN-V1.11.0-2026-11-22.md`
- `FRESH-SIMULATION-RUN-V1.11.0-2026-11-22.md`
- `RAW-RUN-V1.11.0-2026-11-22.md` (complete development-directory benchmark suite)
- `RAW-STRESS-20-RUN-V1.11.0-2026-11-22.md` (extended stress profile)

The final ZIP was rebuilt after recording the clean-copy component results. Its final archive manifest, checksum and fresh test/check results are verified in the release extraction.
