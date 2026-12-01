# NonoDream v1.17.0 fresh extraction retest

**Archive:** `NonoDream-v1.17.0-Development.zip`  
**Benchmark extraction:** `/mnt/data/nonodream_v117_release_final_extract` (same runtime/source as final freeze)  
**Runtime:** Node v22.16.0 · Linux x64

The release ZIP was checked with `zip -T` and extracted into a new directory. The benchmark commands below were run from a clean extraction of the same v1.17.0 runtime/source. After the final documentation and raw-log additions, the frozen ZIP was rebuilt and separately extracted at `/mnt/data/nonodream_v117_release_signed_extract`; that exact frozen archive passed its external checksum, 386-file internal manifest, 174-test suite and syntax checks. No runtime source changed between the focused benchmark extraction and the final frozen ZIP; the final re-export added/updated release documentation and verification records only.

## Core release gates

- ZIP integrity: **passed** (`zip -T` reported `OK`).
- External SHA-256 sidecar: **passed**.
- Internal archive manifest: **386/386 file digests verified**.
- Automated tests: **174/174 passed**, zero failures.
- JavaScript syntax: **passed** for all `.js` and `.mjs` sources plus `service-worker.js`.
- Five-line benchmark: **220/220** known-solution cases; zero false contradictions and zero wrong deductions. The column-primary fixture independently confirms two forced cells; its complementary row-primary transpose independently confirms two additional forced cells.
- Independent exact oracle: **126/126** completed, zero cap exhaustion; 805,865 DFS nodes across the corpus.
- Proof-soundness property benchmark: **300/300** passed; zero false contradictions and zero wrong commitments.
- Active 12×12 candidate reproduction: passed; selected candidate used 49,912 checks, removed two patterns, and the independent oracle confirmed exactly one solution after 946,352 nodes. The regular solver also solves this candidate without five-line, so it proves active budget use and uniqueness, not that the technique is necessary for that candidate.

## Additional clean-copy component benchmarks

| Component | Extracted-copy result |
|---|---|
| Four-line soundness | 220 randomized known-solution cases; zero false contradictions; zero wrong deductions; named fixture and bounded budget sweep passed |
| Expert candidate-pool smoke | 4/4 selected puzzles in each arm; six distinct selected fingerprints independently unique; no incomplete oracle cases |
| Three-line soundness | 220 cases; zero false contradictions and zero wrong deductions; three activations, per the earlier final-extraction run of identical runtime source |

The final extracted copy's five-line, oracle, soundness, four-line, active-candidate and expert-pool commands completed individually. A prior grouped command had timed out while entering the four-line benchmark; its four-line and expert-pool commands passed on isolated retries. The final exact ZIP was re-extracted again after those logs were added; see the timestamps and full command output in the raw logs. The aggregate `npm run bench:all` is not claimed as passed.

## Worker-preload shared-core stress (fully-ready synthetic profile)

These figures are from the **latest exact final-archive extraction**. Each run used eight batches of five candidates with the fully-ready synthetic profile and the 50,000-check cap for each candidate.

| Measure | 12×12 | 15×15 |
|---|---:|---:|
| Batches / candidates | 8 / 40 | 8 / 40 |
| Candidate failures | 0 | 0 |
| Candidates with five-line work | 1 | 0 |
| Five-line checks / pattern removals | 49,912 / 2 | 0 / 0 |
| Mean batch latency | 297.06 ms | 802.86 ms |
| Median batch latency | 283.75 ms | 607.91 ms |
| P90 / maximum | 409.32 / 409.32 ms | 2,013.03 / 2,013.03 ms |
| Maximum transient heap increase | 17,140.99 KiB | 18,911.38 KiB |
| Maximum post-GC retained heap delta | 154.91 KiB | 344.39 KiB |
| Maximum RSS delta | 33,904 KiB | 38,868 KiB |

These are Node process measurements of `generatePreloadedPuzzle`, the shared core called by the Worker message handler. They are not browser Worker-thread isolation or Android measurements. The 15×15 sample did not activate five-line reasoning and is not an active five-line worst-case measurement.

## Captured extracted-copy transcripts

Exact outputs from the focused clean benchmark extraction are retained under `benchmarks/run-logs/v1.17.0/final-extract-final-zip/`. The final frozen-archive manifest/test/syntax outputs are retained separately in the current execution artifacts. Earlier clean-copy results from intermediate archives are retained for traceability.

## Limitations

The aggregate `npm run bench:all` was not used as a release claim. Release-critical components were executed individually so each result and failure mode remained attributable. A grouped final-extraction command timeout and successful isolated retries are retained in the raw logs and not counted as an aggregate pass. Fixtures and randomized checks are bounded engineering evidence, not a universal proof. No human difficulty calibration, physical Android profiling or real browser Worker-thread test was performed.
