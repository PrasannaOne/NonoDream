import assert from 'node:assert/strict';
import { createInitialPlayerModel, getGenerationMastery, getAdaptiveMastery, getPlayerSkillProfile, recordPuzzleOutcome } from '../web-port/bayesian-player-model.js';
import { getTargetDifficultyPercentile, getGenerationContradictionBudget, getGenerationForcingPairBudget } from '../web-port/adaptive-generator.js';
import { selectAdaptiveGridSize } from '../web-port/adaptive-controller.js';

console.log('NonoDream natural cold-start and first-observation benchmark');
const initial = createInitialPlayerModel();
const size = selectAdaptiveGridSize(initial).gridSize;
const mastery = getGenerationMastery(initial);
assert.equal(size, 7);
assert.equal(mastery, getAdaptiveMastery(initial));
console.log(`unclassified player: immediate=${size}x${size} generationMastery=${mastery.toFixed(2)} targetPercentile=${getTargetDifficultyPercentile(mastery).toFixed(3)} contradictionBudget=${getGenerationContradictionBudget(mastery, getPlayerSkillProfile(initial))} pairBudget=${getGenerationForcingPairBudget(mastery, getPlayerSkillProfile(initial))}`);
const observed = recordPuzzleOutcome(initial, { completed: true, gridSize: 7, elapsedMs: 210000, hints: 0, mistakes: 0, actions: 49, fillActions: 20, crossActions: 29, correctFills: 20, incorrectFills: 0, correctCrosses: 29, incorrectCrosses: 0, undoActions: 0, restarts: 0, completedRows: 7, completedColumns: 7 });
assert.equal(getGenerationMastery(observed), getAdaptiveMastery(observed));
console.log(`after first completion: measuredMastery=${getGenerationMastery(observed).toFixed(3)} outcomes=${observed.recentOutcomes.length}`);
console.log('Natural cold-start checks passed.');
