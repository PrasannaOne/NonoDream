import { CELL, getCompletedLines } from './interaction.js';
import { calculateBoardLayout, getMajorGridDividerIndices } from './layout.js';
import { getKeyboardCellTarget } from './keyboard-input.js';

const $ = id => document.getElementById(id);
const make = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};

/** DOM view of the puzzle grid. Game state stays in app.js. */
export function createBoardView({ getState, onCellDown, onCellClick, announce }) {
  const root = $('board');
  let focusedCell = { row: 0, col: 0 };
  let boardWidth = 0;
  let cellNodes = [];
  let rowClueNodes = [];
  let columnClueNodes = [];

  const cellAt = (row, col) => cellNodes[row * boardWidth + col] || null;
  function focusCell(row, col) {
    const previous = cellAt(focusedCell.row, focusedCell.col);
    if (previous) previous.tabIndex = -1;
    focusedCell = { row, col };
    const next = cellAt(row, col);
    if (next) next.tabIndex = 0;
    return next;
  }

  function build() {
    const { puzzle, board, lastHint } = getState();
    root.replaceChildren();
    root.style.setProperty('--n', puzzle.width);
    boardWidth = puzzle.width;
    cellNodes = [];
    rowClueNodes = [];
    columnClueNodes = [];

    const maxRowClueChars = Math.max(1, ...puzzle.clues.rows.map(clue =>
      clue.filter(n => n !== 0).map(String).join(' ').length));
    const maxColumnClues = Math.max(1, ...puzzle.clues.columns.map(clue =>
      clue[0] === 0 ? 1 : clue.length));
    root.dataset.maxRowClueChars = String(maxRowClueChars);
    root.dataset.maxColumnClues = String(maxColumnClues);

    const corner = make('div', 'corner');
    const columnClues = make('div', 'column-clues');
    columnClues.style.setProperty('--n', puzzle.width);
    const rowClues = make('div', 'row-clues');
    rowClues.style.setProperty('--n', puzzle.height);
    const cells = make('div', 'cells');
    cells.style.setProperty('--n', puzzle.width);

    const doneLines = getCompletedLines(board, puzzle.solution);
    const verticalDividers = new Set(getMajorGridDividerIndices(puzzle.width));
    const horizontalDividers = new Set(getMajorGridDividerIndices(puzzle.height));

    puzzle.clues.columns.forEach((clue, col) => {
      const done = doneLines.columns.includes(col);
      const node = make('div', `clue column-clue${done ? ' done' : ''}`);
      node.id = `column-clue-${col}`;
      node.setAttribute('role', 'group');
      node.setAttribute('aria-label', `Column ${col + 1} clue: ${clue[0] === 0 ? 'no filled cells' : clue.join(', ')}${done ? ', complete' : ''}`);
      clue.filter(n => n !== 0).forEach(n => node.append(make('span', '', String(n))));
      columnClueNodes.push(node);
      columnClues.append(node);
    });

    puzzle.clues.rows.forEach((clue, row) => {
      const done = doneLines.rows.includes(row);
      const node = make('div', `clue row-clue${done ? ' done' : ''}`);
      node.id = `row-clue-${row}`;
      node.setAttribute('role', 'group');
      node.setAttribute('aria-label', `Row ${row + 1} clue: ${clue[0] === 0 ? 'no filled cells' : clue.join(', ')}${done ? ', complete' : ''}`);
      clue.filter(n => n !== 0).forEach(n => node.append(make('span', '', String(n))));
      rowClueNodes.push(node);
      rowClues.append(node);
    });

    for (let row = 0; row < puzzle.height; row++) {
      for (let col = 0; col < puzzle.width; col++) {
        const state = board.getState(row, col);
        const cell = make('button', `cell${state === CELL.FILLED ? ' filled' : state === CELL.CROSSED ? ' crossed' : ''}`);
        if (verticalDividers.has(col)) cell.classList.add('g-r');
        if (horizontalDividers.has(row)) cell.classList.add('g-b');
        cell.type = 'button';
        cell.dataset.row = row;
        cell.dataset.col = col;
        cell.setAttribute('aria-label', `Row ${row + 1}, column ${col + 1}, ${state}`);
        cell.setAttribute('aria-describedby', `row-clue-${row} column-clue-${col}`);
        cell.tabIndex = row === focusedCell.row && col === focusedCell.col ? 0 : -1;
        if (lastHint?.row === row && lastHint?.col === col) cell.classList.add('hinted');
        cellNodes.push(cell);
        cells.append(cell);
      }
    }

    root.append(corner, columnClues, rowClues, cells);
    updateMetrics();
    return doneLines;
  }

  // Delegate input at the board root instead of attaching three listeners to
  // every cell. Cached cell references keep pointer/keyboard paths selector-free.
  root.addEventListener('pointerdown', onCellDown);
  root.addEventListener('click', event => {
    const cell = event.target.closest?.('.cell');
    if (cell) onCellClick(Number(cell.dataset.row), Number(cell.dataset.col), event);
  });
  root.addEventListener('keydown', event => {
    const cell = event.target.closest?.('.cell');
    if (!cell) return;
    const { puzzle } = getState();
    const next = getKeyboardCellTarget(
      Number(cell.dataset.row), Number(cell.dataset.col), event.key, puzzle.height, puzzle.width
    );
    if (!next) return;
    event.preventDefault();
    const nextCell = focusCell(next.row, next.col);
    nextCell?.focus();
  });
  root.addEventListener('animationend', event => {
    if (event.animationName === 'lineCellComplete') event.target.classList.remove('line-completing');
  });

  function updateMetrics() {
    const { puzzle } = getState();
    if (!puzzle) return;
    const wrap = $('boardWrap');
    const width = wrap.clientWidth;
    const height = wrap.clientHeight;
    if (!width || !height) return;

    const layout = calculateBoardLayout({
      width,
      height,
      size: puzzle.width,
      maxRowClueChars: Number(root.dataset.maxRowClueChars || 1),
      maxColumnClues: Number(root.dataset.maxColumnClues || 1)
    });
    root.style.setProperty('--row-clue-width', `${layout.rowClueWidth}px`);
    root.style.setProperty('--column-clue-height', `${layout.columnClueHeight}px`);
    root.style.setProperty('--cell-size', `${layout.cellSize}px`);
    root.style.setProperty('--clue-font-size', `${layout.clueFontSize}px`);
  }

  function refreshCell(row, col) {
    const { board } = getState();
    const cell = cellAt(row, col);
    if (!cell) return;
    const state = board.getState(row, col);
    cell.classList.toggle('filled', state === CELL.FILLED);
    cell.classList.toggle('crossed', state === CELL.CROSSED);
    cell.setAttribute('aria-label', `Row ${row + 1}, column ${col + 1}, ${state}`);
  }

  function restartAnimations(nodes, className) {
    if (!nodes.length || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    for (const node of nodes) node.classList.remove(className);
    requestAnimationFrame(() => {
      for (const node of nodes) node.classList.add(className);
    });
  }

  function animate(newlyDone) {
    const { puzzle } = getState();
    const rows = newlyDone.rows;
    const columns = newlyDone.columns;
    if (!rows.length && !columns.length) return;

    const cells = [];
    for (const row of rows) {
      for (let col = 0; col < puzzle.width; col++) {
        const cell = cellAt(row, col);
        if (cell) cells.push(cell);
      }
    }
    for (const col of columns) {
      for (let row = 0; row < puzzle.height; row++) {
        const cell = cellAt(row, col);
        if (cell) cells.push(cell);
      }
    }
    announce([
      ...(rows.length ? [`${rows.length === 1 ? 'Row' : `${rows.length} rows`} complete`] : []),
      ...(columns.length ? [`${columns.length === 1 ? 'Column' : `${columns.length} columns`} complete`] : [])
    ].join('. '));
    restartAnimations([...new Set(cells)], 'line-completing');
  }

  function setLineMarks(done) {
    const { puzzle } = getState();
    rowClueNodes.forEach((node, index) => {
      const isDone = done.rows.includes(index);
      node.classList.toggle('done', isDone);
      const clue = puzzle.clues.rows[index];
      node.setAttribute('aria-label', `Row ${index + 1} clue: ${clue[0] === 0 ? 'no filled cells' : clue.join(', ')}${isDone ? ', complete' : ''}`);
    });
    columnClueNodes.forEach((node, index) => {
      const isDone = done.columns.includes(index);
      node.classList.toggle('done', isDone);
      const clue = puzzle.clues.columns[index];
      node.setAttribute('aria-label', `Column ${index + 1} clue: ${clue[0] === 0 ? 'no filled cells' : clue.join(', ')}${isDone ? ', complete' : ''}`);
    });
  }

  return {
    build,
    updateMetrics,
    refreshCell,
    animate,
    setLineMarks,
    focusCell,
    get focused() { return focusedCell; },
    set focused(value) { focusedCell = value; },
    focusCurrent() { cellAt(focusedCell.row, focusedCell.col)?.focus(); }
  };
}
