
> nonodream@1.11.0 test
> node --test tests/*.test.js

TAP version 13
# Subtest: foreground timer accumulates only active intervals across background pauses
ok 1 - foreground timer accumulates only active intervals across background pauses
  ---
  duration_ms: 1.415076
  type: 'test'
  ...
# Subtest: foreground timer never subtracts time if a monotonic reading regresses
ok 2 - foreground timer never subtracts time if a monotonic reading regresses
  ---
  duration_ms: 0.255107
  type: 'test'
  ...
# Subtest: old wall-clock startedAtMs is never interpreted as active play duration
ok 3 - old wall-clock startedAtMs is never interpreted as active play duration
  ---
  duration_ms: 0.203345
  type: 'test'
  ...
# Subtest: active elapsed time is bounded and safely migrated in progress snapshots
ok 4 - active elapsed time is bounded and safely migrated in progress snapshots
  ---
  duration_ms: 3.807179
  type: 'test'
  ...
# Subtest: cross and fill behaviour is retained as separate player evidence
ok 5 - cross and fill behaviour is retained as separate player evidence
  ---
  duration_ms: 0.919625
  type: 'test'
  ...
# Subtest: recent player outcomes preserve fill, cross and completed-line telemetry
ok 6 - recent player outcomes preserve fill, cross and completed-line telemetry
  ---
  duration_ms: 2.137258
  type: 'test'
  ...
# Subtest: target difficulty percentile rises with Bayesian mastery
ok 7 - target difficulty percentile rises with Bayesian mastery
  ---
  duration_ms: 1.716432
  type: 'test'
  ...
# Subtest: candidate ranking selects a lower or higher reasoning score by target percentile
ok 8 - candidate ranking selects a lower or higher reasoning score by target percentile
  ---
  duration_ms: 0.311222
  type: 'test'
  ...
# Subtest: clue-rhythm novelty breaks ties only after equal reasoning and solution novelty
ok 9 - clue-rhythm novelty breaks ties only after equal reasoning and solution novelty
  ---
  duration_ms: 1.361429
  type: 'test'
  ...
# Subtest: generation reasoning budgets grow conservatively with Bayesian mastery
ok 10 - generation reasoning budgets grow conservatively with Bayesian mastery
  ---
  duration_ms: 0.344159
  type: 'test'
  ...
# Subtest: experienced Bayesian profile can unlock bounded nested line-pattern generation
ok 11 - experienced Bayesian profile can unlock bounded nested line-pattern generation
  ---
  duration_ms: 132.989398
  type: 'test'
  ...
# Subtest: adaptive generation rejects unsupported nested proof depth
ok 12 - adaptive generation rejects unsupported nested proof depth
  ---
  duration_ms: 0.580377
  type: 'test'
  ...
# Subtest: adaptive generator evaluates and selects a validated 15x15 candidate batch
ok 13 - adaptive generator evaluates and selects a validated 15x15 candidate batch
  ---
  duration_ms: 528.002325
  type: 'test'
  ...
# Subtest: adaptive generation rejects invalid reasoning budgets instead of silently changing them
ok 14 - adaptive generation rejects invalid reasoning budgets instead of silently changing them
  ---
  duration_ms: 0.257053
  type: 'test'
  ...
# Subtest: advanced reasoning budgets require their own Bayesian skill exposure after the first sampling puzzle
ok 15 - advanced reasoning budgets require their own Bayesian skill exposure after the first sampling puzzle
  ---
  duration_ms: 1.214074
  type: 'test'
  ...
# Subtest: adaptive generation validates every supported grid size from 5x5 through 15x15
ok 16 - adaptive generation validates every supported grid size from 5x5 through 15x15
  ---
  duration_ms: 79.306643
  type: 'test'
  ...
# Subtest: human difficulty ratings adjust candidate choice without overriding the mastery prior
ok 17 - human difficulty ratings adjust candidate choice without overriding the mastery prior
  ---
  duration_ms: 0.438841
  type: 'test'
  ...
# Subtest: adaptive generation reports and applies optional human difficulty feedback
ok 18 - adaptive generation reports and applies optional human difficulty feedback
  ---
  duration_ms: 3.116898
  type: 'test'
  ...
# Subtest: clean active-time pace moves fast players to harder candidates sooner, but about-right feedback holds challenge
ok 19 - clean active-time pace moves fast players to harder candidates sooner, but about-right feedback holds challenge
  ---
  duration_ms: 0.13605
  type: 'test'
  ...
# Subtest: candidate ranking uses the size-normalised engine percentile when calibration is available
ok 20 - candidate ranking uses the size-normalised engine percentile when calibration is available
  ---
  duration_ms: 0.180299
  type: 'test'
  ...
# Subtest: preload identity is pinned to the Bayesian-selected grid size
ok 21 - preload identity is pinned to the Bayesian-selected grid size
  ---
  duration_ms: 3.973453
  type: 'test'
  ...
# Subtest: worker-side generator honours the requested adaptive size
ok 22 - worker-side generator honours the requested adaptive size
  ---
  duration_ms: 255.353728
  type: 'test'
  ...
# Subtest: preloader retains the selected puzzle analysis and candidate metadata
ok 23 - preloader retains the selected puzzle analysis and candidate metadata
  ---
  duration_ms: 7.223083
  type: 'test'
  ...
# Subtest: solution-pattern history is part of preload identity and is passed to the worker generator
ok 24 - solution-pattern history is part of preload identity and is passed to the worker generator
  ---
  duration_ms: 5.214497
  type: 'test'
  ...
# Subtest: clue-pattern history changes preload identity independently of solution-pattern history
ok 25 - clue-pattern history changes preload identity independently of solution-pattern history
  ---
  duration_ms: 0.307143
  type: 'test'
  ...
# Subtest: difficulty feedback is part of preload identity and reaches worker generation
ok 26 - difficulty feedback is part of preload identity and reaches worker generation
  ---
  duration_ms: 10.542814
  type: 'test'
  ...
# Subtest: pace signal is included in preload identity and reaches worker difficulty selection
ok 27 - pace signal is included in preload identity and reaches worker difficulty selection
  ---
  duration_ms: 9.977722
  type: 'test'
  ...
# Subtest: fast accurate expert fast-tracks across several grid sizes
ok 28 - fast accurate expert fast-tracks across several grid sizes
  ---
  duration_ms: 7.466781
  type: 'test'
  ...
# Subtest: slow but accurate players progress steadily and are never penalised for time
ok 29 - slow but accurate players progress steadily and are never penalised for time
  ---
  duration_ms: 0.821914
  type: 'test'
  ...
# Subtest: fast but inaccurate play does not unlock the fast lane
ok 30 - fast but inaccurate play does not unlock the fast lane
  ---
  duration_ms: 2.20168
  type: 'test'
  ...
# Subtest: multi-size fast lane requires measured fill and cross accuracy, not speed and global evidence alone
ok 31 - multi-size fast lane requires measured fill and cross accuracy, not speed and global evidence alone
  ---
  duration_ms: 1.103321
  type: 'test'
  ...
# Subtest: legacy fast outcomes without fill/cross accuracy remain on steady progression
ok 32 - legacy fast outcomes without fill/cross accuracy remain on steady progression
  ---
  duration_ms: 1.741905
  type: 'test'
  ...
# Subtest: missing time data never creates a speed bonus or a time penalty
ok 33 - missing time data never creates a speed bonus or a time penalty
  ---
  duration_ms: 0.348234
  type: 'test'
  ...
# Subtest: one about-right rating establishes a remembered soft comfortable-size preference
ok 34 - one about-right rating establishes a remembered soft comfortable-size preference
  ---
  duration_ms: 1.710387
  type: 'test'
  ...
# Subtest: comfortable-size preference is released by a too-easy rating
ok 35 - comfortable-size preference is released by a too-easy rating
  ---
  duration_ms: 1.236593
  type: 'test'
  ...
# Subtest: repeated difficult outcomes hold grid size instead of bouncing players backwards
ok 36 - repeated difficult outcomes hold grid size instead of bouncing players backwards
  ---
  duration_ms: 2.882009
  type: 'test'
  ...
# Subtest: a struggling player graduates one grid size after three completed boards at the same size
ok 37 - a struggling player graduates one grid size after three completed boards at the same size
  ---
  duration_ms: 1.207204
  type: 'test'
  ...
# Subtest: progression never exceeds supported grid bounds
ok 38 - progression never exceeds supported grid bounds
  ---
  duration_ms: 0.513584
  type: 'test'
  ...
# Subtest: new player starts with a conservative prior and neutral 7x7 grid
ok 39 - new player starts with a conservative prior and neutral 7x7 grid
  ---
  duration_ms: 2.977206
  type: 'test'
  ...
# Subtest: incomplete puzzles do not count as failures
ok 40 - incomplete puzzles do not count as failures
  ---
  duration_ms: 0.82142
  type: 'test'
  ...
# Subtest: clean completions increase mastery evidence
ok 41 - clean completions increase mastery evidence
  ---
  duration_ms: 3.732992
  type: 'test'
  ...
# Subtest: hints and mistakes reduce the strength of success evidence
ok 42 - hints and mistakes reduce the strength of success evidence
  ---
  duration_ms: 0.587599
  type: 'test'
  ...
# Subtest: slow or untimed clean play progresses steadily and remains inside supported grid bounds
ok 43 - slow or untimed clean play progresses steadily and remains inside supported grid bounds
  ---
  duration_ms: 28.62884
  type: 'test'
  ...
# Subtest: malformed player models are normalised safely
ok 44 - malformed player models are normalised safely
  ---
  duration_ms: 0.2692
  type: 'test'
  ...
# Subtest: completion evidence is normalised for grid area and action volume
ok 45 - completion evidence is normalised for grid area and action volume
  ---
  duration_ms: 0.441859
  type: 'test'
  ...
# Subtest: elapsed time is retained for future calibration but does not penalise slower players
ok 46 - elapsed time is retained for future calibration but does not penalise slower players
  ---
  duration_ms: 0.382241
  type: 'test'
  ...
# Subtest: optional difficulty feedback is stored locally, bounded, and replaceable for the same puzzle
ok 47 - optional difficulty feedback is stored locally, bounded, and replaceable for the same puzzle
  ---
  duration_ms: 1.31976
  type: 'test'
  ...
# Subtest: old player-model saves migrate without losing Bayesian evidence and start with empty ratings
ok 48 - old player-model saves migrate without losing Bayesian evidence and start with empty ratings
  ---
  duration_ms: 1.55533
  type: 'test'
  ...
# Subtest: difficulty feedback is bounded, recent-weighted, and independent of grid-size mastery
ok 49 - difficulty feedback is bounded, recent-weighted, and independent of grid-size mastery
  ---
  duration_ms: 0.685332
  type: 'test'
  ...
# Subtest: repeated human difficulty feedback gently nudges grid size by one step
ok 50 - repeated human difficulty feedback gently nudges grid size by one step
  ---
  duration_ms: 0.465189
  type: 'test'
  ...
# Subtest: difficulty feedback grid nudges respect the 5x5 and 15x15 boundaries
ok 51 - difficulty feedback grid nudges respect the 5x5 and 15x15 boundaries
  ---
  duration_ms: 0.882593
  type: 'test'
  ...
# Subtest: mixed difficulty ratings do not force a grid-size nudge
ok 52 - mixed difficulty ratings do not force a grid-size nudge
  ---
  duration_ms: 0.387638
  type: 'test'
  ...
# Subtest: malformed difficulty-feedback records are dropped during model normalisation
ok 53 - malformed difficulty-feedback records are dropped during model normalisation
  ---
  duration_ms: 0.209462
  type: 'test'
  ...
# Subtest: schema-4 feedback saves migrate to schema 9 without losing ratings or Bayesian evidence
ok 54 - schema-4 feedback saves migrate to schema 9 without losing ratings or Bayesian evidence
  ---
  duration_ms: 0.183149
  type: 'test'
  ...
# Subtest: repeated ratings create a one-shot grid adjustment that can be consumed
ok 55 - repeated ratings create a one-shot grid adjustment that can be consumed
  ---
  duration_ms: 0.510831
  type: 'test'
  ...
# Subtest: clue signatures are valid, compact and expose a fixed normalised feature vector
ok 56 - clue signatures are valid, compact and expose a fixed normalised feature vector
  ---
  duration_ms: 14.29218
  type: 'test'
  ...
# Subtest: clue rhythm is invariant under rotation and row/column transpose
ok 57 - clue rhythm is invariant under rotation and row/column transpose
  ---
  duration_ms: 1.393746
  type: 'test'
  ...
# Subtest: clue novelty compares different supported grid sizes using normalised clue structure
ok 58 - clue novelty compares different supported grid sizes using normalised clue structure
  ---
  duration_ms: 3.073229
  type: 'test'
  ...
# Subtest: clue history rejects malformed signatures, de-duplicates and remains bounded
ok 59 - clue history rejects malformed signatures, de-duplicates and remains bounded
  ---
  duration_ms: 23.311898
  type: 'test'
  ...
# Subtest: a new player starts directly on a neutral 7x7 board without self-classification
ok 60 - a new player starts directly on a neutral 7x7 board without self-classification
  ---
  duration_ms: 2.777422
  type: 'test'
  ...
# Subtest: legacy v1.6 self-placement metadata is discarded on migration
ok 61 - legacy v1.6 self-placement metadata is discarded on migration
  ---
  duration_ms: 0.190814
  type: 'test'
  ...
# Subtest: observed gameplay takes over naturally after the first completion
ok 62 - observed gameplay takes over naturally after the first completion
  ---
  duration_ms: 2.672217
  type: 'test'
  ...
# Subtest: engine difficulty calibration contains 40 valid deterministic samples for every grid size
ok 63 - engine difficulty calibration contains 40 valid deterministic samples for every grid size
  ---
  duration_ms: 4.704068
  type: 'test'
  ...
# Subtest: calibrated engine-relative percentile is monotonic and anchored near the reference quantiles
ok 64 - calibrated engine-relative percentile is monotonic and anchored near the reference quantiles
  ---
  duration_ms: 7.34131
  type: 'test'
  ...
# Subtest: calibration rejects unknown sizes and non-finite reasoning scores
ok 65 - calibration rejects unknown sizes and non-finite reasoning scores
  ---
  duration_ms: 0.374446
  type: 'test'
  ...
# Subtest: difficulty analyser exposes size-normalised engine percentile without claiming human calibration
ok 66 - difficulty analyser exposes size-normalised engine percentile without claiming human calibration
  ---
  duration_ms: 14.247348
  type: 'test'
  ...
# Subtest: hand-reviewed human-reasoning benchmark fixtures stay unique, clue-consistent and deduction-solvable
ok 67 - hand-reviewed human-reasoning benchmark fixtures stay unique, clue-consistent and deduction-solvable
  ---
  duration_ms: 30.332132
  type: 'test'
  ...
# Subtest: single-cell contradiction proof retains the line-deduction trail and final conflict
ok 68 - single-cell contradiction proof retains the line-deduction trail and final conflict
  ---
  duration_ms: 1.493498
  type: 'test'
  ...
# Subtest: two-cell proof preserves why each rejected combination failed
ok 69 - two-cell proof preserves why each rejected combination failed
  ---
  duration_ms: 0.692929
  type: 'test'
  ...
# Subtest: line-pattern proof rejects only contradicted complete arrangements
ok 70 - line-pattern proof rejects only contradicted complete arrangements
  ---
  duration_ms: 0.568861
  type: 'test'
  ...
# Subtest: nested line-pattern proof solves a unique puzzle that stalls with one proof layer
ok 71 - nested line-pattern proof solves a unique puzzle that stalls with one proof layer
  ---
  duration_ms: 15.004105
  type: 'test'
  ...
# Subtest: paired-line consistency solves a unique puzzle that ordinary line deductions cannot finish
ok 72 - paired-line consistency solves a unique puzzle that ordinary line deductions cannot finish
  ---
  duration_ms: 2.378675
  type: 'test'
  ...
# Subtest: independent row-mask oracle differentially verifies seeded generated puzzles
ok 73 - independent row-mask oracle differentially verifies seeded generated puzzles
  ---
  duration_ms: 240.847601
  type: 'test'
  ...
# Subtest: independent oracle verifies 8x8 through 10x10 with strict per-case node budgets
ok 74 - independent oracle verifies 8x8 through 10x10 with strict per-case node budgets
  ---
  duration_ms: 565.175988
  type: 'test'
  ...
# Subtest: independent oracle reports bounded-out separately from a proven solution count
ok 75 - independent oracle reports bounded-out separately from a proven solution count
  ---
  duration_ms: 19.708388
  type: 'test'
  ...
# Subtest: independent row-mask oracle extends exact differential checks through 15x15
ok 76 - independent row-mask oracle extends exact differential checks through 15x15
  ---
  duration_ms: 8680.730573
  type: 'test'
  ...
# Subtest: old Nonogram workspace is migrated into the NonoDream save key
ok 77 - old Nonogram workspace is migrated into the NonoDream save key
  ---
  duration_ms: 3.136124
  type: 'test'
  ...
# Subtest: paired-line check budgets are strict and partial work never becomes a false deduction
ok 78 - paired-line check budgets are strict and partial work never becomes a false deduction
  ---
  duration_ms: 8.189463
  type: 'test'
  ...
# Subtest: paired-line proof is repeatable and respects the configured probe ceiling
ok 79 - paired-line proof is repeatable and respects the configured probe ceiling
  ---
  duration_ms: 5.76486
  type: 'test'
  ...
# Subtest: bounded paired-line propagation never contradicts or solves a different seeded solution
ok 80 - bounded paired-line propagation never contradicts or solves a different seeded solution
  ---
  duration_ms: 136.079617
  type: 'test'
  ...
# Subtest: legacy global-only Bayesian saves migrate without losing evidence
ok 81 - legacy global-only Bayesian saves migrate without losing evidence
  ---
  duration_ms: 1.808202
  type: 'test'
  ...
# Subtest: technique readiness updates only for techniques exposed by completed puzzles
ok 82 - technique readiness updates only for techniques exposed by completed puzzles
  ---
  duration_ms: 2.35468
  type: 'test'
  ...
# Subtest: paired-line readiness receives evidence only when paired-line consistency appears in a solved puzzle trace
ok 83 - paired-line readiness receives evidence only when paired-line consistency appears in a solved puzzle trace
  ---
  duration_ms: 1.594249
  type: 'test'
  ...
# Subtest: assisted completion gives weaker technique evidence than a clean completion
ok 84 - assisted completion gives weaker technique evidence than a clean completion
  ---
  duration_ms: 1.446218
  type: 'test'
  ...
# Subtest: unseen advanced skills do not drag down a beginner cold start
ok 85 - unseen advanced skills do not drag down a beginner cold start
  ---
  duration_ms: 1.661834
  type: 'test'
  ...
# Subtest: adaptive mastery responds to technique evidence and the controller remains gradual
ok 86 - adaptive mastery responds to technique evidence and the controller remains gradual
  ---
  duration_ms: 26.146518
  type: 'test'
  ...
# Subtest: a struggling player does not move backwards and can graduate slowly after repeated completions
ok 87 - a struggling player does not move backwards and can graduate slowly after repeated completions
  ---
  duration_ms: 0.678376
  type: 'test'
  ...
# Subtest: progress accepts 15x15 snapshots and retains action counters
ok 88 - progress accepts 15x15 snapshots and retains action counters
  ---
  duration_ms: 2.896426
  type: 'test'
  ...
# Subtest: full game reset clears canonical and legacy progress but preserves the separate theme preference
ok 89 - full game reset clears canonical and legacy progress but preserves the separate theme preference
  ---
  duration_ms: 1.863711
  type: 'test'
  ...
# Subtest: completed journeys persist a bounded solution-pattern history and old saves migrate empty
ok 90 - completed journeys persist a bounded solution-pattern history and old saves migrate empty
  ---
  duration_ms: 29.823872
  type: 'test'
  ...
# Subtest: clue-pattern history migrates empty and remains bounded in progress saves
ok 91 - clue-pattern history migrates empty and remains bounded in progress saves
  ---
  duration_ms: 1.007362
  type: 'test'
  ...
# Subtest: v0.8 canonical save migrates into v0.9 while preserving journey progress and adding an empty clue history
ok 92 - v0.8 canonical save migrates into v0.9 while preserving journey progress and adding an empty clue history
  ---
  duration_ms: 0.374354
  type: 'test'
  ...
# Subtest: legacy v0.8 standalone progress is migrated into the current game profile without losing progress
ok 93 - legacy v0.8 standalone progress is migrated into the current game profile without losing progress
  ---
  duration_ms: 0.757946
  type: 'test'
  ...
# Subtest: solution-pattern signature is invariant under all rotations and reflections
ok 94 - solution-pattern signature is invariant under all rotations and reflections
  ---
  duration_ms: 4.096257
  type: 'test'
  ...
# Subtest: solution-pattern signatures are validated and canonical histories are bounded
ok 95 - solution-pattern signatures are validated and canonical histories are bounded
  ---
  duration_ms: 4.51888
  type: 'test'
  ...
# Subtest: exact rotated or reflected solution grids are rejected even on small grids
ok 96 - exact rotated or reflected solution grids are rejected even on small grids
  ---
  duration_ms: 0.717853
  type: 'test'
  ...
# Subtest: very close solution patterns are rejected on larger grids but small-grid novelty remains permissive
ok 97 - very close solution patterns are rejected on larger grids but small-grid novelty remains permissive
  ---
  duration_ms: 1.704004
  type: 'test'
  ...
# Subtest: solution-pattern comparison ignores different grid dimensions
ok 98 - solution-pattern comparison ignores different grid dimensions
  ---
  duration_ms: 0.478376
  type: 'test'
  ...
# Subtest: adaptive candidate batches avoid exact symmetry repeats and report pattern novelty
ok 99 - adaptive candidate batches avoid exact symmetry repeats and report pattern novelty
  ---
  duration_ms: 48.54695
  type: 'test'
  ...
# Subtest: generator rejects a previously seen seeded solution before expensive validation
ok 100 - generator rejects a previously seen seeded solution before expensive validation
  ---
  duration_ms: 5.361823
  type: 'test'
  ...
# Subtest: saved seeded puzzles can still be reconstructed even when their own solution-pattern signature is in history
ok 101 - saved seeded puzzles can still be reconstructed even when their own solution-pattern signature is in history
  ---
  duration_ms: 2.582852
  type: 'test'
  ...
# Subtest: solution validator accepts 15x15 and rejects 16x16
ok 102 - solution validator accepts 15x15 and rejects 16x16
  ---
  duration_ms: 2.013854
  type: 'test'
  ...
# Subtest: solver emits named human-logic traces without changing its solving result
ok 103 - solver emits named human-logic traces without changing its solving result
  ---
  duration_ms: 3.43895
  type: 'test'
  ...
# Subtest: difficulty analyser exposes its provisional deterministic solver scope
ok 104 - difficulty analyser exposes its provisional deterministic solver scope
  ---
  duration_ms: 5.390205
  type: 'test'
  ...
# Subtest: single-cell contradiction proof solves a unique puzzle that basic line logic stalls on
ok 105 - single-cell contradiction proof solves a unique puzzle that basic line logic stalls on
  ---
  duration_ms: 7.475922
  type: 'test'
  ...
# Subtest: two-cell forcing proves shared values only after checking all four combinations
ok 106 - two-cell forcing proves shared values only after checking all four combinations
  ---
  duration_ms: 4.303753
  type: 'test'
  ...
# Subtest: adaptive generator can create a 15x15 unique, human-logic-solvable puzzle
ok 107 - adaptive generator can create a 15x15 unique, human-logic-solvable puzzle
  ---
  duration_ms: 177.677615
  type: 'test'
  ...
# Subtest: complete candidate boards that violate a row clue are rejected as contradictions
ok 108 - complete candidate boards that violate a row clue are rejected as contradictions
  ---
  duration_ms: 0.208553
  type: 'test'
  ...
# Subtest: seeded puzzles across the supported range preserve clue, uniqueness, solver and replay invariants
ok 109 - seeded puzzles across the supported range preserve clue, uniqueness, solver and replay invariants
  ---
  duration_ms: 80.088064
  type: 'test'
  ...
# Subtest: every advertised human technique is implemented and modelled
ok 110 - every advertised human technique is implemented and modelled
  ---
  duration_ms: 13.448283
  type: 'test'
  ...
# Subtest: solver distinguishes invalid input, proven contradiction, ordinary stall and exhausted proof budget
ok 111 - solver distinguishes invalid input, proven contradiction, ordinary stall and exhausted proof budget
  ---
  duration_ms: 1.348551
  type: 'test'
  ...
# Subtest: adversarial low-budget solver profiles never invent a contradiction or commit a wrong cell
ok 112 - adversarial low-budget solver profiles never invent a contradiction or commit a wrong cell
  ---
  duration_ms: 341.991981
  type: 'test'
  ...
# Subtest: randomized known-solution partial boards never trigger false contradictions or wrong deductions
ok 113 - randomized known-solution partial boards never trigger false contradictions or wrong deductions
  ---
  duration_ms: 537.755296
  type: 'test'
  ...
# Subtest: v1.3 deterministic reference corpus covers all eleven square sizes
ok 114 - v1.3 deterministic reference corpus covers all eleven square sizes
  ---
  duration_ms: 2.651923
  type: 'test'
  ...
# Subtest: all 55 reference puzzles remain clue-consistent, unique and solvable under recorded human-logic budgets
ok 115 - all 55 reference puzzles remain clue-consistent, unique and solvable under recorded human-logic budgets
  ---
  duration_ms: 135.209844
  type: 'test'
  ...
# Subtest: offline app shell includes the new adaptive generator module
ok 116 - offline app shell includes the new adaptive generator module
  ---
  duration_ms: 15.593587
  type: 'test'
  ...
# Subtest: manifest icon paths resolve to packaged NonoDream icons
ok 117 - manifest icon paths resolve to packaged NonoDream icons
  ---
  duration_ms: 3.886082
  type: 'test'
  ...
# Subtest: game entrypoint imports the production adaptive generator
ok 118 - game entrypoint imports the production adaptive generator
  ---
  duration_ms: 1.476387
  type: 'test'
  ...
# Subtest: every offline app-shell asset exists in the packaged project
ok 119 - every offline app-shell asset exists in the packaged project
  ---
  duration_ms: 13.924953
  type: 'test'
  ...
# Subtest: settings explain the local adaptive profile and expose separate learning-only and full-game resets
ok 120 - settings explain the local adaptive profile and expose separate learning-only and full-game resets
  ---
  duration_ms: 2.030879
  type: 'test'
  ...
# Subtest: historical v1.3 product contract and current release metadata remain complete
ok 121 - historical v1.3 product contract and current release metadata remain complete
  ---
  duration_ms: 41.724894
  type: 'test'
  ...
# Subtest: active-time and interaction telemetry are wired into gameplay and persistence
ok 122 - active-time and interaction telemetry are wired into gameplay and persistence
  ---
  duration_ms: 4.155774
  type: 'test'
  ...
# Subtest: v1.4 historical release documentation remains complete
ok 123 - v1.4 historical release documentation remains complete
  ---
  duration_ms: 4.829389
  type: 'test'
  ...
# Subtest: v1.5 adaptive progression uses clean pace acceleration and comfortable grid feedback
ok 124 - v1.5 adaptive progression uses clean pace acceleration and comfortable grid feedback
  ---
  duration_ms: 3.286684
  type: 'test'
  ...
# Subtest: v1.5 release metadata and fast-lane progression benchmark are packaged
ok 125 - v1.5 release metadata and fast-lane progression benchmark are packaged
  ---
  duration_ms: 8.869434
  type: 'test'
  ...
# Subtest: v1.6 cold-start placement and engine-relative difficulty calibration are packaged
ok 126 - v1.6 cold-start placement and engine-relative difficulty calibration are packaged
  ---
  duration_ms: 14.7602
  type: 'test'
  ...
# Subtest: v1.8 independent oracle release artifacts and honest scope are packaged
ok 127 - v1.8 independent oracle release artifacts and honest scope are packaged
  ---
  duration_ms: 5.553169
  type: 'test'
  ...
# Subtest: v1.10 full-range verification and performance artifacts are packaged
ok 128 - v1.10 full-range verification and performance artifacts are packaged
  ---
  duration_ms: 18.934613
  type: 'test'
  ...
# Subtest: v1.11 randomized proof-soundness assurance is packaged and accurately scoped
ok 129 - v1.11 randomized proof-soundness assurance is packaged and accurately scoped
  ---
  duration_ms: 15.210828
  type: 'test'
  ...
# Subtest: 15x15 board fits the available layout box across representative screen sizes
ok 130 - 15x15 board fits the available layout box across representative screen sizes
  ---
  duration_ms: 0.862267
  type: 'test'
  ...
# Subtest: responsive shell defines safe-area, compact-landscape and reduced-motion support
ok 131 - responsive shell defines safe-area, compact-landscape and reduced-motion support
  ---
  duration_ms: 6.056375
  type: 'test'
  ...
# Subtest: board gestures preserve the intended native-app feel without browser pinch zoom
ok 132 - board gestures preserve the intended native-app feel without browser pinch zoom
  ---
  duration_ms: 7.194052
  type: 'test'
  ...
1..132
# tests 132
# suites 0
# pass 132
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 10363.114487
