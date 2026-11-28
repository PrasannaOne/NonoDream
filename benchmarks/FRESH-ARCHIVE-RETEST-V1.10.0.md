# NonoDream v1.10.0 · fresh archive retest

**Date:** 2026-11-22  
**Archive:** `NonoDream-v1.10.0-Development.zip`  
**Runtime:** Node v22.16.0, Linux x64

## Final archive checks

The final ZIP passed `unzip -t`, was extracted into a new directory, and every entry in `ARCHIVE-MANIFEST.sha256` passed `sha256sum -c`.

| Check | Result |
|---|---:|
| ZIP integrity | Passed; no compressed-data errors |
| Archive SHA-256 manifest | Passed for all manifest entries |
| `npm test` | **130/130 passed** |
| `npm run check` | Passed |
| `npm run bench:oracle` | **126/126 passed**, zero failures or budget exhaustions |
| `npm run bench:stress` | **8/8 passed**, 24 candidates validated, zero candidate failures |

## Additional clean-extraction coverage

On the extracted candidate archive before the final documentation-only report refresh, the benchmark commands preceding the oracle completed successfully during `npm run bench:all`. The oracle, integrated stress profile, extended `SAMPLES=20` stress profile and persona simulation were then run individually and passed. The extended profile completed 20/20 batches and validated 60 candidates.

One aggregate clean-extraction `npm run bench:all` invocation exceeded the execution environment's 300-second command limit while entering the oracle stage. The oracle was then rerun standalone and passed. After the final report and manifest were included, the final archive was extracted and the test suite, syntax checks, oracle and 8-run stress smoke profile passed again. A final `SAMPLES=20` reattempt exceeded the 240-second command limit before producing its summary, so that reattempt is not counted as a pass. The extended 20-run result in `PERFORMANCE-STRESS-V1.10.0.md` comes from the earlier completed run.

These timeouts were runner limits, not reported assertion failures. The complete aggregate `npm run bench:all` command completed successfully in the development directory; its exact transcript is `RAW-RUN-V1.10.0-2026-11-22.md`.

## Scope

The clean extraction confirms the packaged source, tests and core benchmark gates are runnable. The bounded oracle and adversarial suites do not prove all possible puzzles or solver branches. Node profiling does not establish Android/browser performance. Human difficulty calibration and physical-device QA remain outstanding.
