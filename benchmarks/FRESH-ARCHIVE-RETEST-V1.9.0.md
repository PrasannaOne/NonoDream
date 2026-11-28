# NonoDream v1.9.0 fresh-archive retest

**Archive:** `NonoDream-v1.9.0-Development.zip`  
**Environment:** Node v22.16.0 · Linux x64

The complete ZIP was extracted into a new empty directory. The first assembled archive contained 142 manifest-tracked project files (154 ZIP entries including directories and the manifest). Every manifest checksum verified.

## Fresh extraction results

- Automated regression suite: **127/127 passed**.
- JavaScript syntax check: passed.
- Complete `npm run bench:all`: passed.
- Independent oracle rerun: **96/96 passed**, 47,207 DFS nodes, 282.96 ms oracle time, 16.78 ms maximum case, 10.74 ms production solver time.
- Full benchmark suite retained all earlier gates: 6/6 reasoning fixtures, 55/55 reference corpus, 132/132 solution-diversity generation, 99/99 clue-diversity selections, 7/7 synthetic progression assertions and 440/440 calibration records.

The release archive was then repackaged to include this retest report and the final archive was extracted and retested again before delivery. The final package's SHA-256 is supplied beside the ZIP.

## Limits

These are deterministic development-host checks, not physical Android measurements or real-player studies. Independent exact-oracle coverage remains bounded to 5×5–10×10; 11×11–15×15 still require future independent verification. Human-perceived difficulty calibration remains outstanding.
