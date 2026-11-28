# NonoDream v1.8.0 clean-archive retest

**Archive:** `NonoDream-v1.8.0-Development.zip`  
**Environment:** Node.js v22.16.0 · linux/x64  
**Procedure:** extracted the complete ZIP into a new directory, verified every entry in `ARCHIVE-MANIFEST.sha256`, then ran the project commands from the extracted copy.

## Results

- Project files covered by manifest: 131.
- Manifest mismatches or missing files: 0.
- `npm test`: 124 passed, 0 failed.
- `npm run check`: passed.
- `npm run bench:all`: passed.
- The independent oracle again completed 60/60 cases with zero failures.
- The archive contains the complete project source, assets, tests, benchmarks, historical reports, release notes and handoff.

This is the clean-extraction verification. It is separate from the earlier development-directory test run. Node/Linux verification does not replace physical Android/browser QA.
