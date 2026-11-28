
> nonodream@1.13.0 bench:three-line
> node benchmarks/three-line-consistency-benchmark.js

{
  "benchmark": "three-line-consistency-soundness-v1",
  "cases": 220,
  "gridSizes": "5x5-15x15",
  "budgets": [
    1,
    250,
    2000,
    12000,
    50000
  ],
  "falseContradictions": 0,
  "wrongDeductions": 0,
  "deductions": 18533,
  "casesUsingThreeLineConsistency": 3,
  "totalThreeLineChecks": 209364,
  "totalRemovedPatterns": 15,
  "maxChecksInCase": 49934,
  "solvedCases": 167,
  "handReviewedFixture": {
    "solved": true,
    "forcedByTechnique": 13,
    "removedPatterns": 15,
    "checks": 289
  },
  "elapsedMs": 79.68,
  "scope": "Known-solution randomized partial boards and one targeted fixture; sampled soundness evidence, not a formal proof or human-difficulty calibration."
}
