# v1.17.0 raw run logs

All logs in this directory were generated from the v1.17.0 working tree on Node v22.16.0 Linux/x64.

| File | Command / purpose |
|---|---|
| `test-run.txt` | `npm test` — final 174/174 test output. |
| `check-run.txt` | `npm run check` — all JavaScript and service-worker syntax checks. |
| `five-line-benchmark.txt` | `npm run bench:five-line` — both exact fixtures, budget sweep and 220 known-solution partial-board cases. |
| `independent-oracle.txt` | `npm run bench:oracle` — 126 exact uniqueness/differential cases across 5×5–15×15. |
| `proof-soundness.txt` | `npm run bench:soundness` — 300 known-solution soundness cases. |
| `three-line.txt` | `npm run bench:three-line` — 220 known-solution checks. |
| `four-line.txt` | `npm run bench:four-line` — 220 randomized checks, axis fixture and budget sweep. |
| `expert-pool-smoke.txt` | `npm run bench:expert-pool:smoke` — four paired seeds per candidate-pool arm. |
| `worker-core-12x12.json` | `node --expose-gc benchmarks/five-line-worker-stress-benchmark.js` — eight fully-ready 12×12 batches. |
| `worker-core-15x15.json` | `GRID_SIZE=15 SAMPLES=8 node --expose-gc benchmarks/five-line-worker-stress-benchmark.js` — eight fully-ready 15×15 batches. |
| `active-12x12-exact-verification.json` | `node benchmarks/verify-active-five-line-worker-candidate.mjs` — deterministic reproduction plus independent exact uniqueness. |

The `*-npm.txt` files retain the npm-script invocations including npm's command preamble. The pure JSON files contain only machine-readable benchmark output. These process measurements use the shared preload core, not actual browser Worker-thread isolation or Android hardware.

The `fresh-*` files are the same focused commands rerun from a clean extraction of the release ZIP. They are copied into the source archive so the release includes both development-directory and extracted-copy evidence.

- `final-extract/`: transcripts from the last packaged ZIP extraction. The initial grouped four-line command timed out; the isolated four-line and expert-pool retry transcripts show successful completion. All other listed final-extract commands completed in the extracted copy.
