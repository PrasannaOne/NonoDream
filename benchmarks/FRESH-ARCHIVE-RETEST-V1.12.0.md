# NonoDream v1.12.0 fresh-archive retest

**Final archive:** `NonoDream-v1.12.0-Development.zip`  
**Final extraction:** `/mnt/data/NonoDream-v1.12.0-Final-Extract/NonoDream`  
**Runtime:** Node.js v22.16.0, Linux x64  
**Final internal manifest:** all listed files verified

## Final extracted-archive results

| Verification | Final archive result |
|---|---:|
| ZIP extraction / structural test | Passed |
| Internal SHA-256 manifest | all listed files verified |
| Automated regression tests | 136/136 passed |
| JavaScript syntax check | Passed |
| Independent exact oracle | 126/126 passed |
| Randomized proof-soundness | 300/300 passed; zero false contradictions / wrong commitments |
| Four-seed expert-pool smoke | 4/4 selected puzzles per arm; six unique fingerprints independently confirmed |
| 15×15 stress profile | Eight-run attempt timed out; separate three-run profile passed 3/3 |
| Persona simulation | Completed |

The final extracted 126-case oracle benchmark selected rows as its primary orientation in 59 cases and columns in 67 cases. The 300-case soundness benchmark solved 239 partial boards and safely stalled on 61; all 300 preserved known-valid cells and made no incorrect commitments.

## Extended benchmark attempts

A full eight-seed expert-pool comparison completed successfully in an earlier fresh extraction of the same runtime source files, before the final archive gained additional release-report and transcript files. It reported 8/8 selected puzzles in each arm and independently confirmed 11 distinct fingerprints. The final re-export's full eight-seed command did not complete within the environment time limit; the four-seed smoke command on the final re-export completed successfully, with 4/4 puzzles per arm and six independently confirmed fingerprints. The development-directory full eight-seed comparison also completed and is the release's headline paired experiment.

An eight-run `npm run bench:stress` attempt in an earlier fresh extraction of the same runtime source did not finish within the 180-second command limit. The final re-export was checked with the shorter `SAMPLES=3 npm run bench:stress` profile, which completed three 15×15 generations, validated nine candidates and recorded zero candidate failures. This is not an eight-run fresh-copy stress pass. The separate development-directory eight-run stress result is in the main release benchmark report.

The aggregate `npm run bench:all` command is not recorded as a completed pass; see `benchmarks/run-logs/v1.12.0/AGGREGATE-BENCHMARK-LIMITATION.md`. The full eight-seed expert-pool comparison, four-seed smoke, stress profiles and persona simulation were run individually where noted.

Raw final fresh-copy transcripts are under `benchmarks/run-logs/v1.12.0/final-extract/`. The earlier fresh extraction of the same runtime source is retained separately for traceability.
