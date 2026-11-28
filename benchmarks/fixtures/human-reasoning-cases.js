/**
 * Small, hand-reviewed regression set for NonoDream's current human-logic scope.
 * These fixtures are engine proofs, not a statistically calibrated difficulty set.
 */
export const HUMAN_REASONING_CASES = Object.freeze([
  Object.freeze({
    id: 'line-consensus-5x5',
    description: 'A compact puzzle completed through ordinary line-pattern and overlap deductions.',
    height: 5,
    width: 5,
    clues: Object.freeze({
      rows: Object.freeze([[2, 1], [3, 1], [3], [2], [1, 2]].map(Object.freeze)),
      columns: Object.freeze([[2, 1], [3], [3], [3], [2, 1]].map(Object.freeze))
    }),
    solution: Object.freeze([
      [true, true, false, false, true],
      [true, true, true, false, true],
      [false, true, true, true, false],
      [false, false, true, true, false],
      [true, false, false, true, true]
    ].map(Object.freeze)),
    initialBoard: null,
    options: Object.freeze({ includeTrace: true }),
    expectedTechnique: 'line-overlap'
  }),
  Object.freeze({
    id: 'single-cell-contradiction-7x7',
    description: 'Line consensus stalls; a single-cell contradiction proof unlocks the unique puzzle.',
    height: 7,
    width: 7,
    clues: Object.freeze({
      rows: Object.freeze([[2, 2], [4, 1], [1], [1, 1, 2], [1, 2], [1, 1, 1], [2]].map(Object.freeze)),
      columns: Object.freeze([[2, 1], [2, 1], [2], [1, 3], [1, 1, 1], [1, 1, 2], [2, 1]].map(Object.freeze))
    }),
    solution: Object.freeze([
      [false, true, true, false, false, true, true],
      [false, true, true, true, true, false, true],
      [true, false, false, false, false, false, false],
      [true, false, false, true, false, true, true],
      [false, true, false, true, true, false, false],
      [true, false, false, true, false, true, false],
      [false, false, false, false, true, true, false]
    ].map(Object.freeze)),
    initialBoard: null,
    options: Object.freeze({ includeTrace: true, includeProofTrails: true, allowContradictionProof: true, maxContradictionProbes: 64 }),
    expectedTechnique: 'single-cell-contradiction-proof'
  }),
  Object.freeze({
    id: 'two-cell-forcing-5x5',
    description: 'A partially solved unique puzzle needs all four two-cell combinations to force the next cells.',
    height: 5,
    width: 5,
    clues: Object.freeze({
      rows: Object.freeze([[1, 1], [3], [1], [4], [2]].map(Object.freeze)),
      columns: Object.freeze([[1, 1], [1, 2], [3], [1, 1], [1, 1]].map(Object.freeze))
    }),
    solution: Object.freeze([
      [true, false, false, false, true],
      [false, true, true, true, false],
      [false, false, true, false, false],
      [false, true, true, true, true],
      [true, true, false, false, false]
    ].map(Object.freeze)),
    initialBoard: Object.freeze([
      [-1, -1, 0, -1, -1],
      [-1, -1, -1, -1, -1],
      [-1, 0, 1, 0, -1],
      [-1, -1, -1, -1, -1],
      [1, -1, -1, -1, 0]
    ].map(Object.freeze)),
    options: Object.freeze({ includeTrace: true, includeProofTrails: true, maxForcingPairProbes: 1 }),
    expectedTechnique: 'forcing-pair-proof'
  })
  ,Object.freeze({
    id: 'line-pattern-contradiction-5x5',
    description: 'A bounded whole-line assumption disproves one complete column pattern and forces two cells.',
    height: 5,
    width: 5,
    clues: Object.freeze({
      rows: Object.freeze([[1, 1], [1, 2], [1, 3], [1, 2], [2]].map(Object.freeze)),
      columns: Object.freeze([[3], [1], [4], [4], [1, 1]].map(Object.freeze))
    }),
    solution: Object.freeze([
      [false, true, false, false, true],
      [true, false, true, true, false],
      [true, false, true, true, true],
      [true, false, true, true, false],
      [false, false, true, true, false]
    ].map(Object.freeze)),
    initialBoard: Object.freeze([
      [-1, -1, -1, -1, -1],
      [-1, -1, -1, -1, -1],
      [-1, -1, -1, -1, -1],
      [-1, -1, -1, -1, 0],
      [-1, -1, -1, -1, -1]
    ].map(Object.freeze)),
    options: Object.freeze({ includeTrace: true, maxLinePatternProbes: 4 }),
    expectedTechnique: 'line-pattern-contradiction-proof'
  })

  ,Object.freeze({
    id: 'nested-line-pattern-proof-7x7',
    description: 'A unique puzzle stalls with one line-pattern proof layer but is solved by a second bounded deterministic proof layer.',
    height: 7,
    width: 7,
    clues: Object.freeze({
      rows: Object.freeze([[1, 1], [1, 1, 1], [1], [5], [1], [3, 1], [1, 2]].map(Object.freeze)),
      columns: Object.freeze([[2], [2, 1], [1, 1, 1], [1, 1], [1, 2], [1, 1, 1], [1, 1, 1]].map(Object.freeze))
    }),
    solution: Object.freeze([
      [true, false, false, false, false, false, true],
      [true, false, true, false, false, true, false],
      [false, false, false, false, false, false, true],
      [false, true, true, true, true, true, false],
      [false, true, false, false, false, false, false],
      [false, false, true, true, true, false, true],
      [false, true, false, false, true, true, false]
    ].map(Object.freeze)),
    initialBoard: null,
    options: Object.freeze({ includeTrace: true, includeProofTrails: true, maxContradictionProbes: 0, maxForcingPairProbes: 0, maxLinePatternProbes: 16, maxLinePatternDepth: 2 }),
    expectedTechnique: 'line-pattern-contradiction-proof'
  })

  ,Object.freeze({
    id: 'paired-line-consistency-5x5',
    description: 'A unique puzzle stalls with ordinary line deductions but is solved by pruning row-pattern pairs against all crossing column domains.',
    height: 5,
    width: 5,
    clues: Object.freeze({
      rows: Object.freeze([[2], [1, 1], [1], [2, 1], [1, 1]].map(Object.freeze)),
      columns: Object.freeze([[1], [1, 1], [2], [1], [4]].map(Object.freeze))
    }),
    solution: Object.freeze([
      [false, false, false, true, true],
      [false, true, false, false, true],
      [false, false, false, false, true],
      [false, true, true, false, true],
      [true, false, true, false, false]
    ].map(Object.freeze)),
    initialBoard: null,
    options: Object.freeze({
      includeTrace: true,
      maxContradictionProbes: 0,
      maxForcingPairProbes: 0,
      maxLinePatternProbes: 0,
      maxPairedLineChecks: 20000
    }),
    expectedTechnique: 'paired-line-consistency'
  })


  ,Object.freeze({
    id: 'three-line-consistency-5x5',
    description: 'A unique partial board stalls under ordinary line logic and is solved by complete three-line tuple consistency.',
    height: 5,
    width: 5,
    clues: Object.freeze({
      rows: Object.freeze([[1], [1, 1], [2], [1], [1, 1]].map(Object.freeze)),
      columns: Object.freeze([[0], [1, 1], [1], [1, 1], [1, 2]].map(Object.freeze))
    }),
    solution: Object.freeze([
      [false, false, false, true, false],
      [false, true, false, false, true],
      [false, false, true, true, false],
      [false, false, false, false, true],
      [false, true, false, false, true]
    ].map(Object.freeze)),
    initialBoard: Object.freeze([
      [-1, -1, 0, -1, -1],
      [-1, -1, -1, -1, -1],
      [-1, -1, -1, -1, -1],
      [-1, 0, 0, 0, -1],
      [-1, -1, 0, -1, -1]
    ].map(Object.freeze)),
    options: Object.freeze({ includeTrace: true, maxThreeLineChecks: 50000 }),
    expectedTechnique: 'three-line-consistency'
  })

]);
