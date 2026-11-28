# NonoDream v1.5.0 automated test run

- Date: 2026-11-22
- Runtime: Node.js v22.16.0
- Command: `npm test`
- Result: **113/113 passed**
- Syntax: `npm run check` passed

## Syntax-check output

```text
> nonodream@1.5.0 check
> find web-port tests benchmarks simulations -name '*.js' -print0 | xargs -0 -n1 node --check && node --check service-worker.js
```

## Full Node.js test output

```text
> nonodream@1.5.0 test
> node --test tests/*.test.js

TAP version 13
# Subtest: foreground timer accumulates only active intervals across background pauses
ok 1 - foreground timer accumulates only active intervals across background pauses
  ---
  duration_ms: 1.258335
  type: 'test'
  ...
# Subtest: foreground timer never subtracts time if a monotonic reading regresses
ok 2 - foreground timer never subtracts time if a monotonic reading regresses
  ---
  duration_ms: 0.333281
  type: 'test'
  ...
# Subtest: old wall-clock startedAtMs is never interpreted as active play duration
ok 3 - old wall-clock startedAtMs is never interpreted as active play duration
  ---
  duration_ms: 0.231445
  type: 'test'
  ...
# Subtest: active elapsed time is bounded and safely migrated in progress snapshots
ok 4 - active elapsed time is bounded and safely migrated in progress snapshots
  ---
  duration_ms: 1.390018
  type: 'test'
  ...
# Subtest: cross and fill behaviour is retained as separate player evidence
ok 5 - cross and fill behaviour is retained as separate player evidence
  ---
  duration_ms: 0.687321
  type: 'test'
  ...
# Subtest: recent player outcomes preserve fill, cross and completed-line telemetry
ok 6 - recent player outcomes preserve fill, cross and completed-line telemetry
  ---
  duration_ms: 1.802272
  type: 'test'
  ...
# Subtest: target difficulty percentile rises with Bayesian mastery
ok 7 - target difficulty percentile rises with Bayesian mastery
  ---
  duration_ms: 2.898591
  type: 'test'
  ...
# Subtest: candidate ranking selects a lower or higher reasoning score by target percentile
ok 8 - candidate ranking selects a lower or higher reasoning score by target percentile
  ---
  duration_ms: 0.62524
  type: 'test'
  ...
# Subtest: clue-rhythm novelty breaks ties only after equal reasoning and solution novelty
ok 9 - clue-rhythm novelty breaks ties only after equal reasoning and solution novelty
  ---
  duration_ms: 0.366202
  type: 'test'
  ...
# Subtest: generation reasoning budgets grow conservatively with Bayesian mastery
ok 10 - generation reasoning budgets grow conservatively with Bayesian mastery
  ---
  duration_ms: 0.558201
  type: 'test'
  ...
# Subtest: experienced Bayesian profile can unlock bounded nested line-pattern generation
ok 11 - experienced Bayesian profile can unlock bounded nested line-pattern generation
  ---
  duration_ms: 210.958082
  type: 'test'
  ...
# Subtest: adaptive generation rejects unsupported nested proof depth
ok 12 - adaptive generation rejects unsupported nested proof depth
  ---
  duration_ms: 0.797817
  type: 'test'
  ...
# Subtest: adaptive generator evaluates and selects a validated 15x15 candidate batch
ok 13 - adaptive generator evaluates and selects a validated 15x15 candidate batch
  ---
  duration_ms: 836.693483
  type: 'test'
  ...
# Subtest: adaptive generation rejects invalid reasoning budgets instead of silently changing them
ok 14 - adaptive generation rejects invalid reasoning budgets instead of silently changing them
  ---
  duration_ms: 0.317815
  type: 'test'
  ...
# Subtest: advanced reasoning budgets require their own Bayesian skill exposure after the first sampling puzzle
ok 15 - advanced reasoning budgets require their own Bayesian skill exposure after the first sampling puzzle
  ---
  duration_ms: 0.8577
  type: 'test'
  ...
# Subtest: adaptive generation validates every supported grid size from 5x5 through 15x15
ok 16 - adaptive generation validates every supported grid size from 5x5 through 15x15
  ---
  duration_ms: 107.821641
  type: 'test'
  ...
# Subtest: human difficulty ratings adjust candidate choice without overriding the mastery prior
ok 17 - human difficulty ratings adjust candidate choice without overriding the mastery prior
  ---
  duration_ms: 0.464269
  type: 'test'
  ...
# Subtest: adaptive generation reports and applies optional human difficulty feedback
ok 18 - adaptive generation reports and applies optional human difficulty feedback
  ---
  duration_ms: 3.807041
  type: 'test'
  ...
# Subtest: clean active-time pace moves fast players to harder candidates sooner, but about-right feedback holds challenge
ok 19 - clean active-time pace moves fast players to harder candidates sooner, but about-right feedback holds challenge
  ---
  duration_ms: 0.164358
  type: 'test'
  ...
# Subtest: preload identity is pinned to the Bayesian-selected grid size
ok 20 - preload identity is pinned to the Bayesian-selected grid size
  ---
  duration_ms: 2.92393
  type: 'test'
  ...
# Subtest: worker-side generator honours the requested adaptive size
ok 21 - worker-side generator honours the requested adaptive size
  ---
  duration_ms: 221.741549
  type: 'test'
  ...
# Subtest: preloader retains the selected puzzle analysis and candidate metadata
ok 22 - preloader retains the selected puzzle analysis and candidate metadata
  ---
  duration_ms: 6.545597
  type: 'test'
  ...
# Subtest: solution-pattern history is part of preload identity and is passed to the worker generator
ok 23 - solution-pattern history is part of preload identity and is passed to the worker generator
  ---
  duration_ms: 3.165558
  type: 'test'
  ...
# Subtest: clue-pattern history changes preload identity independently of solution-pattern history
ok 24 - clue-pattern history changes preload identity independently of solution-pattern history
  ---
  duration_ms: 0.29147
  type: 'test'
  ...
# Subtest: difficulty feedback is part of preload identity and reaches worker generation
ok 25 - difficulty feedback is part of preload identity and reaches worker generation
  ---
  duration_ms: 7.272274
  type: 'test'
  ...
# Subtest: pace signal is included in preload identity and reaches worker difficulty selection
ok 26 - pace signal is included in preload identity and reaches worker difficulty selection
  ---
  duration_ms: 8.645163
  type: 'test'
  ...
# Subtest: fast accurate expert fast-tracks across several grid sizes
ok 27 - fast accurate expert fast-tracks across several grid sizes
  ---
  duration_ms: 4.006062
  type: 'test'
  ...
# Subtest: slow but accurate players progress steadily and are never penalised for time
ok 28 - slow but accurate players progress steadily and are never penalised for time
  ---
  duration_ms: 0.62596
  type: 'test'
  ...
# Subtest: fast but inaccurate play does not unlock the fast lane
ok 29 - fast but inaccurate play does not unlock the fast lane
  ---
  duration_ms: 0.730217
  type: 'test'
  ...
# Subtest: multi-size fast lane requires measured fill and cross accuracy, not speed and global evidence alone
ok 30 - multi-size fast lane requires measured fill and cross accuracy, not speed and global evidence alone
  ---
  duration_ms: 0.790299
  type: 'test'
  ...
# Subtest: legacy fast outcomes without fill/cross accuracy remain on steady progression
ok 31 - legacy fast outcomes without fill/cross accuracy remain on steady progression
  ---
  duration_ms: 1.358808
  type: 'test'
  ...
# Subtest: missing time data never creates a speed bonus or a time penalty
ok 32 - missing time data never creates a speed bonus or a time penalty
  ---
  duration_ms: 0.235279
  type: 'test'
  ...
# Subtest: one about-right rating establishes a remembered soft comfortable-size preference
ok 33 - one about-right rating establishes a remembered soft comfortable-size preference
  ---
  duration_ms: 0.729542
  type: 'test'
  ...
# Subtest: comfortable-size preference is released by a too-easy rating
ok 34 - comfortable-size preference is released by a too-easy rating
  ---
  duration_ms: 0.764697
  type: 'test'
  ...
# Subtest: repeated difficult outcomes hold grid size instead of bouncing players backwards
ok 35 - repeated difficult outcomes hold grid size instead of bouncing players backwards
  ---
  duration_ms: 0.496925
  type: 'test'
  ...
# Subtest: a struggling player graduates one grid size after three completed boards at the same size
ok 36 - a struggling player graduates one grid size after three completed boards at the same size
  ---
  duration_ms: 0.633185
  type: 'test'
  ...
# Subtest: progression never exceeds supported grid bounds
ok 37 - progression never exceeds supported grid bounds
  ---
  duration_ms: 0.311703
  type: 'test'
  ...
# Subtest: new player starts with a conservative prior and 5x5 grid
ok 38 - new player starts with a conservative prior and 5x5 grid
  ---
  duration_ms: 2.531448
  type: 'test'
  ...
# Subtest: incomplete puzzles do not count as failures
ok 39 - incomplete puzzles do not count as failures
  ---
  duration_ms: 0.572359
  type: 'test'
  ...
# Subtest: clean completions increase mastery evidence
ok 40 - clean completions increase mastery evidence
  ---
  duration_ms: 1.064551
  type: 'test'
  ...
# Subtest: hints and mistakes reduce the strength of success evidence
ok 41 - hints and mistakes reduce the strength of success evidence
  ---
  duration_ms: 0.577322
  type: 'test'
  ...
# Subtest: slow or untimed clean play progresses steadily and remains inside supported grid bounds
ok 42 - slow or untimed clean play progresses steadily and remains inside supported grid bounds
  ---
  duration_ms: 18.878288
  type: 'test'
  ...
# Subtest: malformed player models are normalised safely
ok 43 - malformed player models are normalised safely
  ---
  duration_ms: 0.176017
  type: 'test'
  ...
# Subtest: completion evidence is normalised for grid area and action volume
ok 44 - completion evidence is normalised for grid area and action volume
  ---
  duration_ms: 0.171786
  type: 'test'
  ...
# Subtest: elapsed time is retained for future calibration but does not penalise slower players
ok 45 - elapsed time is retained for future calibration but does not penalise slower players
  ---
  duration_ms: 0.754496
  type: 'test'
  ...
# Subtest: optional difficulty feedback is stored locally, bounded, and replaceable for the same puzzle
ok 46 - optional difficulty feedback is stored locally, bounded, and replaceable for the same puzzle
  ---
  duration_ms: 0.858231
  type: 'test'
  ...
# Subtest: old player-model saves migrate without losing Bayesian evidence and start with empty ratings
ok 47 - old player-model saves migrate without losing Bayesian evidence and start with empty ratings
  ---
  duration_ms: 0.868665
  type: 'test'
  ...
# Subtest: difficulty feedback is bounded, recent-weighted, and independent of grid-size mastery
ok 48 - difficulty feedback is bounded, recent-weighted, and independent of grid-size mastery
  ---
  duration_ms: 0.392487
  type: 'test'
  ...
# Subtest: repeated human difficulty feedback gently nudges grid size by one step
ok 49 - repeated human difficulty feedback gently nudges grid size by one step
  ---
  duration_ms: 0.427412
  type: 'test'
  ...
# Subtest: difficulty feedback grid nudges respect the 5x5 and 15x15 boundaries
ok 50 - difficulty feedback grid nudges respect the 5x5 and 15x15 boundaries
  ---
  duration_ms: 0.466521
  type: 'test'
  ...
# Subtest: mixed difficulty ratings do not force a grid-size nudge
ok 51 - mixed difficulty ratings do not force a grid-size nudge
  ---
  duration_ms: 0.211118
  type: 'test'
  ...
# Subtest: malformed difficulty-feedback records are dropped during model normalisation
ok 52 - malformed difficulty-feedback records are dropped during model normalisation
  ---
  duration_ms: 0.256127
  type: 'test'
  ...
# Subtest: schema-4 feedback saves migrate to schema 7 without losing ratings or Bayesian evidence
ok 53 - schema-4 feedback saves migrate to schema 7 without losing ratings or Bayesian evidence
  ---
  duration_ms: 0.130444
  type: 'test'
  ...
# Subtest: repeated ratings create a one-shot grid adjustment that can be consumed
ok 54 - repeated ratings create a one-shot grid adjustment that can be consumed
  ---
  duration_ms: 0.321427
  type: 'test'
  ...
# Subtest: clue signatures are valid, compact and expose a fixed normalised feature vector
ok 55 - clue signatures are valid, compact and expose a fixed normalised feature vector
  ---
  duration_ms: 10.02499
  type: 'test'
  ...
# Subtest: clue rhythm is invariant under rotation and row/column transpose
ok 56 - clue rhythm is invariant under rotation and row/column transpose
  ---
  duration_ms: 0.580814
  type: 'test'
  ...
# Subtest: clue novelty compares different supported grid sizes using normalised clue structure
ok 57 - clue novelty compares different supported grid sizes using normalised clue structure
  ---
  duration_ms: 1.760173
  type: 'test'
  ...
# Subtest: clue history rejects malformed signatures, de-duplicates and remains bounded
ok 58 - clue history rejects malformed signatures, de-duplicates and remains bounded
  ---
  duration_ms: 8.039049
  type: 'test'
  ...
# Subtest: hand-reviewed human-reasoning benchmark fixtures stay unique, clue-consistent and deduction-solvable
ok 59 - hand-reviewed human-reasoning benchmark fixtures stay unique, clue-consistent and deduction-solvable
  ---
  duration_ms: 14.584438
  type: 'test'
  ...
# Subtest: single-cell contradiction proof retains the line-deduction trail and final conflict
ok 60 - single-cell contradiction proof retains the line-deduction trail and final conflict
  ---
  duration_ms: 0.96377
  type: 'test'
  ...
# Subtest: two-cell proof preserves why each rejected combination failed
ok 61 - two-cell proof preserves why each rejected combination failed
  ---
  duration_ms: 0.539366
  type: 'test'
  ...
# Subtest: line-pattern proof rejects only contradicted complete arrangements
ok 62 - line-pattern proof rejects only contradicted complete arrangements
  ---
  duration_ms: 0.765065
  type: 'test'
  ...
# Subtest: nested line-pattern proof solves a unique puzzle that stalls with one proof layer
ok 63 - nested line-pattern proof solves a unique puzzle that stalls with one proof layer
  ---
  duration_ms: 7.999616
  type: 'test'
  ...
# Subtest: paired-line consistency solves a unique puzzle that ordinary line deductions cannot finish
ok 64 - paired-line consistency solves a unique puzzle that ordinary line deductions cannot finish
  ---
  duration_ms: 0.73383
  type: 'test'
  ...
# Subtest: old Nonogram workspace is migrated into the NonoDream save key
ok 65 - old Nonogram workspace is migrated into the NonoDream save key
  ---
  duration_ms: 2.434545
  type: 'test'
  ...
# Subtest: paired-line check budgets are strict and partial work never becomes a false deduction
ok 66 - paired-line check budgets are strict and partial work never becomes a false deduction
  ---
  duration_ms: 3.517429
  type: 'test'
  ...
# Subtest: paired-line proof is repeatable and respects the configured probe ceiling
ok 67 - paired-line proof is repeatable and respects the configured probe ceiling
  ---
  duration_ms: 1.560962
  type: 'test'
  ...
# Subtest: bounded paired-line propagation never contradicts or solves a different seeded solution
ok 68 - bounded paired-line propagation never contradicts or solves a different seeded solution
  ---
  duration_ms: 77.427112
  type: 'test'
  ...
# Subtest: legacy global-only Bayesian saves migrate without losing evidence
ok 69 - legacy global-only Bayesian saves migrate without losing evidence
  ---
  duration_ms: 1.47405
  type: 'test'
  ...
# Subtest: technique readiness updates only for techniques exposed by completed puzzles
ok 70 - technique readiness updates only for techniques exposed by completed puzzles
  ---
  duration_ms: 1.802431
  type: 'test'
  ...
# Subtest: paired-line readiness receives evidence only when paired-line consistency appears in a solved puzzle trace
ok 71 - paired-line readiness receives evidence only when paired-line consistency appears in a solved puzzle trace
  ---
  duration_ms: 0.466675
  type: 'test'
  ...
# Subtest: assisted completion gives weaker technique evidence than a clean completion
ok 72 - assisted completion gives weaker technique evidence than a clean completion
  ---
  duration_ms: 0.917406
  type: 'test'
  ...
# Subtest: unseen advanced skills do not drag down a beginner cold start
ok 73 - unseen advanced skills do not drag down a beginner cold start
  ---
  duration_ms: 0.502703
  type: 'test'
  ...
# Subtest: adaptive mastery responds to technique evidence and the controller remains gradual
ok 74 - adaptive mastery responds to technique evidence and the controller remains gradual
  ---
  duration_ms: 25.718567
  type: 'test'
  ...
# Subtest: a struggling player does not move backwards and can graduate slowly after repeated completions
ok 75 - a struggling player does not move backwards and can graduate slowly after repeated completions
  ---
  duration_ms: 0.848115
  type: 'test'
  ...
# Subtest: progress accepts 15x15 snapshots and retains action counters
ok 76 - progress accepts 15x15 snapshots and retains action counters
  ---
  duration_ms: 2.712437
  type: 'test'
  ...
# Subtest: full game reset clears canonical and legacy progress but preserves the separate theme preference
ok 77 - full game reset clears canonical and legacy progress but preserves the separate theme preference
  ---
  duration_ms: 1.239387
  type: 'test'
  ...
# Subtest: completed journeys persist a bounded solution-pattern history and old saves migrate empty
ok 78 - completed journeys persist a bounded solution-pattern history and old saves migrate empty
  ---
  duration_ms: 31.043717
  type: 'test'
  ...
# Subtest: clue-pattern history migrates empty and remains bounded in progress saves
ok 79 - clue-pattern history migrates empty and remains bounded in progress saves
  ---
  duration_ms: 1.03652
  type: 'test'
  ...
# Subtest: v0.8 canonical save migrates into v0.9 while preserving journey progress and adding an empty clue history
ok 80 - v0.8 canonical save migrates into v0.9 while preserving journey progress and adding an empty clue history
  ---
  duration_ms: 0.363984
  type: 'test'
  ...
# Subtest: legacy v0.8 standalone progress is migrated into the current game profile without losing progress
ok 81 - legacy v0.8 standalone progress is migrated into the current game profile without losing progress
  ---
  duration_ms: 0.751975
  type: 'test'
  ...
# Subtest: solution-pattern signature is invariant under all rotations and reflections
ok 82 - solution-pattern signature is invariant under all rotations and reflections
  ---
  duration_ms: 4.292803
  type: 'test'
  ...
# Subtest: solution-pattern signatures are validated and canonical histories are bounded
ok 83 - solution-pattern signatures are validated and canonical histories are bounded
  ---
  duration_ms: 4.706435
  type: 'test'
  ...
# Subtest: exact rotated or reflected solution grids are rejected even on small grids
ok 84 - exact rotated or reflected solution grids are rejected even on small grids
  ---
  duration_ms: 0.615676
  type: 'test'
  ...
# Subtest: very close solution patterns are rejected on larger grids but small-grid novelty remains permissive
ok 85 - very close solution patterns are rejected on larger grids but small-grid novelty remains permissive
  ---
  duration_ms: 1.301894
  type: 'test'
  ...
# Subtest: solution-pattern comparison ignores different grid dimensions
ok 86 - solution-pattern comparison ignores different grid dimensions
  ---
  duration_ms: 0.478982
  type: 'test'
  ...
# Subtest: adaptive candidate batches avoid exact symmetry repeats and report pattern novelty
ok 87 - adaptive candidate batches avoid exact symmetry repeats and report pattern novelty
  ---
  duration_ms: 42.810248
  type: 'test'
  ...
# Subtest: generator rejects a previously seen seeded solution before expensive validation
ok 88 - generator rejects a previously seen seeded solution before expensive validation
  ---
  duration_ms: 11.104767
  type: 'test'
  ...
# Subtest: saved seeded puzzles can still be reconstructed even when their own solution-pattern signature is in history
ok 89 - saved seeded puzzles can still be reconstructed even when their own solution-pattern signature is in history
  ---
  duration_ms: 2.285693
  type: 'test'
  ...
# Subtest: solution validator accepts 15x15 and rejects 16x16
ok 90 - solution validator accepts 15x15 and rejects 16x16
  ---
  duration_ms: 2.469186
  type: 'test'
  ...
# Subtest: solver emits named human-logic traces without changing its solving result
ok 91 - solver emits named human-logic traces without changing its solving result
  ---
  duration_ms: 5.850251
  type: 'test'
  ...
# Subtest: difficulty analyser exposes its provisional deterministic solver scope
ok 92 - difficulty analyser exposes its provisional deterministic solver scope
  ---
  duration_ms: 1.407205
  type: 'test'
  ...
# Subtest: single-cell contradiction proof solves a unique puzzle that basic line logic stalls on
ok 93 - single-cell contradiction proof solves a unique puzzle that basic line logic stalls on
  ---
  duration_ms: 7.290169
  type: 'test'
  ...
# Subtest: two-cell forcing proves shared values only after checking all four combinations
ok 94 - two-cell forcing proves shared values only after checking all four combinations
  ---
  duration_ms: 4.462883
  type: 'test'
  ...
# Subtest: adaptive generator can create a 15x15 unique, human-logic-solvable puzzle
ok 95 - adaptive generator can create a 15x15 unique, human-logic-solvable puzzle
  ---
  duration_ms: 276.373785
  type: 'test'
  ...
# Subtest: complete candidate boards that violate a row clue are rejected as contradictions
ok 96 - complete candidate boards that violate a row clue are rejected as contradictions
  ---
  duration_ms: 0.31045
  type: 'test'
  ...
# Subtest: seeded puzzles across the supported range preserve clue, uniqueness, solver and replay invariants
ok 97 - seeded puzzles across the supported range preserve clue, uniqueness, solver and replay invariants
  ---
  duration_ms: 121.149261
  type: 'test'
  ...
# Subtest: every advertised human technique is implemented and modelled
ok 98 - every advertised human technique is implemented and modelled
  ---
  duration_ms: 12.563984
  type: 'test'
  ...
# Subtest: v1.3 deterministic reference corpus covers all eleven square sizes
ok 99 - v1.3 deterministic reference corpus covers all eleven square sizes
  ---
  duration_ms: 0.85589
  type: 'test'
  ...
# Subtest: all 55 reference puzzles remain clue-consistent, unique and solvable under recorded human-logic budgets
ok 100 - all 55 reference puzzles remain clue-consistent, unique and solvable under recorded human-logic budgets
  ---
  duration_ms: 85.728089
  type: 'test'
  ...
# Subtest: offline app shell includes the new adaptive generator module
ok 101 - offline app shell includes the new adaptive generator module
  ---
  duration_ms: 5.762086
  type: 'test'
  ...
# Subtest: manifest icon paths resolve to packaged NonoDream icons
ok 102 - manifest icon paths resolve to packaged NonoDream icons
  ---
  duration_ms: 3.923004
  type: 'test'
  ...
# Subtest: game entrypoint imports the production adaptive generator
ok 103 - game entrypoint imports the production adaptive generator
  ---
  duration_ms: 1.003419
  type: 'test'
  ...
# Subtest: every offline app-shell asset exists in the packaged project
ok 104 - every offline app-shell asset exists in the packaged project
  ---
  duration_ms: 9.059311
  type: 'test'
  ...
# Subtest: settings explain the local adaptive profile and expose separate learning-only and full-game resets
ok 105 - settings explain the local adaptive profile and expose separate learning-only and full-game resets
  ---
  duration_ms: 1.541422
  type: 'test'
  ...
# Subtest: release metadata and project decisions match the v1.3.0 product contract
ok 106 - release metadata and project decisions match the v1.3.0 product contract
  ---
  duration_ms: 20.825839
  type: 'test'
  ...
# Subtest: active-time and interaction telemetry are wired into gameplay and persistence
ok 107 - active-time and interaction telemetry are wired into gameplay and persistence
  ---
  duration_ms: 1.764793
  type: 'test'
  ...
# Subtest: v1.4 historical release documentation remains complete
ok 108 - v1.4 historical release documentation remains complete
  ---
  duration_ms: 1.780044
  type: 'test'
  ...
# Subtest: v1.5 adaptive progression uses clean pace acceleration and comfortable grid feedback
ok 109 - v1.5 adaptive progression uses clean pace acceleration and comfortable grid feedback
  ---
  duration_ms: 2.163721
  type: 'test'
  ...
# Subtest: v1.5 release metadata and fast-lane progression benchmark are packaged
ok 110 - v1.5 release metadata and fast-lane progression benchmark are packaged
  ---
  duration_ms: 4.723292
  type: 'test'
  ...
# Subtest: 15x15 board fits the available layout box across representative screen sizes
ok 111 - 15x15 board fits the available layout box across representative screen sizes
  ---
  duration_ms: 0.894185
  type: 'test'
  ...
# Subtest: responsive shell defines safe-area, compact-landscape and reduced-motion support
ok 112 - responsive shell defines safe-area, compact-landscape and reduced-motion support
  ---
  duration_ms: 5.377663
  type: 'test'
  ...
# Subtest: board gestures preserve the intended native-app feel without browser pinch zoom
ok 113 - board gestures preserve the intended native-app feel without browser pinch zoom
  ---
  duration_ms: 2.81061
  type: 'test'
  ...
1..113
# tests 113
# suites 0
# pass 113
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 1320.469859
```
