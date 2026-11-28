# NonoDream v1.0.0 release notes · Nested Logic

## Summary

NonoDream v1.0.0 expands the deterministic reasoning engine with a bounded second layer of complete-line-pattern contradiction proof. This is an engine milestone, not a claim that the game is fully calibrated or ready for public production.

## What changed

### Nested line-pattern proof

At depth one, the solver tests a complete legal pattern for a row or column and removes it only if ordinary deterministic line propagation proves it impossible. At depth two, the solver may test a candidate pattern using a child solver that can itself use at most two additional line-pattern probes. The maximum recursion depth is two.

Every untested pattern remains viable. The solver commits a cell only when all remaining viable patterns agree on that cell. A tested assumption is never accepted as an answer. The adaptive generator grants depth one conservatively and grants depth two only after at least five line-pattern observations with high technique readiness and high overall mastery.

### Proof explanations

Proof traces retain child deduction sequences and bounded nested rejected-case summaries. A pattern-elimination step is recorded even if it does not immediately force a cell; such a step has zero committed cells and is explicitly marked `eliminationOnly`.

### Adaptive generation

Candidate selection still prioritises provisional logical reasoning score, solution-pattern novelty and then clue-rhythm novelty. Nested proof depth changes which reasoning paths can validate a candidate, but no diversity signal is allowed to override logical difficulty or reject a puzzle after validation.

## Verification

The release adds a hand-reviewed, exactly-one-solution 7×7 fixture that stalls with one line-pattern proof layer and solves with two. It also adds checks for Bayesian depth gating, invalid depth rejection, nested trace retention and an experienced-profile 15×15 generation path. Run `npm test`, `npm run check`, `npm run bench:nested` and `SAMPLES=3 npm run bench` from the project root.

Benchmark timings are machine-specific diagnostics. The nested-proof benchmark uses one targeted fixture and is not a general human difficulty study. Synthetic personas are not real player research.

## Versioning and compatibility

- Package: 1.0.0.
- Service-worker shell: v10.
- Progress storage: v6, unchanged because no progress schema fields were added.
- Existing saved journeys do not require migration.
- The entire project, tests, benchmarks and documentation ship in `NonoDream-v1.0.0-Development.zip`.

## Remaining work

The reasoning catalogue is not exhaustive. Difficulty scores and technique readiness remain provisional. Physical-device QA, human playtests, clue-variety validation and broader prior-art research remain open. Repository creation and deployment remain deferred.
