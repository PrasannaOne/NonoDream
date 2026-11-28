
> nonodream@1.13.0 test
> node --test tests/*.test.js

TAP version 13
# Subtest: foreground timer accumulates only active intervals across background pauses
ok 1 - foreground timer accumulates only active intervals across background pauses
  ---
  duration_ms: 1.032872
  type: 'test'
  ...
# Subtest: foreground timer never subtracts time if a monotonic reading regresses
ok 2 - foreground timer never subtracts time if a monotonic reading regresses
  ---
  duration_ms: 0.200832
  type: 'test'
  ...
# Subtest: old wall-clock startedAtMs is never interpreted as active play duration
ok 3 - old wall-clock startedAtMs is never interpreted as active play duration
  ---
  duration_ms: 0.267071
  type: 'test'
  ...
# Subtest: active elapsed time is bounded and safely migrated in progress snapshots
ok 4 - active elapsed time is bounded and safely migrated in progress snapshots
  ---
  duration_ms: 0.956988
  type: 'test'
  ...
# Subtest: cross and fill behaviour is retained as separate player evidence
ok 5 - cross and fill behaviour is retained as separate player evidence
  ---
  duration_ms: 0.55902
  type: 'test'
  ...
# Subtest: recent player outcomes preserve fill, cross and completed-line telemetry
ok 6 - recent player outcomes preserve fill, cross and completed-line telemetry
  ---
  duration_ms: 1.55022
  type: 'test'
  ...
# Subtest: target difficulty percentile rises with Bayesian mastery
ok 7 - target difficulty percentile rises with Bayesian mastery
  ---
  duration_ms: 1.595077
  type: 'test'
  ...
# Subtest: candidate ranking selects a lower or higher reasoning score by target percentile
ok 8 - candidate ranking selects a lower or higher reasoning score by target percentile
  ---
  duration_ms: 0.150526
  type: 'test'
  ...
# Subtest: clue-rhythm novelty breaks ties only after equal reasoning and solution novelty
ok 9 - clue-rhythm novelty breaks ties only after equal reasoning and solution novelty
  ---
  duration_ms: 0.125037
  type: 'test'
  ...
# Subtest: expert background candidate pool expands only after strong mastery or repeated advanced-technique evidence
ok 10 - expert background candidate pool expands only after strong mastery or repeated advanced-technique evidence
  ---
  duration_ms: 0.22576
  type: 'test'
  ...
# Subtest: generation reasoning budgets grow conservatively with Bayesian mastery
ok 11 - generation reasoning budgets grow conservatively with Bayesian mastery
  ---
  duration_ms: 0.417167
  type: 'test'
  ...
# Subtest: experienced Bayesian profile can unlock bounded nested line-pattern generation
ok 12 - experienced Bayesian profile can unlock bounded nested line-pattern generation
  ---
  duration_ms: 84.478156
  type: 'test'
  ...
# Subtest: adaptive generation rejects unsupported nested proof depth
ok 13 - adaptive generation rejects unsupported nested proof depth
  ---
  duration_ms: 0.540412
  type: 'test'
  ...
# Subtest: adaptive generator evaluates and selects a validated 15x15 candidate batch
ok 14 - adaptive generator evaluates and selects a validated 15x15 candidate batch
  ---
  duration_ms: 419.906827
  type: 'test'
  ...
# Subtest: adaptive generation rejects invalid reasoning budgets instead of silently changing them
ok 15 - adaptive generation rejects invalid reasoning budgets instead of silently changing them
  ---
  duration_ms: 0.617728
  type: 'test'
  ...
# Subtest: advanced reasoning budgets require their own Bayesian skill exposure after the first sampling puzzle
ok 16 - advanced reasoning budgets require their own Bayesian skill exposure after the first sampling puzzle
  ---
  duration_ms: 0.613943
  type: 'test'
  ...
# Subtest: adaptive generation validates every supported grid size from 5x5 through 15x15
ok 17 - adaptive generation validates every supported grid size from 5x5 through 15x15
  ---
  duration_ms: 57.486729
  type: 'test'
  ...
# Subtest: human difficulty ratings adjust candidate choice without overriding the mastery prior
ok 18 - human difficulty ratings adjust candidate choice without overriding the mastery prior
  ---
  duration_ms: 0.369805
  type: 'test'
  ...
# Subtest: adaptive generation reports and applies optional human difficulty feedback
ok 19 - adaptive generation reports and applies optional human difficulty feedback
  ---
  duration_ms: 2.328029
  type: 'test'
  ...
# Subtest: clean active-time pace moves fast players to harder candidates sooner, but about-right feedback holds challenge
ok 20 - clean active-time pace moves fast players to harder candidates sooner, but about-right feedback holds challenge
  ---
  duration_ms: 0.10617
  type: 'test'
  ...
# Subtest: candidate ranking uses the size-normalised engine percentile when calibration is available
ok 21 - candidate ranking uses the size-normalised engine percentile when calibration is available
  ---
  duration_ms: 0.132399
  type: 'test'
  ...
# Subtest: three-line reasoning is introduced only at high mastery and then follows its own readiness evidence
ok 22 - three-line reasoning is introduced only at high mastery and then follows its own readiness evidence
  ---
  duration_ms: 0.147732
  type: 'test'
  ...
# Subtest: adaptive generation rejects an out-of-range three-line proof budget
ok 23 - adaptive generation rejects an out-of-range three-line proof budget
  ---
  duration_ms: 0.129384
  type: 'test'
  ...
# Subtest: preload identity is pinned to the Bayesian-selected grid size
ok 24 - preload identity is pinned to the Bayesian-selected grid size
  ---
  duration_ms: 1.745072
  type: 'test'
  ...
# Subtest: candidate pool size is part of deterministic preload identity
ok 25 - candidate pool size is part of deterministic preload identity
  ---
  duration_ms: 1.090779
  type: 'test'
  ...
# Subtest: worker-side generator honours the requested adaptive size
ok 26 - worker-side generator honours the requested adaptive size
  ---
  duration_ms: 105.321744
  type: 'test'
  ...
# Subtest: preloader retains the selected puzzle analysis and candidate metadata
ok 27 - preloader retains the selected puzzle analysis and candidate metadata
  ---
  duration_ms: 2.940219
  type: 'test'
  ...
# Subtest: solution-pattern history is part of preload identity and is passed to the worker generator
ok 28 - solution-pattern history is part of preload identity and is passed to the worker generator
  ---
  duration_ms: 1.589078
  type: 'test'
  ...
# Subtest: clue-pattern history changes preload identity independently of solution-pattern history
ok 29 - clue-pattern history changes preload identity independently of solution-pattern history
  ---
  duration_ms: 0.230005
  type: 'test'
  ...
# Subtest: difficulty feedback is part of preload identity and reaches worker generation
ok 30 - difficulty feedback is part of preload identity and reaches worker generation
  ---
  duration_ms: 5.867607
  type: 'test'
  ...
# Subtest: pace signal is included in preload identity and reaches worker difficulty selection
ok 31 - pace signal is included in preload identity and reaches worker difficulty selection
  ---
  duration_ms: 4.916728
  type: 'test'
  ...
# Subtest: fast accurate expert fast-tracks across several grid sizes
ok 32 - fast accurate expert fast-tracks across several grid sizes
  ---
  duration_ms: 2.986929
  type: 'test'
  ...
# Subtest: slow but accurate players progress steadily and are never penalised for time
ok 33 - slow but accurate players progress steadily and are never penalised for time
  ---
  duration_ms: 0.428875
  type: 'test'
  ...
# Subtest: fast but inaccurate play does not unlock the fast lane
ok 34 - fast but inaccurate play does not unlock the fast lane
  ---
  duration_ms: 0.429356
  type: 'test'
  ...
# Subtest: multi-size fast lane requires measured fill and cross accuracy, not speed and global evidence alone
ok 35 - multi-size fast lane requires measured fill and cross accuracy, not speed and global evidence alone
  ---
  duration_ms: 0.443707
  type: 'test'
  ...
# Subtest: legacy fast outcomes without fill/cross accuracy remain on steady progression
ok 36 - legacy fast outcomes without fill/cross accuracy remain on steady progression
  ---
  duration_ms: 0.894895
  type: 'test'
  ...
# Subtest: missing time data never creates a speed bonus or a time penalty
ok 37 - missing time data never creates a speed bonus or a time penalty
  ---
  duration_ms: 0.183426
  type: 'test'
  ...
# Subtest: one about-right rating establishes a remembered soft comfortable-size preference
ok 38 - one about-right rating establishes a remembered soft comfortable-size preference
  ---
  duration_ms: 0.583197
  type: 'test'
  ...
# Subtest: comfortable-size preference is released by a too-easy rating
ok 39 - comfortable-size preference is released by a too-easy rating
  ---
  duration_ms: 0.540602
  type: 'test'
  ...
# Subtest: repeated difficult outcomes hold grid size instead of bouncing players backwards
ok 40 - repeated difficult outcomes hold grid size instead of bouncing players backwards
  ---
  duration_ms: 0.402335
  type: 'test'
  ...
# Subtest: a struggling player graduates one grid size after three completed boards at the same size
ok 41 - a struggling player graduates one grid size after three completed boards at the same size
  ---
  duration_ms: 4.672312
  type: 'test'
  ...
# Subtest: progression never exceeds supported grid bounds
ok 42 - progression never exceeds supported grid bounds
  ---
  duration_ms: 0.308123
  type: 'test'
  ...
# Subtest: new player starts with a conservative prior and neutral 7x7 grid
ok 43 - new player starts with a conservative prior and neutral 7x7 grid
  ---
  duration_ms: 1.694196
  type: 'test'
  ...
# Subtest: incomplete puzzles do not count as failures
ok 44 - incomplete puzzles do not count as failures
  ---
  duration_ms: 0.396355
  type: 'test'
  ...
# Subtest: clean completions increase mastery evidence
ok 45 - clean completions increase mastery evidence
  ---
  duration_ms: 0.746292
  type: 'test'
  ...
# Subtest: hints and mistakes reduce the strength of success evidence
ok 46 - hints and mistakes reduce the strength of success evidence
  ---
  duration_ms: 0.277898
  type: 'test'
  ...
# Subtest: slow or untimed clean play progresses steadily and remains inside supported grid bounds
ok 47 - slow or untimed clean play progresses steadily and remains inside supported grid bounds
  ---
  duration_ms: 15.398415
  type: 'test'
  ...
# Subtest: malformed player models are normalised safely
ok 48 - malformed player models are normalised safely
  ---
  duration_ms: 0.189625
  type: 'test'
  ...
# Subtest: completion evidence is normalised for grid area and action volume
ok 49 - completion evidence is normalised for grid area and action volume
  ---
  duration_ms: 0.158298
  type: 'test'
  ...
# Subtest: elapsed time is retained for future calibration but does not penalise slower players
ok 50 - elapsed time is retained for future calibration but does not penalise slower players
  ---
  duration_ms: 0.185209
  type: 'test'
  ...
# Subtest: optional difficulty feedback is stored locally, bounded, and replaceable for the same puzzle
ok 51 - optional difficulty feedback is stored locally, bounded, and replaceable for the same puzzle
  ---
  duration_ms: 0.630468
  type: 'test'
  ...
# Subtest: old player-model saves migrate without losing Bayesian evidence and start with empty ratings
ok 52 - old player-model saves migrate without losing Bayesian evidence and start with empty ratings
  ---
  duration_ms: 0.810758
  type: 'test'
  ...
# Subtest: difficulty feedback is bounded, recent-weighted, and independent of grid-size mastery
ok 53 - difficulty feedback is bounded, recent-weighted, and independent of grid-size mastery
  ---
  duration_ms: 0.305769
  type: 'test'
  ...
# Subtest: repeated human difficulty feedback gently nudges grid size by one step
ok 54 - repeated human difficulty feedback gently nudges grid size by one step
  ---
  duration_ms: 0.294503
  type: 'test'
  ...
# Subtest: difficulty feedback grid nudges respect the 5x5 and 15x15 boundaries
ok 55 - difficulty feedback grid nudges respect the 5x5 and 15x15 boundaries
  ---
  duration_ms: 0.23999
  type: 'test'
  ...
# Subtest: mixed difficulty ratings do not force a grid-size nudge
ok 56 - mixed difficulty ratings do not force a grid-size nudge
  ---
  duration_ms: 0.197006
  type: 'test'
  ...
# Subtest: malformed difficulty-feedback records are dropped during model normalisation
ok 57 - malformed difficulty-feedback records are dropped during model normalisation
  ---
  duration_ms: 0.116305
  type: 'test'
  ...
# Subtest: schema-4 feedback saves migrate to schema 10 without losing ratings or Bayesian evidence
ok 58 - schema-4 feedback saves migrate to schema 10 without losing ratings or Bayesian evidence
  ---
  duration_ms: 0.100491
  type: 'test'
  ...
# Subtest: repeated ratings create a one-shot grid adjustment that can be consumed
ok 59 - repeated ratings create a one-shot grid adjustment that can be consumed
  ---
  duration_ms: 0.25989
  type: 'test'
  ...
# Subtest: schema-9 player models preserve prior technique evidence and add a neutral three-line prior
ok 60 - schema-9 player models preserve prior technique evidence and add a neutral three-line prior
  ---
  duration_ms: 0.110456
  type: 'test'
  ...
# Subtest: clue signatures are valid, compact and expose a fixed normalised feature vector
ok 61 - clue signatures are valid, compact and expose a fixed normalised feature vector
  ---
  duration_ms: 12.072112
  type: 'test'
  ...
# Subtest: clue rhythm is invariant under rotation and row/column transpose
ok 62 - clue rhythm is invariant under rotation and row/column transpose
  ---
  duration_ms: 0.966022
  type: 'test'
  ...
# Subtest: clue novelty compares different supported grid sizes using normalised clue structure
ok 63 - clue novelty compares different supported grid sizes using normalised clue structure
  ---
  duration_ms: 1.874707
  type: 'test'
  ...
# Subtest: clue history rejects malformed signatures, de-duplicates and remains bounded
ok 64 - clue history rejects malformed signatures, de-duplicates and remains bounded
  ---
  duration_ms: 10.105437
  type: 'test'
  ...
# Subtest: a new player starts directly on a neutral 7x7 board without self-classification
ok 65 - a new player starts directly on a neutral 7x7 board without self-classification
  ---
  duration_ms: 1.690891
  type: 'test'
  ...
# Subtest: legacy v1.6 self-placement metadata is discarded on migration
ok 66 - legacy v1.6 self-placement metadata is discarded on migration
  ---
  duration_ms: 0.137066
  type: 'test'
  ...
# Subtest: observed gameplay takes over naturally after the first completion
ok 67 - observed gameplay takes over naturally after the first completion
  ---
  duration_ms: 1.210539
  type: 'test'
  ...
# Subtest: engine difficulty calibration contains 40 valid deterministic samples for every grid size
ok 68 - engine difficulty calibration contains 40 valid deterministic samples for every grid size
  ---
  duration_ms: 1.482478
  type: 'test'
  ...
# Subtest: calibrated engine-relative percentile is monotonic and anchored near the reference quantiles
ok 69 - calibrated engine-relative percentile is monotonic and anchored near the reference quantiles
  ---
  duration_ms: 1.669318
  type: 'test'
  ...
# Subtest: calibration rejects unknown sizes and non-finite reasoning scores
ok 70 - calibration rejects unknown sizes and non-finite reasoning scores
  ---
  duration_ms: 0.521674
  type: 'test'
  ...
# Subtest: difficulty analyser exposes size-normalised engine percentile without claiming human calibration
ok 71 - difficulty analyser exposes size-normalised engine percentile without claiming human calibration
  ---
  duration_ms: 3.944577
  type: 'test'
  ...
# Subtest: hand-reviewed human-reasoning benchmark fixtures stay unique, clue-consistent and deduction-solvable
ok 72 - hand-reviewed human-reasoning benchmark fixtures stay unique, clue-consistent and deduction-solvable
  ---
  duration_ms: 22.636007
  type: 'test'
  ...
# Subtest: single-cell contradiction proof retains the line-deduction trail and final conflict
ok 73 - single-cell contradiction proof retains the line-deduction trail and final conflict
  ---
  duration_ms: 0.928295
  type: 'test'
  ...
# Subtest: two-cell proof preserves why each rejected combination failed
ok 74 - two-cell proof preserves why each rejected combination failed
  ---
  duration_ms: 0.584087
  type: 'test'
  ...
# Subtest: line-pattern proof rejects only contradicted complete arrangements
ok 75 - line-pattern proof rejects only contradicted complete arrangements
  ---
  duration_ms: 0.463366
  type: 'test'
  ...
# Subtest: nested line-pattern proof solves a unique puzzle that stalls with one proof layer
ok 76 - nested line-pattern proof solves a unique puzzle that stalls with one proof layer
  ---
  duration_ms: 4.95105
  type: 'test'
  ...
# Subtest: paired-line consistency solves a unique puzzle that ordinary line deductions cannot finish
ok 77 - paired-line consistency solves a unique puzzle that ordinary line deductions cannot finish
  ---
  duration_ms: 0.448063
  type: 'test'
  ...
# Subtest: independent row-mask oracle differentially verifies seeded generated puzzles
ok 78 - independent row-mask oracle differentially verifies seeded generated puzzles
  ---
  duration_ms: 88.382138
  type: 'test'
  ...
# Subtest: independent oracle verifies 8x8 through 10x10 with strict per-case node budgets
ok 79 - independent oracle verifies 8x8 through 10x10 with strict per-case node budgets
  ---
  duration_ms: 326.203317
  type: 'test'
  ...
# Subtest: independent oracle reports bounded-out separately from a proven solution count
ok 80 - independent oracle reports bounded-out separately from a proven solution count
  ---
  duration_ms: 10.902374
  type: 'test'
  ...
# Subtest: independent row-mask oracle extends exact differential checks through 15x15
ok 81 - independent row-mask oracle extends exact differential checks through 15x15
  ---
  duration_ms: 6508.831659
  type: 'test'
  ...
# Subtest: independent oracle chooses the lower-branching orientation without changing exact counts
ok 82 - independent oracle chooses the lower-branching orientation without changing exact counts
  ---
  duration_ms: 0.320752
  type: 'test'
  ...
# Subtest: old Nonogram workspace is migrated into the NonoDream save key
ok 83 - old Nonogram workspace is migrated into the NonoDream save key
  ---
  duration_ms: 1.588597
  type: 'test'
  ...
# Subtest: paired-line check budgets are strict and partial work never becomes a false deduction
ok 84 - paired-line check budgets are strict and partial work never becomes a false deduction
  ---
  duration_ms: 3.814151
  type: 'test'
  ...
# Subtest: paired-line proof is repeatable and respects the configured probe ceiling
ok 85 - paired-line proof is repeatable and respects the configured probe ceiling
  ---
  duration_ms: 1.385232
  type: 'test'
  ...
# Subtest: bounded paired-line propagation never contradicts or solves a different seeded solution
ok 86 - bounded paired-line propagation never contradicts or solves a different seeded solution
  ---
  duration_ms: 53.175956
  type: 'test'
  ...
# Subtest: legacy global-only Bayesian saves migrate without losing evidence
ok 87 - legacy global-only Bayesian saves migrate without losing evidence
  ---
  duration_ms: 0.99849
  type: 'test'
  ...
# Subtest: technique readiness updates only for techniques exposed by completed puzzles
ok 88 - technique readiness updates only for techniques exposed by completed puzzles
  ---
  duration_ms: 1.187144
  type: 'test'
  ...
# Subtest: paired-line readiness receives evidence only when paired-line consistency appears in a solved puzzle trace
ok 89 - paired-line readiness receives evidence only when paired-line consistency appears in a solved puzzle trace
  ---
  duration_ms: 0.315594
  type: 'test'
  ...
# Subtest: assisted completion gives weaker technique evidence than a clean completion
ok 90 - assisted completion gives weaker technique evidence than a clean completion
  ---
  duration_ms: 0.474703
  type: 'test'
  ...
# Subtest: unseen advanced skills do not drag down a beginner cold start
ok 91 - unseen advanced skills do not drag down a beginner cold start
  ---
  duration_ms: 0.276475
  type: 'test'
  ...
# Subtest: adaptive mastery responds to technique evidence and the controller remains gradual
ok 92 - adaptive mastery responds to technique evidence and the controller remains gradual
  ---
  duration_ms: 12.599404
  type: 'test'
  ...
# Subtest: a struggling player does not move backwards and can graduate slowly after repeated completions
ok 93 - a struggling player does not move backwards and can graduate slowly after repeated completions
  ---
  duration_ms: 0.482305
  type: 'test'
  ...
# Subtest: three-line readiness receives evidence only after its technique appears in a completed puzzle trace
ok 94 - three-line readiness receives evidence only after its technique appears in a completed puzzle trace
  ---
  duration_ms: 0.20632
  type: 'test'
  ...
# Subtest: progress accepts 15x15 snapshots and retains action counters
ok 95 - progress accepts 15x15 snapshots and retains action counters
  ---
  duration_ms: 1.58359
  type: 'test'
  ...
# Subtest: full game reset clears canonical and legacy progress but preserves the separate theme preference
ok 96 - full game reset clears canonical and legacy progress but preserves the separate theme preference
  ---
  duration_ms: 0.748675
  type: 'test'
  ...
# Subtest: completed journeys persist a bounded solution-pattern history and old saves migrate empty
ok 97 - completed journeys persist a bounded solution-pattern history and old saves migrate empty
  ---
  duration_ms: 11.637018
  type: 'test'
  ...
# Subtest: clue-pattern history migrates empty and remains bounded in progress saves
ok 98 - clue-pattern history migrates empty and remains bounded in progress saves
  ---
  duration_ms: 0.529716
  type: 'test'
  ...
# Subtest: v0.8 canonical save migrates into v0.9 while preserving journey progress and adding an empty clue history
ok 99 - v0.8 canonical save migrates into v0.9 while preserving journey progress and adding an empty clue history
  ---
  duration_ms: 0.286962
  type: 'test'
  ...
# Subtest: legacy v0.8 standalone progress is migrated into the current game profile without losing progress
ok 100 - legacy v0.8 standalone progress is migrated into the current game profile without losing progress
  ---
  duration_ms: 0.398108
  type: 'test'
  ...
# Subtest: solution-pattern signature is invariant under all rotations and reflections
ok 101 - solution-pattern signature is invariant under all rotations and reflections
  ---
  duration_ms: 4.264078
  type: 'test'
  ...
# Subtest: solution-pattern signatures are validated and canonical histories are bounded
ok 102 - solution-pattern signatures are validated and canonical histories are bounded
  ---
  duration_ms: 3.049533
  type: 'test'
  ...
# Subtest: exact rotated or reflected solution grids are rejected even on small grids
ok 103 - exact rotated or reflected solution grids are rejected even on small grids
  ---
  duration_ms: 0.474874
  type: 'test'
  ...
# Subtest: very close solution patterns are rejected on larger grids but small-grid novelty remains permissive
ok 104 - very close solution patterns are rejected on larger grids but small-grid novelty remains permissive
  ---
  duration_ms: 0.831219
  type: 'test'
  ...
# Subtest: solution-pattern comparison ignores different grid dimensions
ok 105 - solution-pattern comparison ignores different grid dimensions
  ---
  duration_ms: 1.345412
  type: 'test'
  ...
# Subtest: adaptive candidate batches avoid exact symmetry repeats and report pattern novelty
ok 106 - adaptive candidate batches avoid exact symmetry repeats and report pattern novelty
  ---
  duration_ms: 40.010727
  type: 'test'
  ...
# Subtest: generator rejects a previously seen seeded solution before expensive validation
ok 107 - generator rejects a previously seen seeded solution before expensive validation
  ---
  duration_ms: 4.567414
  type: 'test'
  ...
# Subtest: saved seeded puzzles can still be reconstructed even when their own solution-pattern signature is in history
ok 108 - saved seeded puzzles can still be reconstructed even when their own solution-pattern signature is in history
  ---
  duration_ms: 3.588984
  type: 'test'
  ...
# Subtest: solution validator accepts 15x15 and rejects 16x16
ok 109 - solution validator accepts 15x15 and rejects 16x16
  ---
  duration_ms: 1.333494
  type: 'test'
  ...
# Subtest: solver emits named human-logic traces without changing its solving result
ok 110 - solver emits named human-logic traces without changing its solving result
  ---
  duration_ms: 2.853298
  type: 'test'
  ...
# Subtest: difficulty analyser exposes its provisional deterministic solver scope
ok 111 - difficulty analyser exposes its provisional deterministic solver scope
  ---
  duration_ms: 1.654747
  type: 'test'
  ...
# Subtest: single-cell contradiction proof solves a unique puzzle that basic line logic stalls on
ok 112 - single-cell contradiction proof solves a unique puzzle that basic line logic stalls on
  ---
  duration_ms: 3.375964
  type: 'test'
  ...
# Subtest: two-cell forcing proves shared values only after checking all four combinations
ok 113 - two-cell forcing proves shared values only after checking all four combinations
  ---
  duration_ms: 1.980336
  type: 'test'
  ...
# Subtest: adaptive generator can create a 15x15 unique, human-logic-solvable puzzle
ok 114 - adaptive generator can create a 15x15 unique, human-logic-solvable puzzle
  ---
  duration_ms: 124.27105
  type: 'test'
  ...
# Subtest: complete candidate boards that violate a row clue are rejected as contradictions
ok 115 - complete candidate boards that violate a row clue are rejected as contradictions
  ---
  duration_ms: 0.227962
  type: 'test'
  ...
# Subtest: seeded puzzles across the supported range preserve clue, uniqueness, solver and replay invariants
ok 116 - seeded puzzles across the supported range preserve clue, uniqueness, solver and replay invariants
  ---
  duration_ms: 52.594091
  type: 'test'
  ...
# Subtest: every advertised human technique is implemented and modelled
ok 117 - every advertised human technique is implemented and modelled
  ---
  duration_ms: 7.558925
  type: 'test'
  ...
# Subtest: solver distinguishes invalid input, proven contradiction, ordinary stall and exhausted proof budget
ok 118 - solver distinguishes invalid input, proven contradiction, ordinary stall and exhausted proof budget
  ---
  duration_ms: 1.116759
  type: 'test'
  ...
# Subtest: adversarial low-budget solver profiles never invent a contradiction or commit a wrong cell
ok 119 - adversarial low-budget solver profiles never invent a contradiction or commit a wrong cell
  ---
  duration_ms: 225.45081
  type: 'test'
  ...
# Subtest: randomized known-solution partial boards never trigger false contradictions or wrong deductions
ok 120 - randomized known-solution partial boards never trigger false contradictions or wrong deductions
  ---
  duration_ms: 420.258822
  type: 'test'
  ...
# Subtest: three-line consistency proves a forced cell where ordinary line logic stalls
ok 121 - three-line consistency proves a forced cell where ordinary line logic stalls
  ---
  duration_ms: 1.017629
  type: 'test'
  ...
# Subtest: three-line proof-budget exhaustion preserves untested tuples and never invents contradiction
ok 122 - three-line proof-budget exhaustion preserves untested tuples and never invents contradiction
  ---
  duration_ms: 0.167892
  type: 'test'
  ...
# Subtest: v1.3 deterministic reference corpus covers all eleven square sizes
ok 123 - v1.3 deterministic reference corpus covers all eleven square sizes
  ---
  duration_ms: 0.899893
  type: 'test'
  ...
# Subtest: all 55 reference puzzles remain clue-consistent, unique and solvable under recorded human-logic budgets
ok 124 - all 55 reference puzzles remain clue-consistent, unique and solvable under recorded human-logic budgets
  ---
  duration_ms: 70.224391
  type: 'test'
  ...
# Subtest: offline app shell includes the new adaptive generator module
ok 125 - offline app shell includes the new adaptive generator module
  ---
  duration_ms: 5.0572
  type: 'test'
  ...
# Subtest: manifest icon paths resolve to packaged NonoDream icons
ok 126 - manifest icon paths resolve to packaged NonoDream icons
  ---
  duration_ms: 1.744192
  type: 'test'
  ...
# Subtest: experienced player profiles request a wider worker candidate pool while foreground fallback stays bounded
ok 127 - experienced player profiles request a wider worker candidate pool while foreground fallback stays bounded
  ---
  duration_ms: 0.624018
  type: 'test'
  ...
# Subtest: game entrypoint imports the production adaptive generator
ok 128 - game entrypoint imports the production adaptive generator
  ---
  duration_ms: 0.655976
  type: 'test'
  ...
# Subtest: every offline app-shell asset exists in the packaged project
ok 129 - every offline app-shell asset exists in the packaged project
  ---
  duration_ms: 10.378897
  type: 'test'
  ...
# Subtest: settings explain the local adaptive profile and expose separate learning-only and full-game resets
ok 130 - settings explain the local adaptive profile and expose separate learning-only and full-game resets
  ---
  duration_ms: 1.130849
  type: 'test'
  ...
# Subtest: historical v1.3 product contract and current release metadata remain complete
ok 131 - historical v1.3 product contract and current release metadata remain complete
  ---
  duration_ms: 12.984203
  type: 'test'
  ...
# Subtest: active-time and interaction telemetry are wired into gameplay and persistence
ok 132 - active-time and interaction telemetry are wired into gameplay and persistence
  ---
  duration_ms: 2.901991
  type: 'test'
  ...
# Subtest: v1.4 historical release documentation remains complete
ok 133 - v1.4 historical release documentation remains complete
  ---
  duration_ms: 3.80602
  type: 'test'
  ...
# Subtest: v1.5 adaptive progression uses clean pace acceleration and comfortable grid feedback
ok 134 - v1.5 adaptive progression uses clean pace acceleration and comfortable grid feedback
  ---
  duration_ms: 1.395718
  type: 'test'
  ...
# Subtest: v1.5 release metadata and fast-lane progression benchmark are packaged
ok 135 - v1.5 release metadata and fast-lane progression benchmark are packaged
  ---
  duration_ms: 7.970477
  type: 'test'
  ...
# Subtest: v1.6 cold-start placement and engine-relative difficulty calibration are packaged
ok 136 - v1.6 cold-start placement and engine-relative difficulty calibration are packaged
  ---
  duration_ms: 3.522503
  type: 'test'
  ...
# Subtest: v1.8 independent oracle release artifacts and honest scope are packaged
ok 137 - v1.8 independent oracle release artifacts and honest scope are packaged
  ---
  duration_ms: 1.090549
  type: 'test'
  ...
# Subtest: v1.10 full-range verification and performance artifacts are packaged
ok 138 - v1.10 full-range verification and performance artifacts are packaged
  ---
  duration_ms: 6.856273
  type: 'test'
  ...
# Subtest: v1.11 randomized proof-soundness assurance is packaged and accurately scoped
ok 139 - v1.11 randomized proof-soundness assurance is packaged and accurately scoped
  ---
  duration_ms: 4.820765
  type: 'test'
  ...
# Subtest: v1.13 three-line reasoning, bounded Worker budget and schema migration are packaged
ok 140 - v1.13 three-line reasoning, bounded Worker budget and schema migration are packaged
  ---
  duration_ms: 1.655498
  type: 'test'
  ...
# Subtest: 15x15 board fits the available layout box across representative screen sizes
ok 141 - 15x15 board fits the available layout box across representative screen sizes
  ---
  duration_ms: 0.743417
  type: 'test'
  ...
# Subtest: responsive shell defines safe-area, compact-landscape and reduced-motion support
ok 142 - responsive shell defines safe-area, compact-landscape and reduced-motion support
  ---
  duration_ms: 6.500048
  type: 'test'
  ...
# Subtest: board gestures preserve the intended native-app feel without browser pinch zoom
ok 143 - board gestures preserve the intended native-app feel without browser pinch zoom
  ---
  duration_ms: 8.947356
  type: 'test'
  ...
# Subtest: bounded three-line deductions agree with 220 known valid partial boards
ok 144 - bounded three-line deductions agree with 220 known valid partial boards
  ---
  duration_ms: 137.276575
  type: 'test'
  ...
1..144
# tests 144
# suites 0
# pass 144
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 7346.492516
