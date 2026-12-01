# NonoDream v1.15.0 · fresh archive retest

**Date:** 2026-11-23  
**Runtime:** Node v22.16.0 · linux/x64

The v1.15.0 project was exported as a single ZIP, extracted into a new directory and tested from that extracted copy. Two packaging passes were performed because the fresh-extraction report and captured transcripts are themselves part of the complete release.

## Pre-report clean extraction

The initial clean archive contained 280 project files in its internal SHA-256 manifest. All **280/280** entries verified before tests started. The extracted copy then passed:

- Automated tests: **158/158**.
- JavaScript syntax checks.
- Four-line benchmark: 220/220 randomized known-solution partial boards; zero false contradictions and zero wrong deductions.
- Independent exact oracle: 126/126 completed, zero failures and no node-budget exhaustion.
- Existing proof-soundness corpus: 300/300, zero false contradictions and zero incorrect commitments.
- Three-line benchmark: 220/220, zero false contradictions and zero wrong deductions; named fixture solved, forcing 13 cells.
- Expert candidate-pool smoke: 4/4 selected puzzles in each arm; all six distinct fingerprints independently confirmed unique.
- 15×15 stress: 8/8 successful runs, 24 candidates validated and zero candidate failures. Median 275.97 ms, P90/max 877.01 ms. Maximum observed heap-used increase 10,688.6 KiB, post-GC retained-heap delta 261.8 KiB and RSS delta 26,804 KiB.

## Final release ZIP retest

After including the fresh-extraction report and captured run logs, the final ZIP was extracted again into a separate clean directory. The final archive contained **290 internal manifest entries**, and all **290/290** hashes verified. The final extracted copy then passed:

- Automated tests: **158/158**.
- JavaScript syntax checks: **passed**.
- Four-line v2 benchmark: **220/220** randomized known-solution partial boards, zero false contradictions and zero wrong deductions. Column-primary-only proof, multi-cycle propagation and all seven budget cases passed.
- Independent exact oracle: **126/126** completed, zero failures and no budget exhaustion.
- Existing proof-soundness corpus: **300/300** passed, zero false contradictions and zero wrong commitments.

The final retest ran on the exact packaged source and documentation. The earlier pre-report clean extraction additionally ran three-line, expert-pool smoke and 15×15 stress benchmarks; their transcripts are retained under `benchmarks/run-logs/v1.15.0/`.

## Scope and limitations

These bounded checks are not a formal proof of every clue set or solver path. Node/Linux timing and memory are not Android/browser performance guarantees. The stress-selected candidates did not activate four-line pruning, so the stress figures are not a direct worst-case measurement of an active 50,000-check four-line proof. No real-player playtest or human-difficulty calibration was performed.
