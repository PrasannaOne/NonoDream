/**
 * One-puzzle look-ahead coordinator. Generation runs in a dedicated worker;
 * only a result matching the currently requested deterministic plan is kept.
 * The active game always retains its synchronous, validated generation path.
 */
export function createPreloadPlan({ level, difficulty, size = 5, journeySeed, mastery = 0.3, paceSignal = 0, skillProfile = null, candidateCount = 3, recentFingerprints = [], recentVisualPatterns = [], recentCluePatterns = [], recentDifficultyFeedback = [] } = {}) {
  if (!Number.isSafeInteger(level) || level < 1 || level > 1_000_000) {
    throw new RangeError('Preloaded level must be a positive supported level.');
  }
  if (!['easy', 'normal', 'hard'].includes(difficulty)) {
    throw new RangeError('A legacy compatibility profile is required for the preload plan.');
  }
  if (!Number.isInteger(size) || size < 5 || size > 15) {
    throw new RangeError('Preloaded adaptive grid size must be from 5 to 15.');
  }
  if (typeof journeySeed !== 'string' || !/^[a-f0-9]{32}$/i.test(journeySeed)) {
    throw new TypeError('A valid persistent journey seed is required for preloading.');
  }
  if (!Number.isFinite(mastery) || mastery < 0 || mastery > 1) {
    throw new RangeError('Preloaded mastery must be between 0 and 1.');
  }
  if (!Number.isFinite(paceSignal) || paceSignal < 0 || paceSignal > 1) {
    throw new RangeError('Preloaded pace signal must be between 0 and 1.');
  }
  if (!Number.isSafeInteger(candidateCount) || candidateCount < 1 || candidateCount > 5) {
    throw new RangeError('Preloaded candidate count must be between 1 and 5.');
  }
  if (!Array.isArray(recentFingerprints) || recentFingerprints.some(value => typeof value !== 'string')) {
    throw new TypeError('Recent puzzle fingerprints must be an array of strings.');
  }
  const seed = `${journeySeed}:puzzle:${difficulty}:${level}:${size}`;
  const techniqueSkills = skillProfile && typeof skillProfile === 'object' ? Object.fromEntries(
    Object.entries(skillProfile).map(([key, value]) => [key, {
      observations: Number.isSafeInteger(value?.observations) ? value.observations : 0,
      readiness: Number.isFinite(value?.readiness) ? Math.min(1, Math.max(0, value.readiness)) : 0.5
    }])
  ) : null;
  if (!Array.isArray(recentVisualPatterns) || recentVisualPatterns.some(value => typeof value !== 'string')) {
    throw new TypeError('Recent visual pattern signatures must be an array of strings.');
  }
  const avoidFingerprints = [...recentFingerprints];
  const avoidVisualPatterns = [...recentVisualPatterns];
  if (!Array.isArray(recentCluePatterns) || recentCluePatterns.some(value => typeof value !== 'string')) {
    throw new TypeError('Recent clue-pattern signatures must be an array of strings.');
  }
  const avoidCluePatterns = [...recentCluePatterns];
  if (!Array.isArray(recentDifficultyFeedback) || recentDifficultyFeedback.some(item => !item || !['too-easy', 'about-right', 'too-hard'].includes(item.rating))) {
    throw new TypeError('Recent difficulty feedback must contain valid challenge ratings.');
  }
  const difficultyFeedback = recentDifficultyFeedback.slice(-12).map(item => ({ rating: item.rating }));
  const key = JSON.stringify([level, difficulty, size, journeySeed, seed, Number(mastery.toFixed(3)), Number(paceSignal.toFixed(3)), techniqueSkills, candidateCount, avoidFingerprints, avoidVisualPatterns, avoidCluePatterns, difficultyFeedback]);
  return Object.freeze({ key, level, difficulty, size, journeySeed, seed, mastery, paceSignal, skillProfile: techniqueSkills, difficultyFeedback, candidateCount, avoidFingerprints, avoidVisualPatterns, avoidCluePatterns });
}

export function createPuzzlePreloader(workerFactory) {
  let worker = null;
  let unavailable = typeof workerFactory !== 'function';
  let sequence = 0;
  let pending = null;
  let ready = null;
  let disposed = false;

  function clearWorker() {
    try { worker?.terminate?.(); } catch { /* worker is already gone */ }
    worker = null;
  }

  function disable() {
    unavailable = true;
    pending = null;
    ready = null;
    clearWorker();
  }

  function onMessage(event) {
    const message = event?.data;
    if (!pending || message?.id !== pending.id) return;
    const expectedKey = pending.key;
    pending = null;
    if (message?.planKey !== expectedKey || !message?.puzzle ||
        message.puzzle.level !== message.level || typeof message.seed !== 'string') return;
    ready = { key: expectedKey, generated: message.puzzle, seed: message.seed, analysis: message.analysis || null, selection: message.selection || null };
  }

  function ensureWorker() {
    if (disposed || unavailable) return null;
    if (worker) return worker;
    try {
      worker = workerFactory();
      if (!worker || typeof worker.postMessage !== 'function' || typeof worker.addEventListener !== 'function') {
        disable();
        return null;
      }
      worker.addEventListener('message', onMessage);
      worker.addEventListener('error', disable);
      worker.addEventListener('messageerror', disable);
      return worker;
    } catch {
      disable();
      return null;
    }
  }

  return Object.freeze({
    request(plan) {
      if (!plan || typeof plan.key !== 'string' || disposed || unavailable) return false;
      if (ready?.key === plan.key || pending?.key === plan.key) return true;
      const activeWorker = ensureWorker();
      if (!activeWorker) return false;
      const id = ++sequence;
      pending = { id, key: plan.key };
      ready = null;
      try {
        activeWorker.postMessage({ id, plan });
        return true;
      } catch {
        disable();
        return false;
      }
    },
    take(key) {
      if (!ready || ready.key !== key) return null;
      const result = ready;
      ready = null;
      return { generated: result.generated, seed: result.seed, analysis: result.analysis, selection: result.selection };
    },
    invalidate() {
      sequence++;
      pending = null;
      ready = null;
      // A stale plan may still be consuming CPU in the dedicated worker.
      // Terminate it immediately; the next request creates a fresh worker.
      clearWorker();
    },
    dispose() {
      disposed = true;
      pending = null;
      ready = null;
      clearWorker();
    },
    getState() {
      return Object.freeze({ pending: Boolean(pending), ready: Boolean(ready), unavailable, disposed });
    }
  });
}
