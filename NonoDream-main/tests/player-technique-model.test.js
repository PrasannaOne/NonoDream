import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialPlayerModel,
  getAdaptiveMastery,
  getPlayerMastery,
  getPlayerSkillProfile,
  getPlayerTechniqueSkill,
  normalizePlayerModel,
  recordPuzzleOutcome
} from '../web-port/bayesian-player-model.js';
import { selectAdaptiveGridSize } from '../web-port/adaptive-controller.js';

const BASIC = { 'single-line-pattern': 3, 'line-overlap': 2 };
const EXPERT = {
  ...BASIC,
  'single-cell-contradiction-proof': 2,
  'forcing-pair-proof': 2,
  'line-pattern-contradiction-proof': 1,
  'three-line-consistency': 1,
  'four-line-consistency': 1,
  'five-line-consistency': 1,
  'grouped-band-consistency': 1,
  'paired-line-consistency': 1
};

test('legacy global-only Bayesian saves migrate without losing evidence', () => {
  const migrated = normalizePlayerModel({ alpha: 8, beta: 4, observations: 5, completedPuzzles: 5, lastGridSize: 8 });
  assert.equal(migrated.alpha, 8);
  assert.equal(migrated.beta, 4);
  assert.equal(migrated.schemaVersion, 12);
  assert.equal(migrated.techniqueSkills['line-overlap'].observations, 0);
  assert.ok(Object.keys(migrated.techniqueSkills).length >= 6);
  assert.equal(migrated.techniqueSkills['paired-line-consistency'].observations, 0);
  assert.equal(migrated.techniqueSkills['four-line-consistency'].observations, 0);
  assert.equal(migrated.techniqueSkills['five-line-consistency'].observations, 0);
  assert.equal(migrated.techniqueSkills['grouped-band-consistency'].observations, 0);
});

test('technique readiness updates only for techniques exposed by completed puzzles', () => {
  const initial = createInitialPlayerModel();
  const beforeLine = getPlayerTechniqueSkill(initial, 'line-overlap');
  const beforePair = getPlayerTechniqueSkill(initial, 'forcing-pair-proof');
  const after = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 7, hints: 0, mistakes: 0, restarts: 0,
    techniqueExposure: { 'line-overlap': 4 }
  });
  assert.ok(getPlayerTechniqueSkill(after, 'line-overlap') > beforeLine);
  assert.equal(getPlayerTechniqueSkill(after, 'forcing-pair-proof'), beforePair);
  assert.equal(after.techniqueSkills['forcing-pair-proof'].observations, 0);
});

test('paired-line readiness receives evidence only when paired-line consistency appears in a solved puzzle trace', () => {
  const initial = createInitialPlayerModel();
  const before = getPlayerTechniqueSkill(initial, 'paired-line-consistency');
  const unchanged = recordPuzzleOutcome(initial, { completed: true, gridSize: 5, techniqueExposure: { 'line-overlap': 3 } });
  assert.equal(getPlayerTechniqueSkill(unchanged, 'paired-line-consistency'), before);
  const exposed = recordPuzzleOutcome(initial, { completed: true, gridSize: 5, techniqueExposure: { 'paired-line-consistency': 1 } });
  assert.ok(getPlayerTechniqueSkill(exposed, 'paired-line-consistency') > before);
  assert.equal(exposed.techniqueSkills['paired-line-consistency'].observations, 1);
});

test('assisted completion gives weaker technique evidence than a clean completion', () => {
  const initial = createInitialPlayerModel();
  const clean = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 8, techniqueExposure: { 'forcing-pair-proof': 3 }
  });
  const assisted = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 8, hints: 3, mistakes: 6, actions: 30, restarts: 1,
    techniqueExposure: { 'forcing-pair-proof': 3 }
  });
  assert.ok(getPlayerTechniqueSkill(clean, 'forcing-pair-proof') > getPlayerTechniqueSkill(assisted, 'forcing-pair-proof'));
});

test('unseen advanced skills do not drag down a beginner cold start', () => {
  const initial = createInitialPlayerModel();
  assert.equal(getAdaptiveMastery(initial), getPlayerMastery(initial));
  const profile = getPlayerSkillProfile(initial);
  assert.equal(profile['forcing-pair-proof'].observations, 0);
  assert.equal(profile['forcing-pair-proof'].confidence, 0);
});

test('adaptive mastery responds to technique evidence and the controller remains gradual', () => {
  let model = createInitialPlayerModel();
  const startMastery = getAdaptiveMastery(model);
  let previousSize = 5;
  for (let index = 0; index < 35; index++) {
    model = recordPuzzleOutcome(model, {
      completed: true, gridSize: previousSize, hints: 0, mistakes: index % 5 === 0 ? 1 : 0,
      techniqueExposure: EXPERT, difficultyScore: 12 + (index % 4)
    });
    const next = selectAdaptiveGridSize(model, { previousSize });
    assert.ok(Math.abs(next.gridSize - previousSize) <= 1);
    assert.ok(next.gridSize >= 5 && next.gridSize <= 15);
    previousSize = next.gridSize;
  }
  assert.ok(getAdaptiveMastery(model) > startMastery);
  assert.ok(getPlayerTechniqueSkill(model, 'line-pattern-contradiction-proof') > 0.5);
  assert.ok(previousSize > 5);
});

test('a struggling player does not move backwards and can graduate slowly after repeated completions', () => {
  let model = createInitialPlayerModel();
  for (let index = 0; index < 8; index++) {
    model = recordPuzzleOutcome(model, {
      completed: true, gridSize: 9, hints: 3, mistakes: 8, actions: 8, restarts: 2,
      techniqueExposure: BASIC
    });
  }
  const decision = selectAdaptiveGridSize(model, { previousSize: 9 });
  assert.equal(decision.recovery, true);
  assert.equal(decision.gridSize, 10);
  assert.equal(decision.reason, 'slow-graduation-after-three-completions-at-current-size');
});


test('three-line readiness receives evidence only after its technique appears in a completed puzzle trace', () => {
  const initial = createInitialPlayerModel();
  const before = getPlayerTechniqueSkill(initial, 'three-line-consistency');
  const untouched = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 5, techniqueExposure: { 'paired-line-consistency': 1 }
  });
  assert.equal(getPlayerTechniqueSkill(untouched, 'three-line-consistency'), before);
  const exposed = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 5, techniqueExposure: { 'three-line-consistency': 1 }
  });
  assert.ok(getPlayerTechniqueSkill(exposed, 'three-line-consistency') > before);
  assert.equal(exposed.techniqueSkills['three-line-consistency'].observations, 1);
});


test('four-line readiness begins with a neutral prior and updates only after explicit trace exposure', () => {
  const initial = createInitialPlayerModel();
  const before = getPlayerTechniqueSkill(initial, 'four-line-consistency');
  const untouched = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 11, techniqueExposure: { 'three-line-consistency': 2 }
  });
  assert.equal(getPlayerTechniqueSkill(untouched, 'four-line-consistency'), before);
  const exposed = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 11, techniqueExposure: { 'four-line-consistency': 1 }
  });
  assert.ok(getPlayerTechniqueSkill(exposed, 'four-line-consistency') > before);
  assert.equal(exposed.techniqueSkills['four-line-consistency'].observations, 1);
});


test('schema-10 player models preserve earlier technique evidence and add a neutral four-line prior', () => {
  const migrated = normalizePlayerModel({
    schemaVersion: 10,
    alpha: 12,
    beta: 3,
    techniqueSkills: {
      'three-line-consistency': { alpha: 9, beta: 2, observations: 7 },
      'paired-line-consistency': { alpha: 6, beta: 4, observations: 5 }
    }
  });
  assert.equal(migrated.schemaVersion, 12);
  assert.deepEqual(migrated.techniqueSkills['three-line-consistency'], { alpha: 9, beta: 2, observations: 7 });
  assert.deepEqual(migrated.techniqueSkills['paired-line-consistency'], { alpha: 6, beta: 4, observations: 5 });
  assert.deepEqual(migrated.techniqueSkills['four-line-consistency'], { alpha: 2, beta: 2, observations: 0 });
  assert.equal(migrated.alpha, 12);
  assert.equal(migrated.beta, 3);
});


test('five-line readiness receives exposure evidence only from a completed puzzle trace', () => {
  const initial = createInitialPlayerModel();
  const before = getPlayerTechniqueSkill(initial, 'five-line-consistency');
  const withoutExposure = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 8, hints: 0, mistakes: 0,
    techniqueExposure: { 'four-line-consistency': 2 }
  });
  assert.equal(getPlayerTechniqueSkill(withoutExposure, 'five-line-consistency'), before);
  assert.equal(withoutExposure.techniqueSkills['five-line-consistency'].observations, 0);
  const exposed = recordPuzzleOutcome(withoutExposure, {
    completed: true, gridSize: 8, hints: 0, mistakes: 0,
    techniqueExposure: { 'five-line-consistency': 1 }
  });
  assert.ok(getPlayerTechniqueSkill(exposed, 'five-line-consistency') > before);
  assert.equal(exposed.techniqueSkills['five-line-consistency'].observations, 1);
});


test('schema-11 models preserve four-line evidence and add a neutral five-line prior', () => {
  const migrated = normalizePlayerModel({
    schemaVersion: 11,
    alpha: 18,
    beta: 6,
    observations: 24,
    techniqueSkills: {
      'four-line-consistency': { alpha: 11, beta: 3, observations: 9 },
      'paired-line-consistency': { alpha: 7, beta: 4, observations: 6 }
    }
  });
  assert.equal(migrated.schemaVersion, 12);
  assert.equal(migrated.alpha, 18);
  assert.equal(migrated.beta, 6);
  assert.deepEqual(migrated.techniqueSkills['four-line-consistency'], { alpha: 11, beta: 3, observations: 9 });
  assert.deepEqual(migrated.techniqueSkills['paired-line-consistency'], { alpha: 7, beta: 4, observations: 6 });
  assert.deepEqual(migrated.techniqueSkills['five-line-consistency'], { alpha: 2, beta: 2, observations: 0 });
});


test('grouped-band readiness is recorded only when the completed puzzle exposes the technique', () => {
  const initial = createInitialPlayerModel();
  const before = getPlayerTechniqueSkill(initial, 'grouped-band-consistency');
  const unchanged = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 11, hints: 0, mistakes: 0, restarts: 0, techniqueExposure: {}
  });
  assert.equal(getPlayerTechniqueSkill(unchanged, 'grouped-band-consistency'), before);
  const exposed = recordPuzzleOutcome(initial, {
    completed: true, gridSize: 11, hints: 0, mistakes: 0, restarts: 0,
    techniqueExposure: { 'grouped-band-consistency': 1 }
  });
  assert.ok(getPlayerTechniqueSkill(exposed, 'grouped-band-consistency') > before);
  assert.equal(exposed.techniqueSkills['grouped-band-consistency'].observations, 1);
});


test('schema-12 Bayesian saves gain a neutral grouped-band posterior without losing earlier evidence', () => {
  const migrated = normalizePlayerModel({
    schemaVersion: 12, alpha: 9, beta: 3, observations: 12, completedPuzzles: 8,
    techniqueSkills: { 'five-line-consistency': { alpha: 7, beta: 2, observations: 5 } }
  });
  assert.equal(migrated.schemaVersion, 12);
  assert.equal(migrated.alpha, 9);
  assert.equal(migrated.beta, 3);
  assert.deepEqual(migrated.techniqueSkills['grouped-band-consistency'], { alpha: 2, beta: 2, observations: 0 });
  assert.deepEqual(migrated.techniqueSkills['five-line-consistency'], { alpha: 7, beta: 2, observations: 5 });
});
