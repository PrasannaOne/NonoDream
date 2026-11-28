# NonoDream v1.21.0 · reasoning-trace attribution audit

The benchmark uses a deterministic seeded corpus of 160 known-solution partial boards across 8×8–15×15. Each board reveals 6% of its solution cells and enables bounded three-, four-, five-line, paired-line and grouped-band reasoning. It is an instrumentation audit, not a human-difficulty study.

## Results

- Cases: 160
- Trace steps: 7,461
- Committed deductions: 19,572
- Maximum case latency: 44.496 ms in the recorded Node run; this is not a browser or Android performance claim.

| Technique | Trace events | Cases with repeated events |
|---|---:|---:|
| Three-line consistency | 48 | 4 |
| Four-line consistency | 8 | 0 |
| Five-line consistency | 2 | 0 |
| Paired-line consistency | 17 | 2 |
| Grouped-band consistency | 8 | 2 |

## Integrity checks

| Check | Failures |
|---|---:|
| False contradictions | 0 |
| Incorrect commitments | 0 |
| Forced-cell trace mismatches | 0 |
| Duplicate cell attributions | 0 |
| Pattern-removal attribution mismatches | 0 |
| Per-event work overcounts | 0 |

**Result: PASS, 0 audit failures.**

## What this establishes

Every committed deduction in the sample appears exactly once in the trace; every traced cell matches the known solution; per-technique candidate removals reconcile exactly with solver totals; and per-event work never exceeds the corresponding invocation total. The shared-domain technique-removal counters reconcile with `hybridDomainPrunings` without double-counting.

The nested-proof regression additionally verifies both sides of the attribution rule: a configured depth of two with zero nested probes is reported as depth one, while the dedicated 7×7 fixture reports depth two for branches that actually use nested proof work.

This finite deterministic sample is not formal verification of all possible puzzles, nor evidence of human-perceived difficulty calibration.
