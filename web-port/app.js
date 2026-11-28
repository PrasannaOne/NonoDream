
import { generatePuzzle, generateLegacyEasyPuzzle } from './puzzle-engine.js';
import { createInitialPlayerModel, normalizePlayerModel, recordPuzzleOutcome, recordDifficultyFeedback, consumeGridFeedbackNudge, getAdaptiveMastery, getGenerationMastery, getPlayerSkillProfile, PLAYER_MODEL_KEY } from './bayesian-player-model.js';
import { selectAdaptiveGridSize, getProgressionProfile } from './adaptive-controller.js';
import { analyzePuzzleDifficulty } from './difficulty-analyzer.js';
import { generateAdaptivePuzzle, getAdaptiveCandidateCount } from './adaptive-generator.js';
import { createVisualSignature } from './puzzle-diversity.js';
import { createCluePatternSignature } from './clue-diversity.js';
import { PuzzleBoard, CELL, TOOL, getCompletedLines, getNewlyCompletedLines, isBoardComplete } from './interaction.js';
import { createGameRepository, updateModeProgress, selectGameMode, completeLevel, setCurrentPuzzle, getSavedPuzzle, spendHintPoints, getHintCost, RECENT_FINGERPRINT_LIMIT, RECENT_VISUAL_PATTERN_LIMIT, RECENT_CLUE_PATTERN_LIMIT } from './progress.js';
import { getCellCoordinatesAtPoint, createAxisLockedStroke, getAxisLockedCell } from './pointer-input.js';
import { getKeyboardCellTarget } from './keyboard-input.js';
import { createSafeStorage } from './storage.js';
import { calculateBoardLayout } from './layout.js';
import { formatElapsedTime, restoreLevelStartTime, restoreActiveElapsedMs, accrueActiveTime, shouldShowKofiPrompt } from './completion.js';
import { createPreloadPlan, createPuzzlePreloader } from './puzzle-preloader.js';

const $ = (id) => document.getElementById(id);
const storage = createSafeStorage(window);
const repository = createGameRepository(storage);
const puzzlePreloader = createPuzzlePreloader(() =>
  typeof Worker === 'function'
    ? new Worker(new URL('./puzzle-worker.js', import.meta.url), { type: 'module', name: 'nonodream-next-puzzle' })
    : null
);
let gameState = repository.load();
let playerModel = loadPlayerModel();
let actionStats = createActionStats();
let puzzleAnalysis = null;
let activeMode = gameState.currentMode;
let progress = gameState.profiles[activeMode];
let puzzle, board, activeTool = TOOL.FILL, pointerDown = false, activePointerId = null, completed = false;
let lastHint = null, hintedCells = new Set(), storageWarning = false, focusedCell = { row: 0, col: 0 }, activeAxisStroke = null;
let levelStartedAtMs = Date.now(), activeElapsedMs = 0, activeTimerStartedAt = null, completedLevelNumber = null, activePuzzleSeed = null;
let activeUsesLegacyGenerator = false, completedPuzzleForReplay = null;
let previousCompletedLines = { rows: [], columns: [] };
let preloadScheduleToken = 0, plannedAdaptiveSelection = null;
const THEME_KEY = 'prasannaone.nonodream.theme.v1';
const LEGACY_THEME_KEY = 'prasannaone.nonogram.theme.v1';
const THEMES = Object.freeze({
  lavender: '#f7f4fb', ocean: '#f0f8fc', rose: '#fff4f6',
  forest: '#f1f7f1', midnight: '#171a27', amoled: '#000000'
});

function createActionStats() { return { actions: 0, mistakes: 0, undoActions: 0, restarts: 0, fillActions: 0, crossActions: 0, eraseActions: 0, correctFills: 0, incorrectFills: 0, correctCrosses: 0, incorrectCrosses: 0, completedRows: 0, completedColumns: 0 }; }
function monotonicNow() { return globalThis.performance?.now?.() ?? Date.now(); }
function resumeActiveTimer() { if (!completed && !document.hidden && activeTimerStartedAt === null) activeTimerStartedAt = monotonicNow(); }
function pauseActiveTimer() {
  if (activeTimerStartedAt !== null) {
    activeElapsedMs = accrueActiveTime(activeElapsedMs, activeTimerStartedAt, monotonicNow());
    activeTimerStartedAt = null;
  }
}
function currentActiveElapsedMs() {
  return activeTimerStartedAt === null ? activeElapsedMs : accrueActiveTime(activeElapsedMs, activeTimerStartedAt, monotonicNow());
}
function loadPlayerModel() {
  try { return normalizePlayerModel(JSON.parse(storage.getItem(PLAYER_MODEL_KEY) || 'null')); }
  catch { return normalizePlayerModel(null); }
}
function savePlayerModel() {
  try { storage.setItem(PLAYER_MODEL_KEY, JSON.stringify(playerModel)); }
  catch (error) { console.warn('NonoDream learning profile could not be saved:', error); }
}
function recordCellMutation(row, col, changed) {
  if (!changed) return;
  actionStats.actions++;
  const current = board.getState(row, col);
  const expectedFilled = Boolean(puzzle.solution[row][col]);
  if (current === CELL.FILLED) {
    actionStats.fillActions++;
    if (expectedFilled) actionStats.correctFills++; else { actionStats.incorrectFills++; actionStats.mistakes++; }
  } else if (current === CELL.CROSSED) {
    actionStats.crossActions++;
    if (!expectedFilled) actionStats.correctCrosses++; else { actionStats.incorrectCrosses++; actionStats.mistakes++; }
  } else actionStats.eraseActions++;
}
function nextAdaptiveSize(level) {
  if (plannedAdaptiveSelection?.level === level) return plannedAdaptiveSelection.gridSize;
  const decision = selectAdaptiveGridSize(playerModel, { previousSize: playerModel.lastGridSize });
  plannedAdaptiveSelection = { level, ...decision };
  return decision.gridSize;
}

function createJourneySeed() {
  // 128 bits from Web Crypto give each fresh profile its own independent puzzle journey.
  const words = new Uint32Array(4);
  try {
    if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(words);
    else throw new Error('Web Crypto unavailable');
  } catch {
    for (let i = 0; i < words.length; i++) words[i] = Math.floor(Math.random() * 0x100000000);
  }
  if (words.every(value => value === 0)) words[0] = 1;
  return [...words].map(value => value.toString(16).padStart(8, '0')).join('');
}
function ensureJourneySeed(profile) {
  return typeof profile.journeySeed === 'string' && /^[a-f0-9]{32}$/i.test(profile.journeySeed)
    ? profile : { ...profile, journeySeed: createJourneySeed() };
}
function seedFor(level, mode = activeMode, legacy = false, size = 5) {
  if (legacy && mode === 'easy') return (0x51f15e + Math.imul(level, 0x9e3779b1)) >>> 0;
  return `${progress.journeySeed}:puzzle:${mode}:${level}:${size}`;
}
function buildPreloadPlan(level, recentFingerprints = progress.recentFingerprints, recentVisualPatterns = progress.recentVisualPatterns, recentCluePatterns = progress.recentCluePatterns) {
  return createPreloadPlan({
    level,
    difficulty: activeMode,
    size: nextAdaptiveSize(level),
    journeySeed: progress.journeySeed,
    mastery: getGenerationMastery(playerModel),
    paceSignal: getProgressionProfile(playerModel).paceSignal,
    skillProfile: getPlayerSkillProfile(playerModel),
    candidateCount: getAdaptiveCandidateCount(getGenerationMastery(playerModel), getPlayerSkillProfile(playerModel)),
    recentDifficultyFeedback: playerModel.recentDifficultyFeedback,
    recentFingerprints,
    recentVisualPatterns,
    recentCluePatterns
  });
}
function getPostCompletionFingerprints() {
  const recent = Array.isArray(progress.recentFingerprints) ? progress.recentFingerprints : [];
  if (!puzzle?.fingerprint || recent.includes(puzzle.fingerprint)) return recent.slice(-RECENT_FINGERPRINT_LIMIT);
  return [...recent, puzzle.fingerprint].slice(-RECENT_FINGERPRINT_LIMIT);
}
function getPostCompletionVisualPatterns() {
  const recent = Array.isArray(progress.recentVisualPatterns) ? progress.recentVisualPatterns : [];
  const signature = puzzle?.visualSignature || (puzzle?.solution ? createVisualSignature(puzzle.solution) : null);
  if (!signature || recent.includes(signature)) return recent.slice(-RECENT_VISUAL_PATTERN_LIMIT);
  return [...recent, signature].slice(-RECENT_VISUAL_PATTERN_LIMIT);
}
function getPostCompletionCluePatterns() {
  const recent = Array.isArray(progress.recentCluePatterns) ? progress.recentCluePatterns : [];
  if (!puzzle?.clues) return recent.slice(-RECENT_CLUE_PATTERN_LIMIT);
  const signature = createCluePatternSignature(puzzle.clues, puzzle.height, puzzle.width);
  if (recent.includes(signature)) return recent.slice(-RECENT_CLUE_PATTERN_LIMIT);
  return [...recent, signature].slice(-RECENT_CLUE_PATTERN_LIMIT);
}
function scheduleNextLevelPreload() {
  if (!puzzle || !progress.journeySeed) return;
  // During normal play currentLevel equals puzzle.level. During a replay,
  // currentLevel already points at the next uncompleted level.
  const nextLevel = progress.currentLevel > puzzle.level ? progress.currentLevel : puzzle.level + 1;
  if (nextLevel > 1_000_000) return;
  let plan;
  try { plan = buildPreloadPlan(nextLevel, getPostCompletionFingerprints(), getPostCompletionVisualPatterns(), getPostCompletionCluePatterns()); }
  catch (error) { console.warn('Next puzzle could not be queued:', error); return; }
  // Give the current board two paint frames before spinning up the worker. A
  // token prevents an old frame callback from queueing a stale level/mode.
  const token = ++preloadScheduleToken;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (token === preloadScheduleToken) puzzlePreloader.request(plan);
  }));
}

function newBoardFor(level, savedPuzzle = null, legacyOverride = null, preloaded = null) {
  const legacy = typeof legacyOverride === 'boolean' ? legacyOverride
    : typeof savedPuzzle?.legacy === 'boolean' ? savedPuzzle.legacy
    : (activeMode === 'easy' && progress.generatorVersion === 1);
  // A saved board's own seed and dimensions remain authoritative. New puzzles
  // use a Bayesian-selected size and a small batch ranked by reasoning score.
  const targetSize = savedPuzzle?.width ?? nextAdaptiveSize(level);
  const seed = savedPuzzle ? savedPuzzle.seed : seedFor(level, activeMode, legacy, targetSize);
  const exactAttempt = Number.isSafeInteger(savedPuzzle?.attempts) ? savedPuzzle.attempts - 1 : null;
  const avoidFingerprints = exactAttempt === null ? progress.recentFingerprints : [];
  const avoidVisualPatterns = exactAttempt === null ? progress.recentVisualPatterns : [];
  const avoidCluePatterns = exactAttempt === null ? progress.recentCluePatterns : [];
  const legacyOptions = { level, seed, size: targetSize, avoidFingerprints, avoidVisualPatterns, exactAttempt, allowLegacyRestore: Boolean(savedPuzzle) };
  let generated = null, actualSeed = seed, analysis = null, selection = null;

  if (savedPuzzle) {
    // Recreate saved puzzles through the legacy deterministic path so a save
    // continues to identify the exact same accepted PRNG attempt.
    generated = legacy
      ? generateLegacyEasyPuzzle({ ...legacyOptions, size: savedPuzzle?.width ?? null })
      : generatePuzzle({ ...legacyOptions, difficulty: activeMode, journeySeed: progress.journeySeed, size: targetSize });
    analysis = analyzePuzzleDifficulty(generated.clues, generated.height, generated.width);
  } else if (!legacy && preloaded?.generated?.level === level &&
      preloaded.generated.difficulty === activeMode && preloaded.generated.width === targetSize &&
      preloaded.generated.seed === preloaded.seed &&
      (preloaded.seed === seed || preloaded.seed.startsWith(`${seed}:candidate:`) || preloaded.seed.startsWith(`${seed}:retry1`))) {
    generated = preloaded.generated;
    actualSeed = preloaded.seed;
    analysis = preloaded.analysis || analyzePuzzleDifficulty(generated.clues, generated.height, generated.width);
    selection = preloaded.selection || null;
  } else {
    const buildAdaptive = (candidateSeed, maxAttempts = 500) => generateAdaptivePuzzle({
      level,
      seed: candidateSeed,
      difficulty: activeMode,
      journeySeed: progress.journeySeed,
      size: targetSize,
      mastery: getGenerationMastery(playerModel),
      paceSignal: getProgressionProfile(playerModel).paceSignal,
      skillProfile: getPlayerSkillProfile(playerModel),
      difficultyFeedback: playerModel.recentDifficultyFeedback,
      candidateCount: 3,
      maxThreeLineChecks: 0, // Keep the synchronous fallback bounded; expert triple reasoning stays in the Worker.
      maxFourLineChecks: 0, // Four-line tuple reasoning is Worker-only; never spend this budget on the foreground thread.
      maxFiveLineChecks: 0, // Five-line tuple reasoning is Worker-only and disabled in the foreground fallback.
      maxGroupedLineChecks: 0, // Whole-band joins are Worker-only; never run them on the foreground thread.
      maxAttempts,
      avoidFingerprints,
      avoidVisualPatterns,
      avoidCluePatterns
    });
    try {
      if (legacy) {
        generated = generateLegacyEasyPuzzle({ ...legacyOptions, size: null });
        analysis = analyzePuzzleDifficulty(generated.clues, generated.height, generated.width);
      } else {
        const result = buildAdaptive(seed);
        generated = result.puzzle;
        analysis = result.analysis;
        selection = result.selection;
        actualSeed = generated.seed;
      }
    } catch (firstError) {
      const retrySeed = typeof seed === 'string' ? `${seed}:retry1` : `nonodream-retry:${seed >>> 0}:${level}`;
      try {
        if (legacy) {
          generated = generateLegacyEasyPuzzle({ ...legacyOptions, seed: retrySeed, size: null, maxAttempts: 1000 });
          analysis = analyzePuzzleDifficulty(generated.clues, generated.height, generated.width);
        } else {
          const result = buildAdaptive(retrySeed, 1000);
          generated = result.puzzle;
          analysis = result.analysis;
          selection = result.selection;
          actualSeed = generated.seed;
        }
      } catch (retryError) {
        throw new Error(`Unable to create a validated NonoDream puzzle for level ${level}. Please retry. ${retryError.message}`, { cause: firstError });
      }
    }
  }

  if (savedPuzzle?.fingerprint && generated.fingerprint !== savedPuzzle.fingerprint) {
    throw new Error('Saved puzzle fingerprint mismatch; refusing to load a different puzzle under the same progress record.');
  }
  const model = new PuzzleBoard(generated.height, generated.width);
  return { generated, model, seed: actualSeed, legacy, analysis, selection };
}

function loadLevel(level, options = {}) {
  const replaySpec = options.replaySpec || null;
  if (replaySpec) { plannedAdaptiveSelection = null; puzzlePreloader.invalidate(); }
  const savedPuzzle = replaySpec
    ? { seed: replaySpec.seed, width: replaySpec.width, height: replaySpec.height, attempts: replaySpec.attempts, fingerprint: replaySpec.fingerprint, legacy: replaySpec.legacy, board: null, hintedCells: [] }
    : getSavedPuzzle(progress, level);
  progress = ensureJourneySeed(progress);
  let preloaded = null;
  if (!savedPuzzle && !replaySpec) {
    try { preloaded = puzzlePreloader.take(buildPreloadPlan(level).key); }
    catch { /* malformed or unavailable preload metadata uses normal generation */ }
  }
  const made = newBoardFor(level, savedPuzzle, replaySpec ? replaySpec.legacy : null, preloaded);
  const shouldConsumeFeedbackNudge = !savedPuzzle && !replaySpec &&
    plannedAdaptiveSelection?.level === level && plannedAdaptiveSelection.feedbackNudge !== 0;
  if (plannedAdaptiveSelection?.level === level) plannedAdaptiveSelection = null;
  puzzle = made.generated; board = made.model; activePuzzleSeed = made.seed;
  activeUsesLegacyGenerator = made.legacy; puzzleAnalysis = made.analysis;
  completed = false; lastHint = null; focusedCell = { row: 0, col: 0 };
  hintedCells = new Set();
  const canRestore = Boolean(savedPuzzle && Array.isArray(savedPuzzle.board) && savedPuzzle.seed === activePuzzleSeed &&
    savedPuzzle.width === puzzle.width && savedPuzzle.height === puzzle.height);
  actionStats = canRestore ? { ...createActionStats(), ...(savedPuzzle.actionStats || {}) } : createActionStats();
  levelStartedAtMs = restoreLevelStartTime(canRestore ? savedPuzzle : null);
  activeElapsedMs = canRestore ? restoreActiveElapsedMs(savedPuzzle) : 0;
  activeTimerStartedAt = null;
  if (canRestore) {
    savedPuzzle.board.forEach((row, r) => row.forEach((state, c) => { board.cells[r][c] = state; }));
    (savedPuzzle.hintedCells || []).forEach(({ row, col }) => hintedCells.add(`${row}:${col}`));
  }
  progress = setCurrentPuzzle(progress, { level, seed: activePuzzleSeed, width: puzzle.width, height: puzzle.height, startedAtMs: levelStartedAtMs, activeElapsedMs: currentActiveElapsedMs(), attempts: puzzle.attempts, fingerprint: puzzle.fingerprint, legacy: activeUsesLegacyGenerator, actionStats }, board.snapshot());
  previousCompletedLines = getCompletedLines(board, puzzle.solution);
  save(); render();
  // Consume only after the new puzzle state has been saved and rendered.
  if (shouldConsumeFeedbackNudge) {
    playerModel = consumeGridFeedbackNudge(playerModel);
    savePlayerModel();
  }
  scheduleNextLevelPreload();
}
function persist() {
  try {
    gameState = updateModeProgress(selectGameMode(gameState, activeMode), activeMode, progress);
    gameState = repository.save(gameState);
    storageWarning = false; return true;
  }
  catch (error) { console.warn('NonoDream progress could not be saved:', error); storageWarning = true; return false; }
}
function save() {
  progress = ensureJourneySeed(progress);
  progress = setCurrentPuzzle(progress, { level: puzzle.level, seed: activePuzzleSeed, width: puzzle.width, height: puzzle.height, startedAtMs: levelStartedAtMs, activeElapsedMs: currentActiveElapsedMs(), attempts: puzzle.attempts, fingerprint: puzzle.fingerprint, legacy: activeUsesLegacyGenerator, actionStats }, board.snapshot());
  if (progress.currentPuzzle) progress.currentPuzzle.hintedCells = [...hintedCells].map(key => {
    const [row, col] = key.split(':').map(Number); return { row, col };
  });
  persist();
}
function make(tag, cls, text) { const node = document.createElement(tag); if (cls) node.className = cls; if (text !== undefined) node.textContent = text; return node; }
function announceStatus(message) { const region = $('liveStatus'); if (region) region.textContent = message; }
function renderLearningProfile() {
  const overview = $('learningOverview');
  const list = $('learningSkillList');
  if (!overview || !list) return;
  const count = playerModel.completedPuzzles || 0;
  overview.textContent = count
    ? `${count} puzzle${count === 1 ? '' : 's'} completed. Your next puzzles are shaped by your progress.`
    : 'NonoDream is just getting to know your solving style.';
  list.replaceChildren();
  const profile = getPlayerSkillProfile(playerModel);
  for (const skill of Object.values(profile)) {
    if (!skill.observations) continue;
    const row = make('div', 'learning-skill-row');
    const name = make('span', 'learning-skill-name', skill.label);
    const state = make('span', 'learning-skill-state', `${skill.observations} exposure${skill.observations === 1 ? '' : 's'}`);
    const track = make('div', 'learning-skill-track');
    const fill = make('div', 'learning-skill-fill');
    fill.style.width = `${Math.round((0.5 + (skill.readiness - 0.5) * skill.confidence) * 100)}%`;
    track.append(fill);
    row.append(name, state, track);
    list.append(row);
  }
  if (!list.childElementCount) {
    const note = make('span', 'learning-skill-state', 'Your reasoning profile will take shape as you play.');
    list.append(note);
  }
}

function readThemePreference() {
  try {
    const saved = storage.getItem(THEME_KEY) ?? storage.getItem(LEGACY_THEME_KEY);
    return Object.hasOwn(THEMES, saved) ? saved : 'lavender';
  } catch { return 'lavender'; }
}
function applyTheme(theme, persistChoice = false) {
  if (!Object.hasOwn(THEMES, theme)) theme = 'lavender';
  document.documentElement.dataset.theme = theme;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = THEMES[theme];
  document.querySelectorAll('[data-theme-choice]').forEach(button => {
    const selected = button.dataset.themeChoice === theme;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  if (persistChoice) { try { storage.setItem(THEME_KEY, theme); } catch (error) { console.warn('Theme preference could not be saved:', error); } }
}
function openDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}
function closeDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}
function render() {
  $('levelNumber').textContent = puzzle.level;
  $('levelSize').textContent = `${puzzle.width} × ${puzzle.height}`;
  $('pointsBalance').textContent = progress.points;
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
    cell.addEventListener('click', event => {
      // Native keyboard activation produces click without a preceding pointerdown.
      if (event.detail !== 0 || completed) return;
      const changed = board.applyCell(r, c, activeTool);
      recordCellMutation(r, c, changed);
      refreshCell(r, c); refreshLineMarks(); save(); checkComplete();
    });
    cells.append(cell);
  }
  root.append(columnClues,rowClues,cells);
  updateBoardMetrics();
  $('undoButton').disabled = !board.canUndo();
  $('clearBoardButton').disabled = !board.snapshot().some(row => row.some(state => state !== CELL.UNKNOWN));
  $('hintButton').disabled = !hasHintCandidate();
  previousCompletedLines = doneLines;
  document.querySelectorAll('[data-tool]').forEach(btn => {
    const selected=btn.dataset.tool===activeTool; btn.classList.toggle('active',selected); btn.setAttribute('aria-pressed',String(selected));
  });
}

// Fit the complete clue + cell grid into the space actually available. The
// cell tracks remain square on narrow phones, tablets, desktop and landscape.
function updateBoardMetrics() {
  if (!puzzle) return;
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
function animateCompletedLines(newlyDone) {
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
  announceStatus([
    ...(rows.length ? [`${rows.length === 1 ? 'Row' : `${rows.length} rows`} complete`] : []),
    ...(columns.length ? [`${columns.length === 1 ? 'Column' : `${columns.length} columns`} complete`] : [])
  ].join('. '));
  restartAnimations([...new Set(cells)], 'line-completing');
}

$('board').addEventListener('animationend', event => {
  if (event.animationName === 'lineCellComplete') event.target.classList.remove('line-completing');
});

function refreshLineMarks() {
  const done = getCompletedLines(board, puzzle.solution);
  const newlyDone = getNewlyCompletedLines(previousCompletedLines, done);
  actionStats.completedRows += newlyDone.rows.length;
  actionStats.completedColumns += newlyDone.columns.length;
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
  $('undoButton').disabled = !board.canUndo();
  $('clearBoardButton').disabled = !board.snapshot().some(row => row.some(state => state !== CELL.UNKNOWN));
  $('hintButton').disabled = !hasHintCandidate();
  previousCompletedLines = done;
  animateCompletedLines(newlyDone);
}
function paintCellAt(row, col) {
  const changed = board.paintCell(row, col);
  if (changed) {
    recordCellMutation(row, col, true);
    refreshCell(row, col);
    refreshLineMarks();
  }
}
function onCellDown(event) {
  if (completed || event.button !== 0 || event.isPrimary === false) return;
  event.preventDefault();
  if (pointerDown) finishStroke();
  if (completed) return;
  pointerDown = true;
  activePointerId = event.pointerId ?? null;
  board.beginStroke(activeTool);
  const cell = event.target.closest?.('.cell');
  if (cell) {
    focusedCell = { row: Number(cell.dataset.row), col: Number(cell.dataset.col) };
    activeAxisStroke = createAxisLockedStroke(focusedCell, event.clientX, event.clientY);
    $('board').querySelectorAll('.cell[tabindex="0"]').forEach(node => { node.tabIndex = -1; });
    cell.tabIndex = 0;
    paintCellAt(focusedCell.row, focusedCell.col);
  }
}
function onPointerMove(event) {
  if (!pointerDown || completed || (activePointerId !== null && event.pointerId !== activePointerId)) return;
  event.preventDefault();
  const coordinate = getCellCoordinatesAtPoint(document, event.clientX, event.clientY);
  const locked = getAxisLockedCell(activeAxisStroke, coordinate, event.clientX, event.clientY);
  if (locked) paintCellAt(locked.row, locked.col);
}
function finishStroke(event) {
  if (!pointerDown || (event?.pointerId != null && activePointerId !== null && event.pointerId !== activePointerId)) return;
  pointerDown = false;
  activePointerId = null;
  activeAxisStroke = null;
  board.endStroke();
  // Cells and clue marks were updated in place during the stroke. Avoid
  // rebuilding the whole grid on pointer-up; update only the tool states.
  $('undoButton').disabled = !board.canUndo();
  $('hintButton').disabled = !hasHintCandidate();
  save();
  checkComplete();
}
if ('ResizeObserver' in window) {
  const boardResizeObserver = new ResizeObserver(updateBoardMetrics);
  boardResizeObserver.observe($('boardWrap'));
} else {
  window.addEventListener('resize', updateBoardMetrics, { passive: true });
}
window.addEventListener('orientationchange', () => requestAnimationFrame(updateBoardMetrics), { passive: true });

window.addEventListener('pointermove', onPointerMove, { passive: false });
window.addEventListener('pointerup', finishStroke);
window.addEventListener('pointercancel', finishStroke);
window.addEventListener('blur', () => { if (pointerDown) finishStroke(); pauseActiveTimer(); save(); });
window.addEventListener('focus', resumeActiveTimer);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (pointerDown) finishStroke(); pauseActiveTimer(); save(); }
  else resumeActiveTimer();
});
window.addEventListener('pagehide', () => { if (pointerDown) finishStroke(); pauseActiveTimer(); save(); puzzlePreloader.dispose(); });
window.addEventListener('pageshow', event => { if (event.persisted) resumeActiveTimer(); });
document.addEventListener('freeze', () => { pauseActiveTimer(); save(); });
document.addEventListener('resume', resumeActiveTimer);
// Persist active thinking time even when the player is not changing cells.
// Background timers are throttled, and lifecycle pause events still exclude idle time.
window.setInterval(() => { if (activeTimerStartedAt !== null && !document.hidden) save(); }, 15_000);
window.addEventListener('keydown', event => {
  const target = event.target;
  const isEditable = target instanceof HTMLElement && (target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
  if (isEditable || document.querySelector('dialog[open]') || completed ||
      !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'z') return;
  event.preventDefault();
  if (board.undo()) {
    actionStats.undoActions++;
    save(); render();
    $('board').querySelector(`[data-row="${focusedCell.row}"][data-col="${focusedCell.col}"]`)?.focus();
  }
});
function checkComplete() {
  if (completed || !isBoardComplete(board, puzzle.solution)) return;
  pauseActiveTimer();
  completed = true;
  const finishedLevel = puzzle.level;
  completedLevelNumber = finishedLevel;
  completedPuzzleForReplay = { level: finishedLevel, seed: activePuzzleSeed, width: puzzle.width, height: puzzle.height, attempts: puzzle.attempts, fingerprint: puzzle.fingerprint, legacy: activeUsesLegacyGenerator };
  const elapsedMs = activeElapsedMs;
  const pointsBefore = progress.points;
  const firstTimeCompletingLevel = finishedLevel > progress.completedThrough &&
    !progress.completedLevels.includes(finishedLevel);
  if (firstTimeCompletingLevel) {
    playerModel = recordPuzzleOutcome(playerModel, {
      completed: true,
      gridSize: puzzle.width,
      elapsedMs,
      hints: hintedCells.size,
      mistakes: actionStats.mistakes,
      actions: actionStats.actions,
      undoActions: actionStats.undoActions,
      fillActions: actionStats.fillActions, crossActions: actionStats.crossActions,
      correctFills: actionStats.correctFills, incorrectFills: actionStats.incorrectFills,
      correctCrosses: actionStats.correctCrosses, incorrectCrosses: actionStats.incorrectCrosses,
      completedRows: actionStats.completedRows, completedColumns: actionStats.completedColumns,
      restarts: actionStats.restarts,
      difficultyScore: puzzleAnalysis?.score ?? null,
      techniqueExposure: puzzleAnalysis?.techniqueCounts || {}
    });
    savePlayerModel();
  }
  progress = completeLevel(progress, finishedLevel, puzzle.fingerprint, puzzle.points, puzzle.visualSignature || createVisualSignature(puzzle.solution), createCluePatternSignature(puzzle.clues, puzzle.height, puzzle.width));
  const pointsEarned = Math.max(0, progress.points - pointsBefore);
  persist();
  plannedAdaptiveSelection = null;
  scheduleNextLevelPreload();
  $('completionTitle').textContent = `Level ${finishedLevel} accomplished!`;
  $('completionTime').textContent = formatElapsedTime(elapsedMs);
  $('completionPoints').textContent = String(pointsEarned);
  const priorRating = playerModel.recentDifficultyFeedback.find(item =>
    item.level === finishedLevel && item.fingerprint === puzzle.fingerprint)?.rating || null;
  renderDifficultyFeedback(priorRating);
  $('completionKofi').hidden = !(firstTimeCompletingLevel && shouldShowKofiPrompt(finishedLevel, progress.journeySeed));
  announceStatus(`Level ${finishedLevel} complete. Time ${formatElapsedTime(elapsedMs)}. ${pointsEarned} points earned.`);
  $('clearBoardButton').disabled = true;
  $('undoButton').disabled = true;
  $('hintButton').disabled = true;
  // Let the board's brief line flash paint before presenting the level summary.
  const presentSummary = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    if (completed && completedLevelNumber === finishedLevel && !$('completionDialog').open) {
      openDialog($('completionDialog'));
    }
  }));
  presentSummary();
}
function hasHintCandidate() { return puzzle.solution.some((row,r)=>row.some((v,c)=>v && board.getState(r,c)!==CELL.FILLED)); }
applyTheme(readThemePreference());
document.querySelectorAll('[data-theme-choice]').forEach(button => {
  button.addEventListener('click', () => applyTheme(button.dataset.themeChoice, true));
});
$('settingsButton').addEventListener('click', () => openDialog($('settingsDialog')));
$('settingsButton').addEventListener('click', renderLearningProfile);
$('resetLearningButton')?.addEventListener('click', () => {
  if (!window.confirm('Reset only NonoDream’s learning profile? Your current board, completed levels, points and journey will stay. The next puzzles will start adapting from a fresh learner profile.')) return;
  playerModel = { ...createInitialPlayerModel(), lastGridSize: puzzle?.width ?? playerModel.lastGridSize };
  savePlayerModel();
  puzzlePreloader.invalidate();
  plannedAdaptiveSelection = null;
  renderLearningProfile();
  scheduleNextLevelPreload();
  announceStatus('Learning was reset. Your board, levels and points were kept.');
});
$('resetGameButton')?.addEventListener('click', () => {
  if (!window.confirm('Start a completely new NonoDream journey? This clears the current board, completed levels, points and learning profile. Your theme preference will stay. This cannot be undone.')) return;
  if (pointerDown) finishStroke();
  puzzlePreloader.invalidate();
  plannedAdaptiveSelection = null;
  playerModel = createInitialPlayerModel();
  savePlayerModel();
  gameState = repository.reset();
  activeMode = gameState.currentMode;
  progress = ensureJourneySeed(gameState.profiles[activeMode]);
  gameState = updateModeProgress(gameState, activeMode, progress);
  gameState = repository.save(gameState);
  completedLevelNumber = null;
  completedPuzzleForReplay = null;
  closeDialog($('settingsDialog'));
  renderLearningProfile();
  loadLevel(1);
  resumeActiveTimer();
  announceStatus('A fresh NonoDream journey is ready.');
});
$('aboutButton').addEventListener('click', () => {
  closeDialog($('settingsDialog'));
  openDialog($('aboutDialog'));
});
document.querySelectorAll('[data-close-dialog]').forEach(button => {
  button.addEventListener('click', () => closeDialog($(button.dataset.closeDialog)));
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog || dialog.id === 'completionDialog') return;
    closeDialog(dialog);
  });
});
async function shareGame() {
  const shareData = {
    title: 'NonoDream · PrasannaOne',
    text: 'A little logic, one square at a time. Play NonoDream.',
    url: window.location.href
  };
  if (typeof navigator.share === 'function') {
    try { await navigator.share(shareData); return; }
    catch (error) { if (error?.name === 'AbortError') return; }
  }
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(shareData.url);
    announceStatus('Game link copied.');
  } catch {
    window.prompt('Copy this link to share the game:', shareData.url);
  }
}
$('shareButton').addEventListener('click', shareGame);

// Optional challenge feedback gives the local adaptive controller a direct
// human signal. It never blocks Next, changes Bayesian mastery, or leaves the device.
function renderDifficultyFeedback(selectedRating = null) {
  document.querySelectorAll('[data-difficulty-rating]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.difficultyRating === selectedRating));
  });
  $('difficultyFeedbackStatus').textContent = selectedRating
    ? 'Thanks. Future puzzles will use this feedback.'
    : 'Optional. Your rating helps tune future puzzles.';
}
document.querySelectorAll('[data-difficulty-rating]').forEach(button => {
  button.addEventListener('click', () => {
    if (!completed || !completedPuzzleForReplay || !puzzle?.fingerprint) return;
    const rating = button.dataset.difficultyRating;
    playerModel = recordDifficultyFeedback(playerModel, rating, {
      level: completedLevelNumber,
      fingerprint: puzzle.fingerprint,
      gridSize: puzzle.width,
      difficultyScore: puzzleAnalysis?.score ?? null
    });
    savePlayerModel();
    renderDifficultyFeedback(rating);
    // Replace any preload that was prepared before the human rating arrived.
    puzzlePreloader.invalidate();
    plannedAdaptiveSelection = null;
    scheduleNextLevelPreload();
    announceStatus(rating === 'too-easy'
      ? 'Thanks. Future puzzles will aim a little higher.'
      : rating === 'too-hard'
        ? 'Thanks. Future puzzles will aim a little gentler.'
        : 'Thanks. Future puzzles will stay near this challenge level.');
  });
});

// Completion is an explicit choice: continue, replay this puzzle, or support the game.
$('completionDialog').addEventListener('cancel', event => event.preventDefault());
$('nextLevelButton').addEventListener('click', () => {
  closeDialog($('completionDialog'));
  completedLevelNumber = null;
  completedPuzzleForReplay = null;
  loadLevel(progress.currentLevel);
  resumeActiveTimer();
});
$('replayLevelButton').addEventListener('click', () => {
  const replay = completedPuzzleForReplay;
  const levelToReplay = completedLevelNumber;
  closeDialog($('completionDialog'));
  completedLevelNumber = null;
  if (Number.isSafeInteger(levelToReplay) && levelToReplay > 0 && replay?.level === levelToReplay) {
    completed = false;
    loadLevel(levelToReplay, { replaySpec: replay });
    resumeActiveTimer();
  }
});

document.querySelectorAll('[data-tool]').forEach(btn=>btn.addEventListener('click',()=>{activeTool=btn.dataset.tool;render();}));
$('undoButton').addEventListener('click',()=>{if(board.undo()){actionStats.undoActions++;save();render();}});
$('clearBoardButton').addEventListener('click',()=>{
  if (completed) return;
  if (pointerDown) finishStroke();
  if (!board.reset()) return;
  actionStats.restarts++;
  // Restart player marks, but keep cells already revealed by purchased hints.
  for (const key of hintedCells) {
    const [row, col] = key.split(':').map(Number);
    board.cells[row][col] = CELL.FILLED;
  }
  lastHint = null;
  save();
  render();
  announceStatus('Level restarted. Revealed hints were kept.');
});
$('hintButton').addEventListener('click',()=>{
  const hintCost = getHintCost(puzzle.width);
  const purchase = spendHintPoints(progress, hintCost);
  if (!purchase.success) { announceStatus(`A hint costs ${hintCost} points. You have ${progress.points}.`); return; }
  const revealed = board.giveHint(puzzle.solution);
  if (revealed) {
    const beforeHintLines = previousCompletedLines;
    progress = purchase.progress; lastHint = revealed; hintedCells.add(`${revealed.row}:${revealed.col}`); save(); render();
    previousCompletedLines = beforeHintLines;
    refreshLineMarks();
    announceStatus('Hint revealed.'); checkComplete();
  }
});
try {
  loadLevel(progress.currentLevel || 1);
  resumeActiveTimer();
} catch(error) { console.error(error); announceStatus('Could not create this puzzle. Reload to try again.'); }



// GitHub Pages is served over HTTPS, so the app can install its offline shell.
// Service-worker failure must never block normal gameplay.
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./service-worker.js', { updateViaCache: 'none' });
      if (navigator.onLine && typeof registration.update === 'function') await registration.update();
    } catch (error) {
      console.warn('NonoDream offline support could not be registered:', error);
    }
  }, { once: true });
}
