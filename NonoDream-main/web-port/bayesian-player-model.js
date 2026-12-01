/**
 * NonoDream's local Bayesian player model.
 *
 * The global Beta-Bernoulli posterior estimates independent solving progress.
 * Technique posteriors are deliberately labelled readiness estimates: each
 * completed puzzle supplies exposure evidence for techniques in the engine's
 * validated solution trace. This is a useful proxy, not direct proof of which
 * mental method a human used. All state stays on the device.
 */
export const PLAYER_MODEL_KEY = 'prasannaone.nonodream.player-model.v1';
export const PLAYER_MODEL_SCHEMA = 12;

export const PLAYER_TECHNIQUES = Object.freeze({
  'single-line-pattern': Object.freeze({ label: 'Single-line patterns', level: 1, weight: 1.0 }),
  'line-overlap': Object.freeze({ label: 'Line overlap', level: 1, weight: 1.0 }),
  'single-cell-contradiction-proof': Object.freeze({ label: 'Single-cell contradiction', level: 2, weight: 1.2 }),
  'forcing-pair-proof': Object.freeze({ label: 'Two-cell forcing', level: 3, weight: 1.45 }),
  'line-pattern-contradiction-proof': Object.freeze({ label: 'Line-pattern proof', level: 4, weight: 1.7 }),
  'three-line-consistency': Object.freeze({ label: 'Three-line consistency', level: 5, weight: 1.9 }),
  'four-line-consistency': Object.freeze({ label: 'Four-line consistency', level: 6, weight: 2.2 }),
  'five-line-consistency': Object.freeze({ label: 'Five-line consistency', level: 7, weight: 2.6 }),
  'grouped-band-consistency': Object.freeze({ label: 'Grouped-band consistency', level: 8, weight: 3.0 }),
  'paired-line-consistency': Object.freeze({ label: 'Paired-line consistency', level: 4, weight: 1.8 })
});

const PRIOR_ALPHA = 3;
const PRIOR_BETA = 7;
const TECHNIQUE_PRIOR_ALPHA = 2;
const TECHNIQUE_PRIOR_BETA = 2;
const MAX_POSTERIOR = 100_000;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function initialTechniqueSkills() {
  return Object.fromEntries(Object.keys(PLAYER_TECHNIQUES).map(key => [key, {
    alpha: TECHNIQUE_PRIOR_ALPHA,
    beta: TECHNIQUE_PRIOR_BETA,
    observations: 0
  }]));
}

export function createInitialPlayerModel() {
  return {
    schemaVersion: PLAYER_MODEL_SCHEMA,
    model: 'beta-bernoulli-foreground-timing-fill-cross-natural-adaptation-v13-grouped-bands',
    alpha: PRIOR_ALPHA,
    beta: PRIOR_BETA,
    observations: 0,
    completedPuzzles: 0,
    lastGridSize: 7,
    recentOutcomes: [],
    recentDifficultyFeedback: [],
    pendingGridFeedbackNudge: 0,
    techniqueSkills: initialTechniqueSkills(),
    updatedAt: null
  };
}

export function normalizePlayerModel(input) {
  const initial = createInitialPlayerModel();
  if (!input || typeof input !== 'object' || Array.isArray(input)) return initial;
  const validPositive = value => Number.isFinite(value) && value > 0;
  const alpha = validPositive(input.alpha) ? clamp(input.alpha, 0.01, MAX_POSTERIOR) : PRIOR_ALPHA;
  const beta = validPositive(input.beta) ? clamp(input.beta, 0.01, MAX_POSTERIOR) : PRIOR_BETA;
  const recentOutcomes = Array.isArray(input.recentOutcomes)
    ? input.recentOutcomes.slice(-30).filter(item => item && typeof item === 'object').map(item => ({
        gridSize: Number.isInteger(item.gridSize) ? clamp(item.gridSize, 5, 15) : 5,
        evidence: Number.isFinite(item.evidence) ? clamp(item.evidence, 0, 1) : 0,
        difficultyScore: Number.isFinite(item.difficultyScore) ? clamp(item.difficultyScore, 0, 1000) : null,
        hints: Number.isSafeInteger(item.hints) && item.hints >= 0 ? Math.min(item.hints, 1_000_000) : 0,
        mistakes: Number.isSafeInteger(item.mistakes) && item.mistakes >= 0 ? Math.min(item.mistakes, 1_000_000) : 0,
        actions: Number.isSafeInteger(item.actions) && item.actions >= 0 ? Math.min(item.actions, 1_000_000) : 0,
        undoActions: Number.isSafeInteger(item.undoActions) && item.undoActions >= 0 ? Math.min(item.undoActions, 1_000_000) : 0,
        fillActions: Number.isSafeInteger(item.fillActions) && item.fillActions >= 0 ? Math.min(item.fillActions, 1_000_000) : 0,
        crossActions: Number.isSafeInteger(item.crossActions) && item.crossActions >= 0 ? Math.min(item.crossActions, 1_000_000) : 0,
        correctFills: Number.isSafeInteger(item.correctFills) && item.correctFills >= 0 ? Math.min(item.correctFills, 1_000_000) : 0,
        incorrectFills: Number.isSafeInteger(item.incorrectFills) && item.incorrectFills >= 0 ? Math.min(item.incorrectFills, 1_000_000) : 0,
        correctCrosses: Number.isSafeInteger(item.correctCrosses) && item.correctCrosses >= 0 ? Math.min(item.correctCrosses, 1_000_000) : 0,
        incorrectCrosses: Number.isSafeInteger(item.incorrectCrosses) && item.incorrectCrosses >= 0 ? Math.min(item.incorrectCrosses, 1_000_000) : 0,
        completedRows: Number.isSafeInteger(item.completedRows) && item.completedRows >= 0 ? Math.min(item.completedRows, 1_000_000) : 0,
        completedColumns: Number.isSafeInteger(item.completedColumns) && item.completedColumns >= 0 ? Math.min(item.completedColumns, 1_000_000) : 0,
        restarts: Number.isSafeInteger(item.restarts) && item.restarts >= 0 ? Math.min(item.restarts, 1_000_000) : 0,
        elapsedMs: Number.isSafeInteger(item.elapsedMs) && item.elapsedMs >= 0 ? Math.min(item.elapsedMs, 604_800_000) : null,
        fillAccuracy: Number.isFinite(item.fillAccuracy) ? clamp(item.fillAccuracy, 0, 1) : null,
        crossAccuracy: Number.isFinite(item.crossAccuracy) ? clamp(item.crossAccuracy, 0, 1) : null,
        completedAt: typeof item.completedAt === 'string' ? item.completedAt : null
      }))
    : [];
  const recentDifficultyFeedback = Array.isArray(input.recentDifficultyFeedback)
    ? input.recentDifficultyFeedback.filter(item => item && typeof item === 'object' &&
        ['too-easy', 'about-right', 'too-hard'].includes(item.rating) &&
        Number.isSafeInteger(item.level) && item.level > 0 &&
        typeof item.fingerprint === 'string' && /^[a-f0-9]{16}$/i.test(item.fingerprint)).slice(-12)
      .map(item => ({
        rating: item.rating,
        level: Number.isSafeInteger(item.level) && item.level > 0 ? Math.min(item.level, 1_000_000) : null,
        fingerprint: typeof item.fingerprint === 'string' && /^[a-f0-9]{16}$/i.test(item.fingerprint) ? item.fingerprint.toLowerCase() : null,
        gridSize: Number.isInteger(item.gridSize) ? clamp(item.gridSize, 5, 15) : 5,
        difficultyScore: Number.isFinite(item.difficultyScore) ? clamp(item.difficultyScore, 0, 1000) : null,
        ratedAt: typeof item.ratedAt === 'string' ? item.ratedAt : null
      }))
    : [];
  const techniqueSkills = initialTechniqueSkills();
  if (input.techniqueSkills && typeof input.techniqueSkills === 'object' && !Array.isArray(input.techniqueSkills)) {
    for (const key of Object.keys(PLAYER_TECHNIQUES)) {
      const raw = input.techniqueSkills[key];
      if (!raw || typeof raw !== 'object') continue;
      techniqueSkills[key] = {
        alpha: validPositive(raw.alpha) ? clamp(raw.alpha, 0.01, MAX_POSTERIOR) : TECHNIQUE_PRIOR_ALPHA,
        beta: validPositive(raw.beta) ? clamp(raw.beta, 0.01, MAX_POSTERIOR) : TECHNIQUE_PRIOR_BETA,
        observations: Number.isSafeInteger(raw.observations) && raw.observations >= 0 ? raw.observations : 0
      };
    }
  }
  return {
    ...initial,
    alpha,
    beta,
    observations: Number.isSafeInteger(input.observations) && input.observations >= 0 ? input.observations : 0,
    completedPuzzles: Number.isSafeInteger(input.completedPuzzles) && input.completedPuzzles >= 0 ? input.completedPuzzles : 0,
    lastGridSize: input.schemaVersion === 8 && (!Array.isArray(input.recentOutcomes) || input.recentOutcomes.length === 0) ? 7 : (Number.isInteger(input.lastGridSize) ? clamp(input.lastGridSize, 5, 15) : 7),
    recentOutcomes,
    recentDifficultyFeedback,
    pendingGridFeedbackNudge: input.pendingGridFeedbackNudge === -1 || input.pendingGridFeedbackNudge === 1 ? input.pendingGridFeedbackNudge : 0,
    techniqueSkills,
    updatedAt: typeof input.updatedAt === 'string' ? input.updatedAt : null
  };
}

export function getPlayerMastery(model) {
  const state = normalizePlayerModel(model);
  return state.alpha / (state.alpha + state.beta);
}

/** Before any observed play, use the neutral gentle prior. */
export function getGenerationMastery(model) {
  return getAdaptiveMastery(model);
}

export function getPlayerTechniqueSkill(model, technique) {
  const state = normalizePlayerModel(model);
  const skill = state.techniqueSkills[technique];
  return skill ? skill.alpha / (skill.alpha + skill.beta) : null;
}

export function getPlayerSkillProfile(model) {
  const state = normalizePlayerModel(model);
  return Object.fromEntries(Object.entries(PLAYER_TECHNIQUES).map(([key, metadata]) => {
    const posterior = state.techniqueSkills[key];
    return [key, Object.freeze({
      ...metadata,
      readiness: posterior.alpha / (posterior.alpha + posterior.beta),
      observations: posterior.observations,
      confidence: posterior.observations / (posterior.observations + 4)
    })];
  }));
}

/**
 * Blends the global independence estimate with only technique estimates that
 * have actual exposure observations. Unseen advanced techniques do not
 * automatically penalise a new player.
 */
export function getAdaptiveMastery(model) {
  const state = normalizePlayerModel(model);
  const overall = state.alpha / (state.alpha + state.beta);
  const observed = Object.entries(PLAYER_TECHNIQUES)
    .filter(([key]) => state.techniqueSkills[key].observations > 0)
    .map(([key, metadata]) => ({
      readiness: getPlayerTechniqueSkill(state, key),
      weight: metadata.weight
    }));
  if (!observed.length) return overall;
  const weightedSkill = observed.reduce((sum, item) => sum + item.readiness * item.weight, 0) /
    observed.reduce((sum, item) => sum + item.weight, 0);
  return clamp(overall * 0.7 + weightedSkill * 0.3, 0, 1);
}

/**
 * Add evidence only for first-time completed puzzles. The global posterior
 * reflects assistance and errors. Technique readiness receives evidence only
 * for techniques present in that puzzle's solver trace, and is updated with a
 * deliberately small weight to avoid overclaiming skill from one completion.
 */
export function calculateOutcomeEvidence(outcome = {}) {
  const gridSize = Number.isInteger(outcome.gridSize) ? clamp(outcome.gridSize, 5, 15) : 5;
  const hints = Number.isFinite(outcome.hints) ? Math.max(0, outcome.hints) : 0;
  const mistakes = Number.isFinite(outcome.mistakes) ? Math.max(0, outcome.mistakes) : 0;
  const actions = Number.isFinite(outcome.actions) ? Math.max(0, outcome.actions) : 0;
  const undoActions = Number.isFinite(outcome.undoActions) ? Math.max(0, outcome.undoActions) : 0;
  const fillActions = Number.isFinite(outcome.fillActions) ? Math.max(0, outcome.fillActions) : 0;
  const crossActions = Number.isFinite(outcome.crossActions) ? Math.max(0, outcome.crossActions) : 0;
  const correctFills = Number.isFinite(outcome.correctFills) ? Math.max(0, outcome.correctFills) : 0;
  const incorrectFills = Number.isFinite(outcome.incorrectFills) ? Math.max(0, outcome.incorrectFills) : 0;
  const correctCrosses = Number.isFinite(outcome.correctCrosses) ? Math.max(0, outcome.correctCrosses) : 0;
  const incorrectCrosses = Number.isFinite(outcome.incorrectCrosses) ? Math.max(0, outcome.incorrectCrosses) : 0;
  const completedRows = Number.isFinite(outcome.completedRows) ? Math.max(0, outcome.completedRows) : 0;
  const completedColumns = Number.isFinite(outcome.completedColumns) ? Math.max(0, outcome.completedColumns) : 0;
  const restarts = Number.isFinite(outcome.restarts) ? Math.max(0, outcome.restarts) : 0;
  const area = gridSize * gridSize;

  // Compare assistance by board-area density, mistakes by action rate and
  // undo use by action rate. This avoids treating a 15x15 puzzle as harder
  // merely because it naturally contains more cells than a 5x5 puzzle.
  const hintPressure = Math.min(0.55, hints * 0.16 * (25 / area));
  const mistakeRate = actions > 0 ? mistakes / actions : 0;
  const mistakePressure = Math.min(0.55, mistakeRate * 0.75);
  const undoRate = actions > 0 ? undoActions / actions : 0;
  const undoPressure = Math.min(0.10, undoRate * 0.10);
  const restartPressure = Math.min(0.25, restarts * 0.08);
  const evidence = clamp(1 - hintPressure - mistakePressure - undoPressure - restartPressure, 0.1, 1);

  return Object.freeze({
    evidence: Number(evidence.toFixed(4)),
    hintPressure: Number(hintPressure.toFixed(4)),
    mistakePressure: Number(mistakePressure.toFixed(4)),
    undoPressure: Number(undoPressure.toFixed(4)),
    restartPressure: Number(restartPressure.toFixed(4)),
    mistakeRate: Number(mistakeRate.toFixed(4)),
    undoRate: Number(undoRate.toFixed(4)),
    fillActions, crossActions,
    correctFills, incorrectFills, correctCrosses, incorrectCrosses,
    fillAccuracy: fillActions > 0 ? Number((correctFills / fillActions).toFixed(4)) : null,
    crossAccuracy: crossActions > 0 ? Number((correctCrosses / crossActions).toFixed(4)) : null,
    completedRows, completedColumns
  });
}

/**
 * Add evidence only for first-time completed puzzles. Observable interaction
 * quality contributes to the global posterior. Technique readiness still uses
 * validated solver-trace exposure as a cautious proxy, not as mind-reading.
 * Elapsed time is stored for future calibration but deliberately does not
 * reduce skill: slower, careful solving is not treated as weaker ability.
 */
export function recordPuzzleOutcome(model, outcome = {}) {
  const state = normalizePlayerModel(model);
  if (outcome.completed !== true) return state;

  const gridSize = Number.isInteger(outcome.gridSize) ? clamp(outcome.gridSize, 5, 15) : state.lastGridSize;
  const metrics = calculateOutcomeEvidence({ ...outcome, gridSize });
  const hints = Number.isFinite(outcome.hints) ? Math.max(0, Math.floor(outcome.hints)) : 0;
  const mistakes = Number.isFinite(outcome.mistakes) ? Math.max(0, Math.floor(outcome.mistakes)) : 0;
  const actions = Number.isFinite(outcome.actions) ? Math.max(0, Math.floor(outcome.actions)) : 0;
  const undoActions = Number.isFinite(outcome.undoActions) ? Math.max(0, Math.floor(outcome.undoActions)) : 0;
  const fillActions = Number.isFinite(outcome.fillActions) ? Math.max(0, Math.floor(outcome.fillActions)) : 0;
  const crossActions = Number.isFinite(outcome.crossActions) ? Math.max(0, Math.floor(outcome.crossActions)) : 0;
  const correctFills = Number.isFinite(outcome.correctFills) ? Math.max(0, Math.floor(outcome.correctFills)) : 0;
  const incorrectFills = Number.isFinite(outcome.incorrectFills) ? Math.max(0, Math.floor(outcome.incorrectFills)) : 0;
  const correctCrosses = Number.isFinite(outcome.correctCrosses) ? Math.max(0, Math.floor(outcome.correctCrosses)) : 0;
  const incorrectCrosses = Number.isFinite(outcome.incorrectCrosses) ? Math.max(0, Math.floor(outcome.incorrectCrosses)) : 0;
  const completedRows = Number.isFinite(outcome.completedRows) ? Math.max(0, Math.floor(outcome.completedRows)) : 0;
  const completedColumns = Number.isFinite(outcome.completedColumns) ? Math.max(0, Math.floor(outcome.completedColumns)) : 0;
  const restarts = Number.isFinite(outcome.restarts) ? Math.max(0, Math.floor(outcome.restarts)) : 0;
  const elapsedMs = Number.isSafeInteger(outcome.elapsedMs) && outcome.elapsedMs >= 0
    ? Math.min(outcome.elapsedMs, 604_800_000) : null;
  const evidence = metrics.evidence;
  const evidenceWeight = clamp(0.35 + (gridSize - 5) * 0.025, 0.35, 0.6);
  const alpha = Math.min(MAX_POSTERIOR, state.alpha + evidence * evidenceWeight);
  const beta = Math.min(MAX_POSTERIOR, state.beta + (1 - evidence) * evidenceWeight);

  const techniqueSkills = { ...state.techniqueSkills };
  const exposures = outcome.techniqueExposure && typeof outcome.techniqueExposure === 'object'
    ? outcome.techniqueExposure : {};
  for (const [key, metadata] of Object.entries(PLAYER_TECHNIQUES)) {
    const count = Number.isFinite(exposures[key]) ? clamp(exposures[key], 0, 1000) : 0;
    if (count <= 0) continue;
    const prior = techniqueSkills[key];
    const weight = clamp(0.12 + Math.log2(count + 1) * 0.09, 0.12, 0.45) * (1 / Math.sqrt(metadata.weight));
    techniqueSkills[key] = {
      alpha: Math.min(MAX_POSTERIOR, prior.alpha + evidence * weight),
      beta: Math.min(MAX_POSTERIOR, prior.beta + (1 - evidence) * weight),
      observations: prior.observations + 1
    };
  }

  const now = new Date().toISOString();
  return {
    ...state,
    alpha,
    beta,
    techniqueSkills,
    observations: state.observations + 1,
    completedPuzzles: state.completedPuzzles + 1,
    lastGridSize: gridSize,
    recentOutcomes: [...state.recentOutcomes, {
      gridSize,
      evidence,
      difficultyScore: Number.isFinite(outcome.difficultyScore) ? clamp(outcome.difficultyScore, 0, 1000) : null,
      hints,
      mistakes,
      actions,
      undoActions,
      fillActions, crossActions, correctFills, incorrectFills, correctCrosses, incorrectCrosses,
      completedRows, completedColumns,
      restarts,
      elapsedMs,
      fillAccuracy: metrics.fillAccuracy,
      crossAccuracy: metrics.crossAccuracy,
      completedAt: now
    }].slice(-30),
    updatedAt: now
  };
}

export function serializePlayerModel(model) {
  return JSON.stringify(normalizePlayerModel(model));
}


/**
 * Record an optional human rating of a completed puzzle. A rating is local,
 * pseudonymous and keyed to that puzzle so replaying it cannot inflate the
 * feedback history. Re-rating the same puzzle replaces its earlier rating.
 */
export function recordDifficultyFeedback(model, rating, context = {}) {
  const state = normalizePlayerModel(model);
  if (!['too-easy', 'about-right', 'too-hard'].includes(rating)) return state;
  const level = Number.isSafeInteger(context.level) && context.level > 0 ? Math.min(context.level, 1_000_000) : null;
  const fingerprint = typeof context.fingerprint === 'string' && /^[a-f0-9]{16}$/i.test(context.fingerprint)
    ? context.fingerprint.toLowerCase() : null;
  if (level === null || !fingerprint) return state;
  const item = {
    rating,
    level,
    fingerprint,
    gridSize: Number.isInteger(context.gridSize) ? clamp(context.gridSize, 5, 15) : 5,
    difficultyScore: Number.isFinite(context.difficultyScore) ? clamp(context.difficultyScore, 0, 1000) : null,
    ratedAt: new Date().toISOString()
  };
  const key = `${level}:${fingerprint}`;
  const existing = state.recentDifficultyFeedback.filter(entry => `${entry.level}:${entry.fingerprint}` !== key);
  const recentDifficultyFeedback = [...existing, item].slice(-12);
  return {
    ...state,
    recentDifficultyFeedback,
    pendingGridFeedbackNudge: getGridFeedbackNudge(recentDifficultyFeedback),
    updatedAt: item.ratedAt
  };
}

/** Derive a one-shot grid adjustment from the latest three explicit ratings. */
export function getGridFeedbackNudge(feedback = []) {
  if (!Array.isArray(feedback)) return 0;
  const recent = feedback.slice(-3);
  const tooEasy = recent.filter(item => item?.rating === 'too-easy').length;
  const tooHard = recent.filter(item => item?.rating === 'too-hard').length;
  if (recent.length < 2) return 0;
  if (tooHard >= 2 && tooHard > tooEasy) return -1;
  if (tooEasy >= 2 && tooEasy > tooHard) return 1;
  return 0;
}

/** Consume the one-shot size nudge only after its newly generated puzzle loads. */
export function consumeGridFeedbackNudge(model) {
  const state = normalizePlayerModel(model);
  if (state.pendingGridFeedbackNudge === 0) return state;
  return { ...state, pendingGridFeedbackNudge: 0 };
}

/**
 * Convert recent optional challenge ratings into a bounded candidate-selection
 * adjustment. This does not alter the mastery posterior or grid-size journey.
 * Recent ratings receive more weight; the effect grows with repeated feedback.
 */
export function getDifficultyFeedbackAdjustment(feedback = []) {
  if (!Array.isArray(feedback)) return 0;
  const valid = feedback.slice(-5).filter(item => item &&
    ['too-easy', 'about-right', 'too-hard'].includes(item.rating));
  if (!valid.length) return 0;
  const values = valid.map(item => item.rating === 'too-easy' ? 1 : item.rating === 'too-hard' ? -1 : 0);
  let weightedSum = 0;
  let totalWeight = 0;
  values.forEach((value, index) => {
    const weight = index + 1;
    weightedSum += value * weight;
    totalWeight += weight;
  });
  const confidence = Math.min(1, valid.length / 3);
  return Number((Math.max(-0.27, Math.min(0.27, (weightedSum / totalWeight) * 0.27 * confidence))).toFixed(3));
}
