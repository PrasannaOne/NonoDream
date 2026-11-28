# NonoDream v1.14.0 fresh-archive retest

**Date:** 2026-11-23  
**Runtime:** Node v22.16.0 · Linux x64  
**Archive:** `NonoDream-v1.14.0-Development.zip`

## Clean extraction gate

The release ZIP was extracted into a new directory (`/mnt/data/nonodream_v114_archive_final`) and the checks below were run from that extracted copy, not from the development directory.

| Check | Result |
|---|---:|
| ZIP integrity | Passed |
| Internal SHA-256 manifest | 267/267 files verified in the tested archive; the final package re-export also receives a separate manifest and test/syntax check |
| Automated tests | 154/154 passed |
| JavaScript syntax checks | Passed |
| Four-line targeted + randomized benchmark | Passed; 220/220 randomized cases |
| Independent exact uniqueness oracle | 126/126 completed; zero failures or budget exhaustion |
| Existing randomized proof-soundness corpus | 300/300 passed; zero false contradictions or wrong commitments |
| Three-line consistency benchmark | 220/220 passed |
| Expert candidate-pool smoke | 4/4 selected puzzles in each arm; all six selected fingerprints independently confirmed; final smoke mean generation time 477.94 ms (3-candidate arm) versus 774.94 ms (5-candidate arm) |
| 15×15 stress | 8/8 runs; 24 candidate validations; zero failures |
| Persona simulation | Completed |

## Fresh-copy measurements

- Four-line 60-seed 15×15 generation sweep: 60/60 generated, zero failures, one four-line activation, maximum observed generation time 1,235.15 ms, total 9,515.88 ms.
- 15×15 stress: mean 691.55 ms, median 562.58 ms, P90/maximum 1,468.10 ms.
- Stress memory observations: maximum heap-used increase before GC 11,202.4 KiB; maximum retained heap delta after forced GC 188.4 KiB; external-memory delta 0 KiB; maximum RSS delta 23,188 KiB.
- The selected candidates in the stress sample did not require four-line pruning despite the 50,000-check budget being available.

These are Node/Linux observations. They do not substitute for browser or physical Android device measurements.

## Aggregate benchmark limitation

The aggregate `npm run bench:all` command exceeded the environment's 300-second limit in the development run. The release-critical constituent benchmarks listed above were executed individually from the fresh extraction and passed. The aggregate command is not marked as passed.

## Human calibration and device QA

No real-player study or physical Android/browser Worker QA was performed. Engine trace difficulty remains provisional, and randomized solver tests are bounded samples rather than formal proof over every possible puzzle.

Exact transcripts are in `benchmarks/run-logs/v1.14.0/final-release/`.
