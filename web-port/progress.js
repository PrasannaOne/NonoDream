import { normaliseVisualSignatureHistory } from './puzzle-diversity.js';
import { normaliseCluePatternHistory } from './clue-diversity.js';

/* Local, single-journey progress storage. Old save formats are read once,
 * normalised, and copied forward without keeping their obsolete mode wrappers. */
export const PROGRESS_KEY = 'prasannaone.nonodream.progress.v7';
const LEGACY_GAME_STATE_KEY = 'prasannaone.nonodream.game.v2';
export const LEGACY_PROGRESS_KEYS = Object.freeze([
  LEGACY_GAME_STATE_KEY,
  'prasannaone.nonodream.progress.v6',
  'prasannaone.nonodream.progress.v5',
  'prasannaone.nonogram.game.v1',
  'prasannaone.nonogram.progress.v4',
  'prasannaone.nonogram.progress.v3',
  'prasannaone.nonogram.progress.v2',
  'prasannaone.nonogram.progress.v1'
]);
export const MAX_LEVEL_ID = 1_000_000;
export const MAX_GRID_SIZE = 15;
export const HINT_COST = 15; // Base per-cell cost; getHintCost scales with the current grid.
export const RECENT_FINGERPRINT_LIMIT = 128;
export const RECENT_VISUAL_PATTERN_LIMIT = 32;
export const RECENT_CLUE_PATTERN_LIMIT = 32;

export function createInitialProgress() {
  return {
    schemaVersion: 5,
    generatorVersion: 2,
    journeySeed: null, // Random per-player, persistent across reloads and progress backups.
    currentLevel: 1,
    highestUnlockedLevel: 1,
    completedThrough: 0,
    completedLevels: [], // Sparse completion records retained from older journeys.
    currentPuzzle: null,
    points: 0,
    recentFingerprints: [],
    recentVisualPatterns: [],
    recentCluePatterns: [],
    savedAt: null
  };
}

function isPositiveInt(value) { return Number.isSafeInteger(value) && value > 0; }
function isValidLevel(value) { return isPositiveInt(value) && value <= MAX_LEVEL_ID; }
const VALID_CELL_STATES = new Set(['unknown', 'filled', 'crossed']);

function normalizePuzzleSnapshot(snapshot, highestUnlockedLevel) {
  if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) return null;
  const { level, seed, width, height, board } = snapshot;
  const validSeed = Number.isSafeInteger(seed) || (typeof seed === 'string' && seed.length >= 8 && seed.length <= 180 && /^[a-zA-Z0-9:_-]+$/.test(seed));
  if (!isValidLevel(level) || level > highestUnlockedLevel || !validSeed ||
      !Number.isInteger(width) || width < 1 || width > MAX_GRID_SIZE ||
      !Number.isInteger(height) || height < 1 || height > MAX_GRID_SIZE ||
      !Array.isArray(board) || board.length !== height) return null;
  if (!board.every(row => Array.isArray(row) && row.length === width &&
      row.every(cell => VALID_CELL_STATES.has(cell)))) return null;
  const hintedCells = Array.isArray(snapshot.hintedCells)
    ? [...new Map(snapshot.hintedCells
        .filter(cell => cell && Number.isInteger(cell.row) && Number.isInteger(cell.col) &&
          cell.row >= 0 && cell.row < height && cell.col >= 0 && cell.col < width)
        .map(cell => [`${cell.row}:${cell.col}`, { row: cell.row, col: cell.col }])).values()]
    : [];
  // Legacy wall-clock timestamps are retained only for migration diagnostics.
  // Active play time is accumulated separately and never includes background time.
  const startedAtMs = Number.isSafeInteger(snapshot.startedAtMs) && snapshot.startedAtMs > 0
    ? snapshot.startedAtMs : null;
  const activeElapsedMs = Number.isSafeInteger(snapshot.activeElapsedMs) && snapshot.activeElapsedMs >= 0
    ? Math.min(snapshot.activeElapsedMs, 7 * 24 * 60 * 60 * 1000) : 0;
  const attempts = Number.isSafeInteger(snapshot.attempts) && snapshot.attempts >= 1 && snapshot.attempts <= 10000
    ? snapshot.attempts : null;
  const fingerprint = typeof snapshot.fingerprint === 'string' && /^[a-f0-9]{16}$/i.test(snapshot.fingerprint)
    ? snapshot.fingerprint.toLowerCase() : null;
  const rawStats = snapshot.actionStats && typeof snapshot.actionStats === 'object' ? snapshot.actionStats : {};
  const actionStats = Object.fromEntries(['actions', 'mistakes', 'restarts', 'fillActions', 'crossActions', 'eraseActions', 'correctFills', 'incorrectFills', 'correctCrosses', 'incorrectCrosses', 'completedRows', 'completedColumns'].map(key => [
    key, Number.isSafeInteger(rawStats[key]) && rawStats[key] >= 0 ? Math.min(rawStats[key], 1_000_000) : 0
  ]));
  return { level, seed: typeof seed === 'number' ? seed >>> 0 : seed, width, height, board: board.map(row => row.slice()), hintedCells, startedAtMs, activeElapsedMs, attempts, fingerprint, legacy: typeof snapshot.legacy === 'boolean' ? snapshot.legacy : null, actionStats };
}

export function normalizeProgress(input) {
  const base = createInitialProgress();
  if (!input || typeof input !== 'object' || Array.isArray(input)) return base;
  const currentLevel = isValidLevel(input.currentLevel) ? input.currentLevel : 1;
  const requestedHighest = isValidLevel(input.highestUnlockedLevel) ? input.highestUnlockedLevel : 1;
  const rawCompleted = Array.isArray(input.completedLevels)
    ? [...new Set(input.completedLevels.filter(value => isValidLevel(value)))].sort((a, b) => a - b)
    : [];
  let completedThrough = Number.isSafeInteger(input.completedThrough) && input.completedThrough >= 0
    ? Math.min(input.completedThrough, MAX_LEVEL_ID) : 0;
  const completedSet = new Set(rawCompleted);
  // Migrate old explicit completion arrays into a compact consecutive streak.
  while (completedSet.has(completedThrough + 1)) {
    completedSet.delete(completedThrough + 1);
    completedThrough++;
  }
  const completedLevels = [...completedSet].filter(level => level > completedThrough).sort((a, b) => a - b);
  const lastCompletedLevel = completedLevels.at(-1) || 0;
  const highestUnlockedLevel = Math.max(currentLevel, requestedHighest, completedThrough + 1, lastCompletedLevel + 1);
  // Prefer the current snapshot. Older v3 saves may also have the same board
  // duplicated in savedPuzzles; use that map only as a migration fallback.
  let currentPuzzle = normalizePuzzleSnapshot(input.currentPuzzle, highestUnlockedLevel);
  if (!currentPuzzle && input.savedPuzzles && typeof input.savedPuzzles === 'object' && !Array.isArray(input.savedPuzzles)) {
    currentPuzzle = normalizePuzzleSnapshot(input.savedPuzzles[String(currentLevel)], highestUnlockedLevel);
  }
  if (currentPuzzle && currentPuzzle.level !== currentLevel) currentPuzzle = null;

  const points = Number.isSafeInteger(input.points) && input.points >= 0 ? Math.min(input.points, 1_000_000_000) : 0;
  const recentFingerprints = Array.isArray(input.recentFingerprints)
    ? [...new Set(input.recentFingerprints.filter(value => typeof value === 'string' && value.length > 0 && value.length <= 16))].slice(-RECENT_FINGERPRINT_LIMIT)
    : [];
  const recentVisualPatterns = normaliseVisualSignatureHistory(input.recentVisualPatterns, RECENT_VISUAL_PATTERN_LIMIT);
  const recentCluePatterns = normaliseCluePatternHistory(input.recentCluePatterns, RECENT_CLUE_PATTERN_LIMIT);

  return {
    ...base,
    schemaVersion: 5,
    generatorVersion: input.generatorVersion === 1 ? 1 : 2,
    journeySeed: typeof input.journeySeed === 'string' && /^[a-f0-9]{32}$/i.test(input.journeySeed) ? input.journeySeed.toLowerCase() : null,
    currentLevel,
    highestUnlockedLevel,
    completedThrough,
    completedLevels,
    currentPuzzle,
    points,
    recentFingerprints,
    recentVisualPatterns,
    recentCluePatterns,
    savedAt: typeof input.savedAt === 'string' ? input.savedAt : null
  };
}

export function getSavedPuzzle(progress, level) {
  if (!isValidLevel(level)) return null;
  const snapshot = normalizeProgress(progress).currentPuzzle;
  return snapshot && snapshot.level === level ? { ...snapshot, board: snapshot.board.map(row => row.slice()) } : null;
}

export function completeLevel(progress, level, fingerprint = null, pointReward = 0, visualSignature = null, cluePatternSignature = null) {
  const state = normalizeProgress(progress);
  if (!isValidLevel(level) || level > state.highestUnlockedLevel || level >= MAX_LEVEL_ID) {
    throw new RangeError('Cannot complete an invalid, locked, or terminal level.');
  }
  const completed = new Set(state.completedLevels);
  const isFirstCompletion = level > state.completedThrough && !completed.has(level);
  if (level > state.completedThrough) completed.add(level);
  let completedThrough = state.completedThrough;
  while (completed.has(completedThrough + 1)) {
    completed.delete(completedThrough + 1);
    completedThrough++;
  }
  if (!Number.isSafeInteger(pointReward) || pointReward < 0 || pointReward > 450) {
    throw new RangeError('Point reward must be an integer from 0 to 450.');
  }
  const nextLevel = level + 1;
  return {
    ...state,
    schemaVersion: 5,
    generatorVersion: 2, // New puzzles use the adaptive size controller.
    currentLevel: nextLevel,
    points: state.points + (isFirstCompletion ? pointReward : 0),
    recentFingerprints: fingerprint && !state.recentFingerprints.includes(fingerprint)
      ? [...state.recentFingerprints, fingerprint].slice(-RECENT_FINGERPRINT_LIMIT)
      : state.recentFingerprints,
    recentVisualPatterns: visualSignature
      ? normaliseVisualSignatureHistory([...state.recentVisualPatterns, visualSignature], RECENT_VISUAL_PATTERN_LIMIT)
      : state.recentVisualPatterns,
    recentCluePatterns: cluePatternSignature
      ? normaliseCluePatternHistory([...state.recentCluePatterns, cluePatternSignature], RECENT_CLUE_PATTERN_LIMIT)
      : state.recentCluePatterns,
    highestUnlockedLevel: Math.max(state.highestUnlockedLevel, nextLevel),
    completedThrough,
    completedLevels: [...completed].sort((a, b) => a - b),
    currentPuzzle: null
  };
}

export function getHintCost(size) {
  if (!Number.isInteger(size) || size < 1 || size > MAX_GRID_SIZE) {
    throw new RangeError('Grid size must be an integer from 1 to 15.');
  }
  // A completed puzzle awards size × 30 points. One hint costs half that
  // reward, so a player earns at most two hints per completed level.
  return size * HINT_COST;
}

export function spendHintPoints(progress, cost = HINT_COST) {
  const state = normalizeProgress(progress);
  if (!Number.isSafeInteger(cost) || cost < 1 || cost > 450) {
    throw new RangeError('Hint cost must be an integer from 1 to 450.');
  }
  if (state.points < cost) return { progress: state, success: false, remaining: state.points, cost };
  const next = { ...state, points: state.points - cost };
  return { progress: next, success: true, remaining: next.points, cost };
}

export function setCurrentPuzzle(progress, puzzle, board) {
  const state = normalizeProgress(progress);
  if (!puzzle || !isValidLevel(puzzle.level) || puzzle.level > state.highestUnlockedLevel ||
      !Number.isInteger(puzzle.width) || puzzle.width < 1 || puzzle.width > MAX_GRID_SIZE ||
      !Number.isInteger(puzzle.height) || puzzle.height < 1 || puzzle.height > MAX_GRID_SIZE ||
      !(Number.isSafeInteger(puzzle.seed) || (typeof puzzle.seed === 'string' && puzzle.seed.length >= 8 && puzzle.seed.length <= 180 && /^[a-zA-Z0-9:_-]+$/.test(puzzle.seed))) ||
      (puzzle.attempts !== undefined && (!Number.isSafeInteger(puzzle.attempts) || puzzle.attempts < 1 || puzzle.attempts > 10000)) ||
      (puzzle.fingerprint !== undefined && (typeof puzzle.fingerprint !== 'string' || !/^[a-f0-9]{16}$/i.test(puzzle.fingerprint))) ||
      (puzzle.legacy !== undefined && typeof puzzle.legacy !== 'boolean') || !Array.isArray(board) || board.length !== puzzle.height ||
      !board.every(row => Array.isArray(row) && row.length === puzzle.width && row.every(cell => VALID_CELL_STATES.has(cell)))) {
    throw new TypeError('Puzzle must reference an unlocked level and include a valid board snapshot.');
  }
  const snapshot = normalizePuzzleSnapshot({ ...puzzle, board }, state.highestUnlockedLevel);
  return { ...state, currentLevel: puzzle.level, currentPuzzle: snapshot };
}

/**
 * Converts the former multi-mode workspace into the single adaptive journey.
 * The selected profile is retained so upgrades never silently reset progress.
 */
function unwrapLegacyProgress(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  if (input.profiles && typeof input.profiles === 'object' && !Array.isArray(input.profiles)) {
    const selected = ['easy', 'normal', 'hard'].includes(input.currentMode) ? input.currentMode : 'easy';
    const profile = input.profiles[selected] || input.profiles.easy;
    return profile && typeof profile === 'object' && !Array.isArray(profile) ? profile : null;
  }
  return input;
}

export function createProgressRepository(storage, key = PROGRESS_KEY) {
  if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
    throw new TypeError('Storage must provide getItem() and setItem().');
  }

  function read(keyToRead) {
    try {
      const raw = storage.getItem(keyToRead);
      return raw == null ? null : JSON.parse(raw);
    } catch { return null; }
  }

  function write(progress) {
    const normalized = normalizeProgress({ ...progress, savedAt: new Date().toISOString() });
    storage.setItem(key, JSON.stringify(normalized));
    return normalized;
  }

  return Object.freeze({
    load() {
      const current = read(key);
      if (current) return normalizeProgress(current);

      for (const legacyKey of key === PROGRESS_KEY ? LEGACY_PROGRESS_KEYS : []) {
        const candidate = unwrapLegacyProgress(read(legacyKey));
        if (!candidate) continue;
        const migrated = normalizeProgress(candidate);
        // Copy forward first. Keep the source record as a rollback-safe fallback
        // until an explicit full reset, rather than deleting a player's old save.
        try { write(migrated); } catch { /* use the recovered in-memory progress */ }
        return migrated;
      }
      return createInitialProgress();
    },
    save(progress) { return write(progress); },
    reset() {
      if (key === PROGRESS_KEY) {
        for (const legacyKey of LEGACY_PROGRESS_KEYS) {
          try { storage.removeItem?.(legacyKey); } catch { /* best-effort reset cleanup */ }
        }
      }
      try { storage.removeItem?.(key); } catch { /* save a fresh in-memory journey */ }
      return write(createInitialProgress());
    },
    clear() {
      try { storage.removeItem?.(key); } catch { /* storage may be unavailable */ }
    }
  });
}
