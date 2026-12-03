import { CELL, getCompletedLines } from './interaction.js';
import { calculateBoardLayout, getMajorGridDividerIndices } from './layout.js';
import { getKeyboardCellTarget } from './keyboard-input.js';

const $ = (id) => document.getElementById(id);
function make(tag, cls, text) { const node = document.createElement(tag); if (cls) node.className = cls; if (text !== undefined) node.textContent = text; return node; }

/** DOM view of the puzzle grid. Game state stays in app.js and is read through getState(). */
export function createBoardView({ getState, onCellDown, onCellClick, announce }) {
  let focusedCell = { row: 0, col: 0 };

  function build() {
    const { puzzle, board, lastHint } = getState();
    const root = $('board'); root.replaceChildren(); root.style.setProperty('--n', puzzle.width);
    const maxRowClueChars = Math.max(1, ...puzzle.clues.rows.map(clue => clue.filter(n => n !== 0).map(String).join(' ').length));
    const maxColumnClues = Math.max(1, ...puzzle.clues.columns.map(clue => clue[0] === 0 ? 1 : clue.length));
    root.dataset.maxRowClueChars = String(maxRowClueChars);
    root.dataset.maxColumnClues = String(maxColumnClues);
    const corner = make('div', 'corner'); root.append(corner);
    const columnClues = make('div', 'column-clues'); columnClues.style.setProperty('--n', puzzle.width);
    const rowClues = make('div', 'row-clues'); rowClues.style.setProperty('--n', puzzle.height);
    const cells = make('div', 'cells'); cells.style.setProperty('--n', puzzle.width);
    const doneLines = getCompletedLines(board, puzzle.solution);
    const verticalDividers = new Set(getMajorGridDividerIndices(puzzle.width));
    const horizontalDividers = new Set(getMajorGridDividerIndices(puzzle.height));
    puzzle.clues.columns.forEach((clue, c) => {
      const done = doneLines.columns.includes(c);
      const el = make('div', `clue column-clue${done ? ' done' : ''}`);
      el.id = `column-clue-${c}`; el.setAttribute('role', 'group');
      el.setAttribute('aria-label', `Column ${c + 1} clue: ${clue[0] === 0 ? 'no filled cells' : clue.join(', ')}${done ? ', complete' : ''}`);
      clue.filter(n => n !== 0).forEach(n => el.append(make('span', '', String(n)))); columnClues.append(el);
    });
    puzzle.clues.rows.forEach((clue, r) => {
      const done = doneLines.rows.includes(r);
      const el = make('div', `clue row-clue${done ? ' done' : ''}`);
      el.id = `row-clue-${r}`; el.setAttribute('role', 'group');
      el.setAttribute('aria-label', `Row ${r + 1} clue: ${clue[0] === 0 ? 'no filled cells' : clue.join(', ')}${done ? ', complete' : ''}`);
      clue.filter(n => n !== 0).forEach(n => el.append(make('span', '', String(n)))); rowClues.append(el);
    });
    for (let r=0;r<puzzle.height;r++) for(let c=0;c<puzzle.width;c++) {
      const state = board.getState(r,c); const cell = make('button', `cell${state===CELL.FILLED?' filled':state===CELL.CROSSED?' crossed':''}`);
      if (verticalDividers.has(c)) cell.classList.add('g-r');
      if (horizontalDividers.has(r)) cell.classList.add('g-b');
      cell.type='button'; cell.dataset.row=r; cell.dataset.col=c;
      cell.setAttribute('aria-label', `Row ${r+1}, column ${c+1}, ${state}`);
      cell.setAttribute('aria-describedby', `row-clue-${r} column-clue-${c}`);
      cell.tabIndex = r === focusedCell.row && c === focusedCell.col ? 0 : -1;
      if(lastHint && lastHint.row===r && lastHint.col===c) cell.classList.add('hinted');
      cell.addEventListener('pointerdown', onCellDown);
      cell.addEventListener('keydown', event => {
        const next = getKeyboardCellTarget(r, c, event.key, puzzle.height, puzzle.width);
        if (!next) return;
        event.preventDefault(); focusedCell = next;
        const nextCell = root.querySelector(`[data-row="${next.row}"][data-col="${next.col}"]`);
        root.querySelectorAll('.cell[tabindex="0"]').forEach(node => { node.tabIndex = -1; });
        if (nextCell) { nextCell.tabIndex = 0; nextCell.focus(); }
      });
      cell.addEventListener('click', event => onCellClick(r, c, event));
      cells.append(cell);
    }
    root.append(columnClues,rowClues,cells);

    updateMetrics();
    return doneLines;
  }

  // Fit the complete clue + cell grid into the space actually available. The
  // cell tracks remain square on narrow phones, tablets, desktop and landscape.
  function updateMetrics() {
    const { puzzle } = getState(); if (!puzzle) return;
    const wrap = $('boardWrap');
    const root = $('board');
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
    const cell = $('board').querySelector(`[data-row="${row}"][data-col="${col}"]`);
    if (!cell) return;
    const state = board.getState(row, col);
    cell.classList.toggle('filled', state === CELL.FILLED);
    cell.classList.toggle('crossed', state === CELL.CROSSED);
    cell.setAttribute('aria-label', `Row ${row+1}, column ${col+1}, ${state}`);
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

    // Briefly wash only the cells belonging to newly completed lines. No
    // labels, badges or floating toast: the board itself gives the feedback.
    const cells = [];
    for (const row of rows) {
      for (let col = 0; col < puzzle.width; col++) {
        const cell = $('board').querySelector(`[data-row="${row}"][data-col="${col}"]`);
        if (cell) cells.push(cell);
      }
    }
    for (const col of columns) {
      for (let row = 0; row < puzzle.height; row++) {
        const cell = $('board').querySelector(`[data-row="${row}"][data-col="${col}"]`);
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
    $('board').querySelectorAll('.row-clue').forEach((node, i) => {
      const isDone = done.rows.includes(i);
      node.classList.toggle('done', isDone);
      const clue = puzzle.clues.rows[i];
      node.setAttribute('aria-label', `Row ${i + 1} clue: ${clue[0] === 0 ? 'no filled cells' : clue.join(', ')}${isDone ? ', complete' : ''}`);
    });
    $('board').querySelectorAll('.column-clue').forEach((node, i) => {
      const isDone = done.columns.includes(i);
      node.classList.toggle('done', isDone);
      const clue = puzzle.clues.columns[i];
      node.setAttribute('aria-label', `Column ${i + 1} clue: ${clue[0] === 0 ? 'no filled cells' : clue.join(', ')}${isDone ? ', complete' : ''}`);
    });
  }

  $('board').addEventListener('animationend', event => {
    if (event.animationName === 'lineCellComplete') event.target.classList.remove('line-completing');
  });

  return {
    build, updateMetrics, refreshCell, animate, setLineMarks,
    get focused() { return focusedCell; },
    set focused(value) { focusedCell = value; },
    focusCurrent() { $('board').querySelector(`[data-row="${focusedCell.row}"][data-col="${focusedCell.col}"]`)?.focus(); }
  };
}
