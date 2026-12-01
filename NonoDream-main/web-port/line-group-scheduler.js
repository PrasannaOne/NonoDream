/*
 * NonoDream line-band layout for grouped consistency.
 *
 * No band exceeds five lines. A remainder of six is balanced into 3+3,
 * while larger remainders use 5+tail: 11→5+3+3, 12→5+4+3,
 * 13→5+5+3, 14→5+5+4 and 15→5+5+5.
 *
 * Bands are coupled by the solver. They are never independent mini-puzzles.
 */
export function partitionLineGroups(lineCount, maxGroupSize = 5) {
  if (!Number.isInteger(lineCount) || lineCount < 1 || lineCount > 15 ||
      !Number.isInteger(maxGroupSize) || maxGroupSize < 2 || maxGroupSize > 5) {
    throw new RangeError('Line count must be 1-15 and max group size must be 2-5.');
  }

  const groups = [];
  let next = 0;
  let remaining = lineCount;

  while (remaining > maxGroupSize * 2) {
    groups.push(Array.from({ length: maxGroupSize }, (_, index) => next + index));
    next += maxGroupSize;
    remaining -= maxGroupSize;
  }

  if (remaining <= maxGroupSize) {
    if (remaining > 0) groups.push(Array.from({ length: remaining }, (_, index) => next + index));
  } else {
    const tailFloor = Math.min(3, maxGroupSize);
    const leadingSize = Math.min(maxGroupSize, Math.max(1, remaining - tailFloor));
    groups.push(Array.from({ length: leadingSize }, (_, index) => next + index));
    next += leadingSize;
    remaining -= leadingSize;
    groups.push(Array.from({ length: remaining }, (_, index) => next + index));
  }
  return groups;
}
