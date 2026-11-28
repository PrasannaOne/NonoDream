/**
 * Fixed, independently unique Nonogram fixture found by the bounded
 * five-line research sweep. In v1.17 the staged solver reached the stored
 * four-line-stall board and required a five-column proof. The v1.18 shared
 * hybrid-domain solver can now combine three-/four-line eliminations from a
 * blank board and solve this puzzle without spending a five-line budget.
 * The historical post-four-line board remains as an isolated regression
 * state so the five-line proof itself continues to be tested independently.
 */
export const fiveLineUnique8x8 = Object.freeze({
  id: 'five-line-unique-8x8-column-quintuple-01',
  size: 8,
  solutionRows: Object.freeze([
    '10000100',
    '00101000',
    '01111010',
    '11010100',
    '10000000',
    '00100101',
    '00010001',
    '00100111'
  ]),
  clues: Object.freeze({
    rows: Object.freeze([
      Object.freeze([1, 1]), Object.freeze([1, 1]), Object.freeze([4, 1]), Object.freeze([2, 1, 1]),
      Object.freeze([1]), Object.freeze([1, 1, 1]), Object.freeze([1, 1]), Object.freeze([1, 3])
    ]),
    columns: Object.freeze([
      Object.freeze([1, 2]), Object.freeze([2]), Object.freeze([2, 1, 1]), Object.freeze([2, 1]),
      Object.freeze([2]), Object.freeze([1, 1, 1, 1]), Object.freeze([1, 1]), Object.freeze([3])
    ])
  }),
  afterV117FourLineStall: Object.freeze([
    Object.freeze([-1, 0, 0, 0, 0, 1, 0, -1]),
    Object.freeze([-1, -1, -1, -1, -1, 0, 0, -1]),
    Object.freeze([-1, 1, 1, 1, -1, -1, -1, -1]),
    Object.freeze([-1, -1, -1, -1, -1, -1, -1, -1]),
    Object.freeze([-1, 0, -1, -1, -1, 0, -1, 0]),
    Object.freeze([-1, 0, -1, -1, 0, 1, 0, -1]),
    Object.freeze([-1, 0, -1, -1, -1, 0, 0, -1]),
    Object.freeze([-1, 0, -1, -1, -1, 1, 1, -1])
  ]),
  fiveLine: Object.freeze({
    axis: 'columns',
    lines: Object.freeze([1, 2, 3, 4, 7]),
    domainSizes: Object.freeze([2, 4, 7, 4, 3]),
    removedPatterns: 3,
    expectedForcedCells: Object.freeze([
      Object.freeze({ row: 1, col: 1, value: 0 }),
      Object.freeze({ row: 3, col: 1, value: 1 })
    ]),
    maximumWholeGroupChecks: 5376
  })
});

/**
 * Exact transpose of the independently unique column-quintuple fixture.
 * Transposition exchanges rows and columns bijectively, giving a complementary
 * row-primary proof case without changing the underlying solution count.
 */
const fiveLineRowSolutionRows = Object.freeze(
  fiveLineUnique8x8.solutionRows[0].split('').map((_, col) =>
    fiveLineUnique8x8.solutionRows.map(row => row[col]).join('')
  )
);

export const fiveLineUnique8x8Row = Object.freeze({
  id: 'five-line-unique-8x8-row-quintuple-transpose-01',
  size: 8,
  derivedFrom: fiveLineUnique8x8.id,
  solutionRows: fiveLineRowSolutionRows,
  clues: Object.freeze({
    rows: Object.freeze([
      Object.freeze([1, 2]), Object.freeze([2]), Object.freeze([2, 1, 1]), Object.freeze([2, 1]),
      Object.freeze([2]), Object.freeze([1, 1, 1, 1]), Object.freeze([1, 1]), Object.freeze([3])
    ]),
    columns: Object.freeze([
      Object.freeze([1, 1]), Object.freeze([1, 1]), Object.freeze([4, 1]), Object.freeze([2, 1, 1]),
      Object.freeze([1]), Object.freeze([1, 1, 1]), Object.freeze([1, 1]), Object.freeze([1, 3])
    ])
  }),
  afterV117FourLineStall: Object.freeze([
    Object.freeze([-1, -1, -1, -1, -1, -1, -1, -1]),
    Object.freeze([0, -1, 1, -1, 0, 0, 0, 0]),
    Object.freeze([0, -1, 1, -1, -1, -1, -1, -1]),
    Object.freeze([0, -1, 1, -1, -1, -1, -1, -1]),
    Object.freeze([0, -1, -1, -1, -1, 0, -1, -1]),
    Object.freeze([-1, -1, -1, -1, 0, 1, 0, 1]),
    Object.freeze([-1, 0, -1, -1, -1, 0, 0, 1]),
    Object.freeze([-1, -1, -1, -1, 0, -1, -1, -1])
  ]),
  fiveLine: Object.freeze({
    axis: 'rows',
    lines: Object.freeze([1, 2, 3, 4, 7]),
    domainSizes: Object.freeze([2, 4, 7, 4, 3]),
    expectedForcedCells: Object.freeze([
      Object.freeze({ row: 1, col: 1, value: 0 }),
      Object.freeze({ row: 1, col: 3, value: 1 })
    ]),
    checksAt12000Budget: 11303,
    patternRemovalsAt12000Budget: 4,
    solvesAt25000Budget: true,
    checksWhenSolved: 21934
  })
});
