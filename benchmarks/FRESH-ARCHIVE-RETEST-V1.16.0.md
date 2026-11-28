# NonoDream v1.16.0 · Fresh archive retest

**Archive:** `NonoDream-v1.16.0-Development.zip`  
**Runtime:** Node v22.16.0, Linux x64  
**Purpose:** Verify the actual packaged project after extracting it into a new directory, not only the development working tree.

## Fresh extraction results

The archive was extracted into a new directory. An initial clean extraction verified 327/327 manifest files and ran all listed component checks. After the fresh-extraction logs and final report were incorporated, the frozen release ZIP was rebuilt and extracted again; its final internal manifest verified **330/330 files**. The following final-gate commands were rerun from that frozen extracted copy:

| Check | Result |
|---|---:|
| Internal SHA-256 manifest | **330/330 files verified** in the final frozen archive |
| `npm test` | 168/168 passed |
| `npm run check` | Passed for `.js`, `.mjs` and service worker |
| `npm run bench:five-line` | 220/220 known-solution cases, zero false contradictions, zero wrong deductions |
| `npm run bench:oracle` | 126/126 completed, zero incomplete cases |
| `npm run bench:soundness` | 300/300, zero false contradictions and wrong commitments |
| `npm run bench:three-line` | 220/220, zero false contradictions and wrong deductions |
| `npm run bench:four-line` | 220/220, zero false contradictions and wrong deductions |
| `npm run research:five-line` | Completed; 42,724 samples, 215 ambiguous candidates rejected, one unique fixture confirmed (initial clean extraction) |
| `npm run bench:expert-pool:smoke` | 4/4 selected puzzles in each arm; six selected fingerprints independently confirmed unique (initial clean extraction) |
| `npm run bench:stress` | 8/8 runs, 24 candidate validations, zero failures (initial clean extraction) |

### Fresh extraction performance observations

The fresh-copy expert-pool smoke measured 459.66 ms mean generation at three candidates and 634.03 ms at five candidates. The selected advanced-technique trace rate remained 1/4 versus 3/4. These are synthetic engine comparisons, not human-difficulty data.

The fresh-copy 15×15 stress run measured 447.73 ms mean, 288.79 ms median and 964.31 ms P90/maximum. Maximum pre-GC heap increase was 10,804.5 KiB, retained post-GC heap delta 281.5 KiB and RSS delta 21,720 KiB. The profile was below the five-line activation gate, so this does not measure five-line-active worst-case performance.

The final frozen archive passed 168/168 automated tests, syntax checks, the 220-case five-line benchmark, the 126-case independent exact oracle and the 300-case proof-soundness benchmark after its final extraction. The ZIP SHA-256 sidecar was also checked successfully.

## Aggregate benchmark limitation

`npm run bench:all` exceeded the 300-second command limit after entering its final 15×15 stress stage. The stress benchmark and other components completed independently. The aggregate is not represented as a complete pass.

## Scope boundaries

These are deterministic automated checks and Node/Linux measurements. They do not constitute a formal proof over every clue set, human-difficulty calibration, physical Android testing, browser Worker performance testing or cross-browser PWA certification.
