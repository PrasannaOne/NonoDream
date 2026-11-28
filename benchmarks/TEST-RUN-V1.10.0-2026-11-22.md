
> nonodream@1.10.0 test
> node --test tests/*.test.js

TAP version 13
# Subtest: foreground timer accumulates only active intervals across background pauses
ok 1 - foreground timer accumulates only active intervals across background pauses
  ---
  duration_ms: 0.891774
  type: 'test'
  ...
# Subtest: foreground timer never subtracts time if a monotonic reading regresses
ok 2 - foreground timer never subtracts time if a monotonic reading regresses
  ---
  duration_ms: 0.264531
  type: 'test'
  ...
# Subtest: old wall-clock startedAtMs is never interpreted as active play duration
ok 3 - old wall-clock startedAtMs is never interpreted as active play duration
  ---
  duration_ms: 0.138647
  type: 'test'
  ...
# Subtest: active elapsed time is bounded and safely migrated in progress snapshots
ok 4 - active elapsed time is bounded and safely migrated in progress snapshots
  ---
  duration_ms: 1.692205
  type: 'test'
  ...
# Subtest: cross and fill behaviour is retained as separate player evidence
ok 5 - cross and fill behaviour is retained as separate player evidence
  ---
  duration_ms: 0.812062
  type: 'test'
  ...
# Subtest: recent player outcomes preserve fill, cross and completed-line telemetry
ok 6 - recent player outcomes preserve fill, cross and completed-line telemetry
  ---
  duration_ms: 2.847919
  type: 'test'
  ...
# Subtest: target difficulty percentile rises with Bayesian mastery
ok 7 - target difficulty percentile rises with Bayesian mastery
  ---
  duration_ms: 2.578175
  type: 'test'
  ...
# Subtest: candidate ranking selects a lower or higher reasoning score by target percentile
ok 8 - candidate ranking selects a lower or higher reasoning score by target percentile
  ---
  duration_ms: 0.327987
  type: 'test'
  ...
# Subtest: clue-rhythm novelty breaks ties only after equal reasoning and solution novelty
ok 9 - clue-rhythm novelty breaks ties only after equal reasoning and solution novelty
  ---
  duration_ms: 1.564189
  type: 'test'
  ...
# Subtest: generation reasoning budgets grow conservatively with Bayesian mastery
ok 10 - generation reasoning budgets grow conservatively with Bayesian mastery
  ---
  duration_ms: 0.69448
  type: 'test'
  ...
# Subtest: experienced Bayesian profile can unlock bounded nested line-pattern generation
ok 11 - experienced Bayesian profile can unlock bounded nested line-pattern generation
  ---
  duration_ms: 228.60673
  type: 'test'
  ...
# Subtest: adaptive generation rejects unsupported nested proof depth
ok 12 - adaptive generation rejects unsupported nested proof depth
  ---
  duration_ms: 0.938842
  type: 'test'
  ...
# Subtest: adaptive generator evaluates and selects a validated 15x15 candidate batch
ok 13 - adaptive generator evaluates and selects a validated 15x15 candidate batch
  ---
  duration_ms: 852.717372
  type: 'test'
  ...
# Subtest: adaptive generation rejects invalid reasoning budgets instead of silently changing them
ok 14 - adaptive generation rejects invalid reasoning budgets instead of silently changing them
  ---
  duration_ms: 0.537627
  type: 'test'
  ...
# Subtest: advanced reasoning budgets require their own Bayesian skill exposure after the first sampling puzzle
ok 15 - advanced reasoning budgets require their own Bayesian skill exposure after the first sampling puzzle
  ---
  duration_ms: 0.652096
  type: 'test'
  ...
# Subtest: adaptive generation validates every supported grid size from 5x5 through 15x15
ok 16 - adaptive generation validates every supported grid size from 5x5 through 15x15
  ---
  duration_ms: 122.227332
  type: 'test'
  ...
# Subtest: human difficulty ratings adjust candidate choice without overriding the mastery prior
ok 17 - human difficulty ratings adjust candidate choice without overriding the mastery prior
  ---
  duration_ms: 0.611291
  type: 'test'
  ...
# Subtest: adaptive generation reports and applies optional human difficulty feedback
ok 18 - adaptive generation reports and applies optional human difficulty feedback
  ---
  duration_ms: 5.606897
  type: 'test'
  ...
# Subtest: clean active-time pace moves fast players to harder candidates sooner, but about-right feedback holds challenge
ok 19 - clean active-time pace moves fast players to harder candidates sooner, but about-right feedback holds challenge
  ---
  duration_ms: 0.279861
  type: 'test'
  ...
# Subtest: candidate ranking uses the size-normalised engine percentile when calibration is available
ok 20 - candidate ranking uses the size-normalised engine percentile when calibration is available
  ---
  duration_ms: 0.214912
  type: 'test'
  ...
# Subtest: preload identity is pinned to the Bayesian-selected grid size
ok 21 - preload identity is pinned to the Bayesian-selected grid size
  ---
  duration_ms: 1.98887
  type: 'test'
  ...
# Subtest: worker-side generator honours the requested adaptive size
ok 22 - worker-side generator honours the requested adaptive size
  ---
  duration_ms: 216.761042
  type: 'test'
  ...
# Subtest: preloader retains the selected puzzle analysis and candidate metadata
ok 23 - preloader retains the selected puzzle analysis and candidate metadata
  ---
  duration_ms: 7.186723
  type: 'test'
  ...
# Subtest: solution-pattern history is part of preload identity and is passed to the worker generator
ok 24 - solution-pattern history is part of preload identity and is passed to the worker generator
  ---
  duration_ms: 3.828197
  type: 'test'
  ...
# Subtest: clue-pattern history changes preload identity independently of solution-pattern history
ok 25 - clue-pattern history changes preload identity independently of solution-pattern history
  ---
  duration_ms: 0.316525
  type: 'test'
  ...
# Subtest: difficulty feedback is part of preload identity and reaches worker generation
ok 26 - difficulty feedback is part of preload identity and reaches worker generation
  ---
  duration_ms: 7.239926
  type: 'test'
  ...
# Subtest: pace signal is included in preload identity and reaches worker difficulty selection
ok 27 - pace signal is included in preload identity and reaches worker difficulty selection
  ---
  duration_ms: 11.986402
  type: 'test'
  ...
# Subtest: fast accurate expert fast-tracks across several grid sizes
ok 28 - fast accurate expert fast-tracks across several grid sizes
  ---
  duration_ms: 5.70265
  type: 'test'
  ...
# Subtest: slow but accurate players progress steadily and are never penalised for time
ok 29 - slow but accurate players progress steadily and are never penalised for time
  ---
  duration_ms: 0.700356
  type: 'test'
  ...
# Subtest: fast but inaccurate play does not unlock the fast lane
ok 30 - fast but inaccurate play does not unlock the fast lane
  ---
  duration_ms: 0.628418
  type: 'test'
  ...
# Subtest: multi-size fast lane requires measured fill and cross accuracy, not speed and global evidence alone
ok 31 - multi-size fast lane requires measured fill and cross accuracy, not speed and global evidence alone
  ---
  duration_ms: 0.653186
  type: 'test'
  ...
# Subtest: legacy fast outcomes without fill/cross accuracy remain on steady progression
ok 32 - legacy fast outcomes without fill/cross accuracy remain on steady progression
  ---
  duration_ms: 1.533463
  type: 'test'
  ...
# Subtest: missing time data never creates a speed bonus or a time penalty
ok 33 - missing time data never creates a speed bonus or a time penalty
  ---
  duration_ms: 0.245484
  type: 'test'
  ...
# Subtest: one about-right rating establishes a remembered soft comfortable-size preference
ok 34 - one about-right rating establishes a remembered soft comfortable-size preference
  ---
  duration_ms: 0.902413
  type: 'test'
  ...
# Subtest: comfortable-size preference is released by a too-easy rating
ok 35 - comfortable-size preference is released by a too-easy rating
  ---
  duration_ms: 0.870831
  type: 'test'
  ...
# Subtest: repeated difficult outcomes hold grid size instead of bouncing players backwards
ok 36 - repeated difficult outcomes hold grid size instead of bouncing players backwards
  ---
  duration_ms: 1.015718
  type: 'test'
  ...
# Subtest: a struggling player graduates one grid size after three completed boards at the same size
ok 37 - a struggling player graduates one grid size after three completed boards at the same size
  ---
  duration_ms: 1.111256
  type: 'test'
  ...
# Subtest: progression never exceeds supported grid bounds
ok 38 - progression never exceeds supported grid bounds
  ---
  duration_ms: 0.664905
  type: 'test'
  ...
# Subtest: new player starts with a conservative prior and neutral 7x7 grid
ok 39 - new player starts with a conservative prior and neutral 7x7 grid
  ---
  duration_ms: 1.846579
  type: 'test'
  ...
# Subtest: incomplete puzzles do not count as failures
ok 40 - incomplete puzzles do not count as failures
  ---
  duration_ms: 0.486225
  type: 'test'
  ...
# Subtest: clean completions increase mastery evidence
ok 41 - clean completions increase mastery evidence
  ---
  duration_ms: 3.175492
  type: 'test'
  ...
# Subtest: hints and mistakes reduce the strength of success evidence
ok 42 - hints and mistakes reduce the strength of success evidence
  ---
  duration_ms: 1.046406
  type: 'test'
  ...
# Subtest: slow or untimed clean play progresses steadily and remains inside supported grid bounds
ok 43 - slow or untimed clean play progresses steadily and remains inside supported grid bounds
  ---
  duration_ms: 32.631506
  type: 'test'
  ...
# Subtest: malformed player models are normalised safely
ok 44 - malformed player models are normalised safely
  ---
  duration_ms: 0.40603
  type: 'test'
  ...
# Subtest: completion evidence is normalised for grid area and action volume
ok 45 - completion evidence is normalised for grid area and action volume
  ---
  duration_ms: 0.493596
  type: 'test'
  ...
# Subtest: elapsed time is retained for future calibration but does not penalise slower players
ok 46 - elapsed time is retained for future calibration but does not penalise slower players
  ---
  duration_ms: 0.789794
  type: 'test'
  ...
# Subtest: optional difficulty feedback is stored locally, bounded, and replaceable for the same puzzle
ok 47 - optional difficulty feedback is stored locally, bounded, and replaceable for the same puzzle
  ---
  duration_ms: 1.246699
  type: 'test'
  ...
# Subtest: old player-model saves migrate without losing Bayesian evidence and start with empty ratings
ok 48 - old player-model saves migrate without losing Bayesian evidence and start with empty ratings
  ---
  duration_ms: 1.421131
  type: 'test'
  ...
# Subtest: difficulty feedback is bounded, recent-weighted, and independent of grid-size mastery
ok 49 - difficulty feedback is bounded, recent-weighted, and independent of grid-size mastery
  ---
  duration_ms: 0.519499
  type: 'test'
  ...
# Subtest: repeated human difficulty feedback gently nudges grid size by one step
ok 50 - repeated human difficulty feedback gently nudges grid size by one step
  ---
  duration_ms: 0.931513
  type: 'test'
  ...
# Subtest: difficulty feedback grid nudges respect the 5x5 and 15x15 boundaries
ok 51 - difficulty feedback grid nudges respect the 5x5 and 15x15 boundaries
  ---
  duration_ms: 1.003778
  type: 'test'
  ...
# Subtest: mixed difficulty ratings do not force a grid-size nudge
ok 52 - mixed difficulty ratings do not force a grid-size nudge
  ---
  duration_ms: 0.507294
  type: 'test'
  ...
# Subtest: malformed difficulty-feedback records are dropped during model normalisation
ok 53 - malformed difficulty-feedback records are dropped during model normalisation
  ---
  duration_ms: 0.326745
  type: 'test'
  ...
# Subtest: schema-4 feedback saves migrate to schema 9 without losing ratings or Bayesian evidence
ok 54 - schema-4 feedback saves migrate to schema 9 without losing ratings or Bayesian evidence
  ---
  duration_ms: 0.470942
  type: 'test'
  ...
# Subtest: repeated ratings create a one-shot grid adjustment that can be consumed
ok 55 - repeated ratings create a one-shot grid adjustment that can be consumed
  ---
  duration_ms: 0.33559
  type: 'test'
  ...
# Subtest: clue signatures are valid, compact and expose a fixed normalised feature vector
ok 56 - clue signatures are valid, compact and expose a fixed normalised feature vector
  ---
  duration_ms: 12.014529
  type: 'test'
  ...
# Subtest: clue rhythm is invariant under rotation and row/column transpose
ok 57 - clue rhythm is invariant under rotation and row/column transpose
  ---
  duration_ms: 0.648781
  type: 'test'
  ...
# Subtest: clue novelty compares different supported grid sizes using normalised clue structure
ok 58 - clue novelty compares different supported grid sizes using normalised clue structure
  ---
  duration_ms: 1.991981
  type: 'test'
  ...
# Subtest: clue history rejects malformed signatures, de-duplicates and remains bounded
ok 59 - clue history rejects malformed signatures, de-duplicates and remains bounded
  ---
  duration_ms: 10.789113
  type: 'test'
  ...
# Subtest: a new player starts directly on a neutral 7x7 board without self-classification
ok 60 - a new player starts directly on a neutral 7x7 board without self-classification
  ---
  duration_ms: 2.683438
  type: 'test'
  ...
# Subtest: legacy v1.6 self-placement metadata is discarded on migration
ok 61 - legacy v1.6 self-placement metadata is discarded on migration
  ---
  duration_ms: 0.233089
  type: 'test'
  ...
# Subtest: observed gameplay takes over naturally after the first completion
ok 62 - observed gameplay takes over naturally after the first completion
  ---
  duration_ms: 2.037414
  type: 'test'
  ...
# Subtest: engine difficulty calibration contains 40 valid deterministic samples for every grid size
ok 63 - engine difficulty calibration contains 40 valid deterministic samples for every grid size
  ---
  duration_ms: 2.284734
  type: 'test'
  ...
# Subtest: calibrated engine-relative percentile is monotonic and anchored near the reference quantiles
ok 64 - calibrated engine-relative percentile is monotonic and anchored near the reference quantiles
  ---
  duration_ms: 2.412052
  type: 'test'
  ...
# Subtest: calibration rejects unknown sizes and non-finite reasoning scores
ok 65 - calibration rejects unknown sizes and non-finite reasoning scores
  ---
  duration_ms: 0.302327
  type: 'test'
  ...
# Subtest: difficulty analyser exposes size-normalised engine percentile without claiming human calibration
ok 66 - difficulty analyser exposes size-normalised engine percentile without claiming human calibration
  ---
  duration_ms: 6.267859
  type: 'test'
  ...
# Subtest: hand-reviewed human-reasoning benchmark fixtures stay unique, clue-consistent and deduction-solvable
ok 67 - hand-reviewed human-reasoning benchmark fixtures stay unique, clue-consistent and deduction-solvable
  ---
  duration_ms: 25.803771
  type: 'test'
  ...
# Subtest: single-cell contradiction proof retains the line-deduction trail and final conflict
ok 68 - single-cell contradiction proof retains the line-deduction trail and final conflict
  ---
  duration_ms: 1.43292
  type: 'test'
  ...
# Subtest: two-cell proof preserves why each rejected combination failed
ok 69 - two-cell proof preserves why each rejected combination failed
  ---
  duration_ms: 1.999492
  type: 'test'
  ...
# Subtest: line-pattern proof rejects only contradicted complete arrangements
ok 70 - line-pattern proof rejects only contradicted complete arrangements
  ---
  duration_ms: 1.593962
  type: 'test'
  ...
# Subtest: nested line-pattern proof solves a unique puzzle that stalls with one proof layer
ok 71 - nested line-pattern proof solves a unique puzzle that stalls with one proof layer
  ---
  duration_ms: 20.391549
  type: 'test'
  ...
# Subtest: paired-line consistency solves a unique puzzle that ordinary line deductions cannot finish
ok 72 - paired-line consistency solves a unique puzzle that ordinary line deductions cannot finish
  ---
  duration_ms: 1.094549
  type: 'test'
  ...
# Subtest: independent row-mask oracle differentially verifies seeded generated puzzles
ok 73 - independent row-mask oracle differentially verifies seeded generated puzzles
  ---
  duration_ms: 198.558173
  type: 'test'
  ...
# Subtest: independent oracle verifies 8x8 through 10x10 with strict per-case node budgets
ok 74 - independent oracle verifies 8x8 through 10x10 with strict per-case node budgets
  ---
  duration_ms: 542.667654
  type: 'test'
  ...
# Subtest: independent oracle reports bounded-out separately from a proven solution count
ok 75 - independent oracle reports bounded-out separately from a proven solution count
  ---
  duration_ms: 18.924147
  type: 'test'
  ...
# Subtest: independent row-mask oracle extends exact differential checks through 15x15
ok 76 - independent row-mask oracle extends exact differential checks through 15x15
  ---
  duration_ms: 8627.004543
  type: 'test'
  ...
# Subtest: old Nonogram workspace is migrated into the NonoDream save key
ok 77 - old Nonogram workspace is migrated into the NonoDream save key
  ---
  duration_ms: 1.943965
  type: 'test'
  ...
# Subtest: paired-line check budgets are strict and partial work never becomes a false deduction
ok 78 - paired-line check budgets are strict and partial work never becomes a false deduction
  ---
  duration_ms: 13.023962
  type: 'test'
  ...
# Subtest: paired-line proof is repeatable and respects the configured probe ceiling
ok 79 - paired-line proof is repeatable and respects the configured probe ceiling
  ---
  duration_ms: 13.225766
  type: 'test'
  ...
# Subtest: bounded paired-line propagation never contradicts or solves a different seeded solution
ok 80 - bounded paired-line propagation never contradicts or solves a different seeded solution
  ---
  duration_ms: 214.458407
  type: 'test'
  ...
# Subtest: legacy global-only Bayesian saves migrate without losing evidence
ok 81 - legacy global-only Bayesian saves migrate without losing evidence
  ---
  duration_ms: 1.094489
  type: 'test'
  ...
# Subtest: technique readiness updates only for techniques exposed by completed puzzles
ok 82 - technique readiness updates only for techniques exposed by completed puzzles
  ---
  duration_ms: 2.165689
  type: 'test'
  ...
# Subtest: paired-line readiness receives evidence only when paired-line consistency appears in a solved puzzle trace
ok 83 - paired-line readiness receives evidence only when paired-line consistency appears in a solved puzzle trace
  ---
  duration_ms: 0.469865
  type: 'test'
  ...
# Subtest: assisted completion gives weaker technique evidence than a clean completion
ok 84 - assisted completion gives weaker technique evidence than a clean completion
  ---
  duration_ms: 0.570563
  type: 'test'
  ...
# Subtest: unseen advanced skills do not drag down a beginner cold start
ok 85 - unseen advanced skills do not drag down a beginner cold start
  ---
  duration_ms: 0.38999
  type: 'test'
  ...
# Subtest: adaptive mastery responds to technique evidence and the controller remains gradual
ok 86 - adaptive mastery responds to technique evidence and the controller remains gradual
  ---
  duration_ms: 32.985603
  type: 'test'
  ...
# Subtest: a struggling player does not move backwards and can graduate slowly after repeated completions
ok 87 - a struggling player does not move backwards and can graduate slowly after repeated completions
  ---
  duration_ms: 0.578875
  type: 'test'
  ...
# Subtest: progress accepts 15x15 snapshots and retains action counters
ok 88 - progress accepts 15x15 snapshots and retains action counters
  ---
  duration_ms: 1.941454
  type: 'test'
  ...
# Subtest: full game reset clears canonical and legacy progress but preserves the separate theme preference
ok 89 - full game reset clears canonical and legacy progress but preserves the separate theme preference
  ---
  duration_ms: 1.11137
  type: 'test'
  ...
# Subtest: completed journeys persist a bounded solution-pattern history and old saves migrate empty
ok 90 - completed journeys persist a bounded solution-pattern history and old saves migrate empty
  ---
  duration_ms: 23.501853
  type: 'test'
  ...
# Subtest: clue-pattern history migrates empty and remains bounded in progress saves
ok 91 - clue-pattern history migrates empty and remains bounded in progress saves
  ---
  duration_ms: 4.206646
  type: 'test'
  ...
# Subtest: v0.8 canonical save migrates into v0.9 while preserving journey progress and adding an empty clue history
ok 92 - v0.8 canonical save migrates into v0.9 while preserving journey progress and adding an empty clue history
  ---
  duration_ms: 0.224508
  type: 'test'
  ...
# Subtest: legacy v0.8 standalone progress is migrated into the current game profile without losing progress
ok 93 - legacy v0.8 standalone progress is migrated into the current game profile without losing progress
  ---
  duration_ms: 0.510516
  type: 'test'
  ...
# Subtest: solution-pattern signature is invariant under all rotations and reflections
ok 94 - solution-pattern signature is invariant under all rotations and reflections
  ---
  duration_ms: 26.757538
  type: 'test'
  ...
# Subtest: solution-pattern signatures are validated and canonical histories are bounded
ok 95 - solution-pattern signatures are validated and canonical histories are bounded
  ---
  duration_ms: 22.570006
  type: 'test'
  ...
# Subtest: exact rotated or reflected solution grids are rejected even on small grids
ok 96 - exact rotated or reflected solution grids are rejected even on small grids
  ---
  duration_ms: 0.553194
  type: 'test'
  ...
# Subtest: very close solution patterns are rejected on larger grids but small-grid novelty remains permissive
ok 97 - very close solution patterns are rejected on larger grids but small-grid novelty remains permissive
  ---
  duration_ms: 9.112257
  type: 'test'
  ...
# Subtest: solution-pattern comparison ignores different grid dimensions
ok 98 - solution-pattern comparison ignores different grid dimensions
  ---
  duration_ms: 7.357706
  type: 'test'
  ...
# Subtest: adaptive candidate batches avoid exact symmetry repeats and report pattern novelty
ok 99 - adaptive candidate batches avoid exact symmetry repeats and report pattern novelty
  ---
  duration_ms: 172.531371
  type: 'test'
  ...
# Subtest: generator rejects a previously seen seeded solution before expensive validation
ok 100 - generator rejects a previously seen seeded solution before expensive validation
  ---
  duration_ms: 22.256071
  type: 'test'
  ...
# Subtest: saved seeded puzzles can still be reconstructed even when their own solution-pattern signature is in history
ok 101 - saved seeded puzzles can still be reconstructed even when their own solution-pattern signature is in history
  ---
  duration_ms: 7.496081
  type: 'test'
  ...
# Subtest: solution validator accepts 15x15 and rejects 16x16
ok 102 - solution validator accepts 15x15 and rejects 16x16
  ---
  duration_ms: 2.012907
  type: 'test'
  ...
# Subtest: solver emits named human-logic traces without changing its solving result
ok 103 - solver emits named human-logic traces without changing its solving result
  ---
  duration_ms: 4.304955
  type: 'test'
  ...
# Subtest: difficulty analyser exposes its provisional deterministic solver scope
ok 104 - difficulty analyser exposes its provisional deterministic solver scope
  ---
  duration_ms: 1.707141
  type: 'test'
  ...
# Subtest: single-cell contradiction proof solves a unique puzzle that basic line logic stalls on
ok 105 - single-cell contradiction proof solves a unique puzzle that basic line logic stalls on
  ---
  duration_ms: 5.192599
  type: 'test'
  ...
# Subtest: two-cell forcing proves shared values only after checking all four combinations
ok 106 - two-cell forcing proves shared values only after checking all four combinations
  ---
  duration_ms: 5.87891
  type: 'test'
  ...
# Subtest: adaptive generator can create a 15x15 unique, human-logic-solvable puzzle
ok 107 - adaptive generator can create a 15x15 unique, human-logic-solvable puzzle
  ---
  duration_ms: 183.975369
  type: 'test'
  ...
# Subtest: complete candidate boards that violate a row clue are rejected as contradictions
ok 108 - complete candidate boards that violate a row clue are rejected as contradictions
  ---
  duration_ms: 0.204437
  type: 'test'
  ...
# Subtest: seeded puzzles across the supported range preserve clue, uniqueness, solver and replay invariants
ok 109 - seeded puzzles across the supported range preserve clue, uniqueness, solver and replay invariants
  ---
  duration_ms: 104.363819
  type: 'test'
  ...
# Subtest: every advertised human technique is implemented and modelled
ok 110 - every advertised human technique is implemented and modelled
  ---
  duration_ms: 13.757918
  type: 'test'
  ...
# Subtest: solver distinguishes invalid input, proven contradiction, ordinary stall and exhausted proof budget
ok 111 - solver distinguishes invalid input, proven contradiction, ordinary stall and exhausted proof budget
  ---
  duration_ms: 6.937536
  type: 'test'
  ...
# Subtest: adversarial low-budget solver profiles never invent a contradiction or commit a wrong cell
ok 112 - adversarial low-budget solver profiles never invent a contradiction or commit a wrong cell
  ---
  duration_ms: 532.172554
  type: 'test'
  ...
# Subtest: v1.3 deterministic reference corpus covers all eleven square sizes
ok 113 - v1.3 deterministic reference corpus covers all eleven square sizes
  ---
  duration_ms: 1.6522
  type: 'test'
  ...
# Subtest: all 55 reference puzzles remain clue-consistent, unique and solvable under recorded human-logic budgets
ok 114 - all 55 reference puzzles remain clue-consistent, unique and solvable under recorded human-logic budgets
  ---
  duration_ms: 141.997819
  type: 'test'
  ...
# Subtest: offline app shell includes the new adaptive generator module
ok 115 - offline app shell includes the new adaptive generator module
  ---
  duration_ms: 7.759361
  type: 'test'
  ...
# Subtest: manifest icon paths resolve to packaged NonoDream icons
ok 116 - manifest icon paths resolve to packaged NonoDream icons
  ---
  duration_ms: 4.843086
  type: 'test'
  ...
# Subtest: game entrypoint imports the production adaptive generator
ok 117 - game entrypoint imports the production adaptive generator
  ---
  duration_ms: 1.733293
  type: 'test'
  ...
# Subtest: every offline app-shell asset exists in the packaged project
ok 118 - every offline app-shell asset exists in the packaged project
  ---
  duration_ms: 25.933862
  type: 'test'
  ...
# Subtest: settings explain the local adaptive profile and expose separate learning-only and full-game resets
ok 119 - settings explain the local adaptive profile and expose separate learning-only and full-game resets
  ---
  duration_ms: 2.4454
  type: 'test'
  ...
# Subtest: historical v1.3 product contract and current release metadata remain complete
ok 120 - historical v1.3 product contract and current release metadata remain complete
  ---
  duration_ms: 32.927389
  type: 'test'
  ...
# Subtest: active-time and interaction telemetry are wired into gameplay and persistence
ok 121 - active-time and interaction telemetry are wired into gameplay and persistence
  ---
  duration_ms: 4.933941
  type: 'test'
  ...
# Subtest: v1.4 historical release documentation remains complete
ok 122 - v1.4 historical release documentation remains complete
  ---
  duration_ms: 3.375527
  type: 'test'
  ...
# Subtest: v1.5 adaptive progression uses clean pace acceleration and comfortable grid feedback
ok 123 - v1.5 adaptive progression uses clean pace acceleration and comfortable grid feedback
  ---
  duration_ms: 5.552805
  type: 'test'
  ...
# Subtest: v1.5 release metadata and fast-lane progression benchmark are packaged
ok 124 - v1.5 release metadata and fast-lane progression benchmark are packaged
  ---
  duration_ms: 10.037758
  type: 'test'
  ...
# Subtest: v1.6 cold-start placement and engine-relative difficulty calibration are packaged
ok 125 - v1.6 cold-start placement and engine-relative difficulty calibration are packaged
  ---
  duration_ms: 5.20244
  type: 'test'
  ...
# Subtest: v1.8 independent oracle release artifacts and honest scope are packaged
ok 126 - v1.8 independent oracle release artifacts and honest scope are packaged
  ---
  duration_ms: 5.383794
  type: 'test'
  ...
# Subtest: v1.10 full-range verification and performance artifacts are packaged
ok 127 - v1.10 full-range verification and performance artifacts are packaged
  ---
  duration_ms: 9.860637
  type: 'test'
  ...
# Subtest: 15x15 board fits the available layout box across representative screen sizes
ok 128 - 15x15 board fits the available layout box across representative screen sizes
  ---
  duration_ms: 1.262191
  type: 'test'
  ...
# Subtest: responsive shell defines safe-area, compact-landscape and reduced-motion support
ok 129 - responsive shell defines safe-area, compact-landscape and reduced-motion support
  ---
  duration_ms: 7.522762
  type: 'test'
  ...
# Subtest: board gestures preserve the intended native-app feel without browser pinch zoom
ok 130 - board gestures preserve the intended native-app feel without browser pinch zoom
  ---
  duration_ms: 2.789327
  type: 'test'
  ...
1..130
# tests 130
# suites 0
# pass 130
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 10105.958512
