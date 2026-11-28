# NonoDream v1.18.0 · Fresh archive retest

## Clean extraction

The v1.18.0 release candidate ZIP was extracted into a new, empty directory. The internal `ARCHIVE-MANIFEST.sha256` was checked before running commands.

- Pre-report candidate manifest: **406/406 files verified**.
- `npm test`: **179/179 passed**, zero failures.
- `npm run check`: passed for all `.js`, `.mjs` and service-worker scripts.

## Benchmarks from the extracted copy

| Command | Result |
|---|---|
| `npm run bench:hybrid` | 220 cases; 159 solved, 61 safely stalled; zero false contradictions; zero wrong commitments; 617 shared-domain prunings; 769 board-filter removals; nine propagation rounds. Fresh-run solver time 462.59 ms; max case 27.56 ms. |
| `npm run bench:five-line` | Both exact-unique 8×8 fixtures solved through shared three-/four-line propagation with five-line checks set to zero; isolated row/column five-line proofs still force two cells each; 220 randomized known-solution cases had zero false contradictions and zero wrong deductions. |
| `npm run bench:oracle` | 126/126 exact cases completed; zero failures; 805,865 DFS nodes total; maximum case 315,063 nodes. |
| `npm run bench:soundness` | 300/300 known-valid partial boards; zero false contradictions and zero wrong commitments. |
| `npm run bench:three-line` | 220 cases; zero false contradictions and zero wrong deductions. |
| `npm run bench:four-line` | 220 cases; zero false contradictions and zero wrong deductions; targeted fixture and axis checks passed. |

### Extracted Worker-preload shared-core stress

These runs call the shared preload core from Node under a synthetic fully-ready local profile. They are not browser Worker-thread or Android measurements.

| Grid | Batches / candidates | Failures | Five-line active candidates | Checks | Median | P90 / max | Max transient heap | Max retained heap delta | Max RSS delta |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 12×12 | 8 / 40 | 0 | 1 | 49,858 | 333.78 ms | 559.04 ms | 13,904.69 KiB | 399.47 KiB | 38,720 KiB |
| 15×15 | 8 / 40 | 0 | 0 | 0 | 615.49 ms | 2,237.93 ms | 19,283.45 KiB | 352.28 KiB | 39,592 KiB |

The 12×12 active candidate used nearly the entire configured budget but removed zero patterns. The 15×15 sample did not activate five-line reasoning. This is a measurement of candidate work and latency, not a useful-pruning rate or a worst-case active 15×15 proof.

## Final frozen archive verification

After this report and the fresh-run transcripts were included, the manifest was regenerated and the final ZIP was rebuilt. That exact final archive was extracted into a second new directory and passed:

- `zip -T`: passed.
- External SHA-256 sidecar: generated and independently matched with `sha256sum -c`.
- Internal manifest: **418/418 files verified**.
- `npm test`: **179/179 passed**, zero failures.
- `npm run check`: passed for all `.js`, `.mjs` and service-worker scripts.
- Fresh final-extraction `bench:hybrid`: 220 cases; 159 solved, 61 safely stalled; zero false contradictions and zero wrong commitments; 387.86 ms total solver time and 20.99 ms maximum case (fresh Node run-to-run timings vary).
- Fresh final-extraction `bench:five-line`: both exact-unique fixtures and isolated row/column proofs passed; randomized 220-case soundness passed.
- Fresh final-extraction `bench:oracle`: 126/126 completed, zero failures; 805,865 DFS nodes total and 19.66 ms production-solver time.

The last measured clean extraction of the frozen runtime source recorded the timings above; the final packaging pass changed only this report text and its manifest hash, not code or tests. The exact final ZIP was then re-extracted again for the 418-file manifest, 179/179 test and syntax gates. Raw development and clean-extraction transcripts are retained under `benchmarks/run-logs/v1.18.0/`.
