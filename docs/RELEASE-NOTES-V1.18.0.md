# NonoDream v1.18.0 · Shared Hybrid-Domain Propagation

## Highlights

NonoDream v1.18.0 improves how its existing logical reasoning stages cooperate. Three-line, four-line, five-line and paired-line consistency now share a single solver-invocation-scoped set of row and column candidate domains. Sound candidate eliminations survive across reasoning stages instead of being lost when the next stage rebuilds its own domains.

When a technique narrows domains without immediately forcing a cell, the solver carries those domains forward and reruns its reasoning ladder. Row and column consensus commits a cell only when every remaining pattern agrees. The domains only shrink, incomplete proof groups never prune candidates, and recursive hypothetical probes use isolated solver invocations.

## Demonstrated result

Two independently unique 8×8 fixtures from v1.16/v1.17 previously stalled under the three-/four-line path and were used to demonstrate five-line deductions. In v1.18, shared domains allow the combined three-/four-line path to solve both from a blank board with five-line work disabled. Each fixture was independently confirmed unique (2,449 DFS nodes). The historical v1.17 post-four-line-stall states remain stored so the row-primary and column-primary five-line proofs continue to be tested separately.

## Verification

- Automated regression suite: 179/179 passed.
- Syntax checks: passed.
- Hybrid-domain known-solution benchmark: 220/220, zero false contradictions and zero incorrect commitments.
- Independent exact uniqueness corpus: 126/126 completed.
- Existing proof-soundness corpus: 300/300 passed.
- Three-line and four-line randomized soundness: 220/220 each.
- Five-line randomized soundness: 220/220.
- Synthetic shared Worker-preload core: 12×12 and 15×15 each 8/8 successful batches, 40 candidates, zero failures.

See `benchmarks/RELEASE-BENCHMARKS-V1.18.0.md` and `benchmarks/FRESH-ARCHIVE-RETEST-V1.18.0.md` for exact measurements and archive verification.

## Compatibility

No player-facing setting, mode, onboarding choice or reasoning-technique posterior was added. Player-model schema 12 and progress key v6 are unchanged. Service-worker shell advances from v25 to v26. Existing save data remains compatible without migration.

## Limitations

The 220-case hybrid soundness corpus and targeted unique fixtures are finite evidence, not formal proof across every puzzle. Engine reasoning traces are not human difficulty. Node Worker-core harnesses are not browser Worker or Android measurements. Real-player calibration and physical-device QA remain outstanding.
