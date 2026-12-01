# v1.18.0 reproducible run logs

These are the exact terminal outputs captured for release-critical checks and benchmarks on Node v22.16.0 Linux/x64.

| Log | Command |
|---|---|
| `npm-test-final.log` | `npm test` (179/179) |
| `npm-check-final.log` | `npm run check` |
| `bench-hybrid.log` | `npm run bench:hybrid` (220 cases) |
| `bench-five-line.log` | `npm run bench:five-line` |
| `bench-oracle.log` | `npm run bench:oracle` (126 exact cases) |
| `bench-soundness.log` | `npm run bench:soundness` (300 known-valid cases) |
| `bench-three-line.log` | `npm run bench:three-line` |
| `bench-four-line.log` | `npm run bench:four-line` |
| `bench-generation.log` | `npm run bench` (three samples per profile and size) |
| `bench-expert-pool-smoke.log` | `npm run bench:expert-pool:smoke` |
| `bench-15x15-stress.log` | `npm run bench:stress` (8 runs) |
| `bench-worker-12x12.log` | `GRID_SIZE=12 SAMPLES=8 node --expose-gc benchmarks/five-line-worker-stress-benchmark.js` |
| `bench-worker-15x15.log` | `GRID_SIZE=15 SAMPLES=8 node --expose-gc benchmarks/five-line-worker-stress-benchmark.js` |

The Worker-preload stress harness calls the shared preload core from Node; it is not a browser Worker-thread or Android measurement. No `npm run bench:all` pass is claimed; its full chain can exceed the execution environment limit, so components are run independently.

The `fresh-*` transcripts are from the first clean extraction of the release candidate ZIP. They are retained alongside development-directory logs to make extraction-vs-working-tree provenance visible.
