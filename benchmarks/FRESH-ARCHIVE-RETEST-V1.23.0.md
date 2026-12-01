# NonoDream v1.23.0 · Fresh Archive Retest

The release ZIP was extracted into a new directory and tested from that extracted copy.

- ZIP integrity: `unzip -t` passed.
- Internal SHA-256 manifest: all 453 listed file digests verified.
- Automated tests: 199/199 passed.
- JavaScript and `.mjs` syntax checks: passed.
- `npm run bench:worker-profile`: five generation cases solved and evaluated the requested candidate counts; active-job cancellation completed in 1.22 ms with no late result.
- Fresh-extraction profile transcript: `benchmarks/run-logs/v1.23.0/fresh-extraction-worker-profile.json`.

The Node Worker-thread profile does not establish browser Worker or Android performance. Those measurements remain open.
