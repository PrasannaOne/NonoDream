# NonoDream v1.19.0 · Fresh archive retest

## Archive and integrity

- Release ZIP: `NonoDream-v1.19.0-Development.zip`.
- ZIP integrity test: passed (`unzip -tq`).
- Archive layout: project files are at the ZIP root, matching the v1.18.0 release layout.
- Root-level candidate extracted into `/mnt/data/nonodream_v119_final_fresh` for the grouped benchmark; the final frozen ZIP was extracted again into `/mnt/data/nonodream_v119_final_release_retest`.
- Internal SHA-256 manifest: **428/428 files verified** in both clean extractions.

## Fresh-extraction validation

- Final frozen ZIP extraction: `npm test` **188/188 passed**, zero failures; `npm run check` passed for all project `.js`, `.mjs` and service-worker scripts.
- On the clean root-level candidate extraction, `npm run test` also passed 188/188, `npm run check` passed, and `npm run bench:grouped-band`: 220 known-solution cases across 5×5–15×15; zero false contradictions; zero incorrect commitments; one case gained an additional committed cell; five candidate patterns removed; 29,536 grouped checks; 354 complete band-pair evaluations; 62 pairs skipped for budget.
- Fresh extracted benchmark timing: 199.64 ms total grouped-arm solver time; mean 0.91 ms/case; maximum 5.93 ms; 423.84 ms wall time. Runtime was Node v22.16.0 Linux/x64 only.

The technique remains rare in the random corpus. The targeted 11×11 and 15×15 fixtures show additional deductions, but pairwise joins are not full global CSP consistency. These samples are not formal proofs, and no browser Worker/Android or human-difficulty claim is made.

The final frozen archive, including this report and the regenerated manifest, was extracted after packaging and passed the full test suite and syntax check. The benchmark timing above comes from the immediately preceding clean root-level extraction of the same executable source; only release documentation and the manifest changed before the final freeze. The external `.sha256` sidecar records the final ZIP digest.
