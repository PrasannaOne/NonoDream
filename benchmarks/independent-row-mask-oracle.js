/** Independent exact Nonogram oracle used only by tests/benchmarks. */
function runs(bits) {
  const out = [];
  let count = 0;
  for (const bit of bits) {
    if (bit) count++;
    else if (count) { out.push(count); count = 0; }
  }
  if (count) out.push(count);
  return out;
}

function matchesRuns(mask, length, clue) {
  const bits = Array.from({ length }, (_, i) => Boolean(mask & (1 << i)));
  const actual = runs(bits);
  return actual.length === clue.length && actual.every((n, i) => n === clue[i]);
}

function binomial(n, k) {
  if (k < 0 || n < k) return 0;
  let value = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++) value = value * (n - i + 1) / i;
  return value;
}

function linePatternCount(length, clue) {
  if (clue.length === 1 && clue[0] === 0) return 1;
  const runsTotal = clue.reduce((sum, value) => sum + value, 0);
  const separators = clue.length - 1;
  const slack = length - runsTotal - separators;
  return slack < 0 ? 0 : binomial(slack + clue.length, clue.length);
}

function orientationCost(lines, lineLength) {
  return lines.reduce((sum, clue) => sum + Math.log2(linePatternCount(lineLength, clue) + 1), 0);
}

// Independent row-mask DFS. It chooses the more constrained orientation
// (rows or columns) using only the combinatorial count of line arrangements.
// Prefix pruning still checks necessary run-length constraints incrementally.
function countSolutionsIndependentlyDetailed(clues, height, width, stopAfter = 2, nodeBudget = Number.POSITIVE_INFINITY, initialBoard = null, forcedOrientation = null) {
  const rowCost = orientationCost(clues.rows, width);
  const columnCost = orientationCost(clues.columns, height);
  const orientation = forcedOrientation === 'rows' || forcedOrientation === 'columns'
    ? forcedOrientation : columnCost < rowCost ? 'columns' : 'rows';
  const primaryClues = orientation === 'rows' ? clues.rows : clues.columns;
  const crossingClues = orientation === 'rows' ? clues.columns : clues.rows;
  const primaryCount = primaryClues.length;
  const crossingCount = crossingClues.length;
  const primaryLength = crossingCount;

  const primaryOptions = primaryClues.map((clue, lineIndex) => {
    const options = [];
    for (let mask = 0; mask < (1 << primaryLength); mask++) {
      if (!matchesRuns(mask, primaryLength, clue)) continue;
      if (initialBoard) {
        let compatibleWithKnownCells = true;
        for (let offset = 0; offset < primaryLength; offset++) {
          const known = orientation === 'rows' ? initialBoard[lineIndex][offset] : initialBoard[offset][lineIndex];
          if (known !== -1 && Number(Boolean(mask & (1 << offset))) !== known) {
            compatibleWithKnownCells = false;
            break;
          }
        }
        if (!compatibleWithKnownCells) continue;
      }
      options.push(mask);
    }
    return options;
  });
  const crossingValues = Array.from({ length: crossingCount }, () => []);
  let count = 0;
  let nodes = 0;
  let exhausted = false;

  const compatible = (bits, clue, final) => {
    const current = runs(bits);
    if (final) return current.length === clue.length && current.every((v, i) => v === clue[i]);
    if (current.length > clue.length) return false;
    const trailingFilled = bits.length > 0 && bits.at(-1);
    if (trailingFilled) {
      const index = current.length - 1;
      if (index >= clue.length || current[index] > clue[index]) return false;
      for (let i = 0; i < index; i++) if (current[i] !== clue[i]) return false;
    } else {
      for (let i = 0; i < current.length; i++) if (current[i] !== clue[i]) return false;
    }
    return true;
  };

  function visit(primaryIndex) {
    if (count >= stopAfter || exhausted) return;
    if (primaryIndex === primaryCount) {
      if (crossingValues.every((bits, index) => compatible(bits, crossingClues[index], true))) count++;
      return;
    }

    for (const mask of primaryOptions[primaryIndex]) {
      if (nodes >= nodeBudget) { exhausted = true; return; }
      nodes++;
      let valid = true;
      for (let crossing = 0; crossing < crossingCount; crossing++) {
        crossingValues[crossing].push(Boolean(mask & (1 << crossing)));
        if (!compatible(crossingValues[crossing], crossingClues[crossing], primaryIndex === primaryCount - 1)) valid = false;
      }
      if (valid) visit(primaryIndex + 1);
      for (const values of crossingValues) values.pop();
      if (count >= stopAfter || exhausted) return;
    }
  }

  visit(0);
  return { count, nodes, exhausted, complete: !exhausted && count < stopAfter, orientation };
}

function countSolutionsIndependently(clues, height, width, stopAfter = 2) {
  return countSolutionsIndependentlyDetailed(clues, height, width, stopAfter).count;
}

export { countSolutionsIndependently, countSolutionsIndependentlyDetailed };
