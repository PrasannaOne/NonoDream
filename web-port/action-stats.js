/** Per-puzzle interaction counters that feed the learning model. */
export function createActionStats() {
  return { actions: 0, mistakes: 0, undoActions: 0, restarts: 0, fillActions: 0, crossActions: 0, eraseActions: 0, correctFills: 0, incorrectFills: 0, correctCrosses: 0, incorrectCrosses: 0, completedRows: 0, completedColumns: 0 };
}
