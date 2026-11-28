import assert from 'node:assert/strict';
import {
  createInitialPlayerModel,
  recordPuzzleOutcome,
  recordDifficultyFeedback
} from '../web-port/bayesian-player-model.js';
import { getProgressionProfile, selectAdaptiveGridSize } from '../web-port/adaptive-controller.js';

function complete(model, size, { elapsedMs = null, hints = 0, mistakes = 0, actions = size * size } = {}) {
  const fillActions = Math.ceil(actions / 2);
  const crossActions = Math.floor(actions / 2);
  const incorrectFills = Math.min(fillActions, Math.floor(mistakes / 2));
  const incorrectCrosses = Math.min(crossActions, Math.ceil(mistakes / 2));
  return recordPuzzleOutcome(model, {
    completed: true, gridSize: size, elapsedMs, hints, mistakes, actions,
    undoActions: 0, restarts: 0,
    fillActions, crossActions,
    correctFills: fillActions - incorrectFills, incorrectFills,
    correctCrosses: crossActions - incorrectCrosses, incorrectCrosses,
    completedRows: size, completedColumns: size, difficultyScore: 25
  });
}

function runFastExpert() {
  let model = createInitialPlayerModel();
  let size = 5;
  const route = [size];
  for (let index = 0; index < 5 && size < 15; index++) {
    model = complete(model, size, { elapsedMs: size * size * 1000 });
    size = selectAdaptiveGridSize(model, { previousSize: size }).gridSize;
    route.push(size);
  }
  assert.equal(size, 15, 'fast accurate player should reach 15x15 quickly');
  return route;
}

function runSlowCareful() {
  let model = createInitialPlayerModel();
  let size = 5;
  const route = [size];
  for (let index = 0; index < 5; index++) {
    model = complete(model, size, { elapsedMs: size * size * 12_000 });
    const decision = selectAdaptiveGridSize(model, { previousSize: size });
    assert.equal(decision.gridSize, Math.min(15, size + 1));
    size = decision.gridSize;
    route.push(size);
  }
  return route;
}

function runInaccurateFast() {
  let model = createInitialPlayerModel();
  model = complete(model, 5, { elapsedMs: 5_000, hints: 3, mistakes: 8, actions: 25 });
  const decision = selectAdaptiveGridSize(model, { previousSize: 5 });
  assert.ok(decision.gridSize <= 6, 'speed alone must not create a fast-track jump');
  return decision.gridSize;
}


function runStrugglingPlayer() {
  let model = createInitialPlayerModel();
  let size = 6;
  for (let index = 0; index < 2; index++) {
    model = complete(model, size, { elapsedMs: 240_000, hints: 5, mistakes: 16, actions: size * size + 8 });
  }
  const holdDecision = selectAdaptiveGridSize(model, { previousSize: size });
  assert.equal(holdDecision.recovery, true);
  assert.equal(holdDecision.gridSize, size, 'difficult outcomes should ease puzzle logic before changing the grid');
  model = complete(model, size, { elapsedMs: 240_000, hints: 5, mistakes: 16, actions: size * size + 8 });
  const graduateDecision = selectAdaptiveGridSize(model, { previousSize: size });
  assert.equal(graduateDecision.gridSize, size + 1, 'three completed boards at one size should permit a gentle one-size graduation');
  return graduateDecision.gridSize;
}

function runFastLowAccuracy() {
  let model = createInitialPlayerModel();
  model = recordPuzzleOutcome(model, {
    completed: true, gridSize: 5, elapsedMs: 25_000,
    hints: 0, mistakes: 1, actions: 25, undoActions: 0, restarts: 0,
    fillActions: 20, crossActions: 5,
    correctFills: 8, incorrectFills: 12,
    correctCrosses: 3, incorrectCrosses: 2,
    completedRows: 5, completedColumns: 5, difficultyScore: 20
  });
  const decision = selectAdaptiveGridSize(model, { previousSize: 5 });
  assert.equal(decision.gridSize, 6, 'fast pace with low measured accuracy must not unlock a multi-size jump');
  assert.equal(decision.accuracyReady, false);
  assert.equal(decision.paceSignal, 0, 'low fill/cross accuracy must also suppress the tempo percentile bonus');
  return decision.gridSize;
}

function runLegacyFastWithoutAccuracy() {
  let model = createInitialPlayerModel();
  model = recordPuzzleOutcome(model, {
    completed: true, gridSize: 5, elapsedMs: 25_000,
    hints: 0, mistakes: 0, actions: 25, undoActions: 0, restarts: 0
  });
  const decision = selectAdaptiveGridSize(model, { previousSize: 5 });
  assert.equal(decision.gridSize, 6, 'legacy timing without fill/cross accuracy must remain on steady progression');
  assert.equal(decision.paceSignal, 0);
  return decision.gridSize;
}

function runTenByTenSpecialist() {
  let model = createInitialPlayerModel();
  let size = 5;
  let level = 0;
  while (size < 10 && level < 10) {
    model = complete(model, size, { elapsedMs: size * size * 12_000 });
    size = selectAdaptiveGridSize(model, { previousSize: size }).gridSize;
    level++;
  }
  assert.equal(size, 10);
  model = complete(model, 10, { elapsedMs: 10 * 10 * 12_000 });
  level++;
  model = recordDifficultyFeedback(model, 'about-right', {
    level, fingerprint: '1010101010101010', gridSize: 10, difficultyScore: 60
  });
  const decision = selectAdaptiveGridSize(model, { previousSize: 10 });
  assert.equal(decision.gridSize, 10, 'about-right feedback should hold the preferred grid briefly');
  return { size, decision, progression: getProgressionProfile(model) };
}

const fast = runFastExpert();
const slow = runSlowCareful();
const inaccurate = runInaccurateFast();
const fastLowAccuracy = runFastLowAccuracy();
const legacyFast = runLegacyFastWithoutAccuracy();
const specialist = runTenByTenSpecialist();
const struggling = runStrugglingPlayer();

console.log('NonoDream adaptive progression benchmark');
console.log('Synthetic controller checks only; not real human research.');
console.log(`Fast accurate expert : ${fast.map(size => `${size}x${size}`).join(' -> ')}`);
console.log(`Slow careful player  : ${slow.map(size => `${size}x${size}`).join(' -> ')}`);
console.log(`Fast but inaccurate  : next grid ${inaccurate}x${inaccurate}`);
console.log(`Fast, low cell accuracy: next grid ${fastLowAccuracy}x${fastLowAccuracy}`);
console.log(`Legacy fast, no accuracy: next grid ${legacyFast}x${legacyFast}`);
console.log(`10x10 specialist     : remains ${specialist.size}x${specialist.size} after "About right"`);
console.log(`Struggling player    : graduates to ${struggling}x${struggling} after three boards; logic stays gentle`);
console.log(`Fast-lane pace signal: ${specialist.progression.paceSignal.toFixed(3)} (slow profile expected near 0)`);
console.log('7/7 synthetic persona assertions passed.');
