import {
  createInitialPlayerModel,
  getAdaptiveMastery,
  getPlayerTechniqueSkill,
  getPlayerSkillProfile,
  recordPuzzleOutcome
} from '../web-port/bayesian-player-model.js';
import { selectAdaptiveGridSize, getProgressionProfile } from '../web-port/adaptive-controller.js';
import { getGenerationContradictionBudget, getGenerationForcingPairBudget, getGenerationLinePatternBudget, getGenerationLinePatternDepth } from '../web-port/adaptive-generator.js';

const allTechniques = {
  'single-line-pattern': 4,
  'line-overlap': 3,
  'single-cell-contradiction-proof': 2,
  'forcing-pair-proof': 2,
  'line-pattern-contradiction-proof': 1
};

const personas = [
  { name: 'Newcomer', hints: 2, mistakes: 7, restarts: 1, msPerCell: 7000, techniques: { 'single-line-pattern': 3, 'line-overlap': 1 } },
  { name: 'Patient accurate', hints: 0, mistakes: 1, restarts: 0, msPerCell: 8500, techniques: { 'single-line-pattern': 4, 'line-overlap': 3 } },
  { name: 'Fast experienced', hints: 0, mistakes: 0, restarts: 0, msPerCell: 450, techniques: allTechniques },
  { name: 'Hint dependent', hints: 3, mistakes: 5, restarts: 2, msPerCell: 7000, techniques: { 'single-line-pattern': 3, 'line-overlap': 2, 'single-cell-contradiction-proof': 1 } },
  { name: 'Fast but inaccurate', hints: 3, mistakeRate: 0.2, mistakes: 0, restarts: 1, msPerCell: 350, techniques: { 'single-line-pattern': 4, 'line-overlap': 2 } }
];

console.log('NonoDream deterministic Bayesian persona simulation');
console.log('Synthetic outcomes only. These are model-behaviour checks, not real player research.\n');
for (const persona of personas) {
  let model = createInitialPlayerModel();
  let size = 7;
  const progression = [size];
  for (let puzzle = 0; puzzle < 60; puzzle++) {
    const actions = Math.max(1, Math.round(size * size * 0.5));
    const mistakes = Number.isFinite(persona.mistakeRate)
      ? Math.max(0, Math.round(actions * persona.mistakeRate)) : persona.mistakes;
    const fillActions = Math.ceil(actions / 2);
    const crossActions = Math.floor(actions / 2);
    const incorrectFills = Math.min(fillActions, Math.floor(mistakes / 2));
    const incorrectCrosses = Math.min(crossActions, Math.ceil(mistakes / 2));
    model = recordPuzzleOutcome(model, {
      completed: true,
      gridSize: size,
      hints: persona.hints,
      mistakes,
      actions,
      fillActions,
      crossActions,
      correctFills: fillActions - incorrectFills,
      incorrectFills,
      correctCrosses: crossActions - incorrectCrosses,
      incorrectCrosses,
      undoActions: persona.undoActions ?? Math.max(0, Math.round(persona.mistakes * 0.25)),
      restarts: persona.restarts,
      elapsedMs: Math.round((size * size) * persona.msPerCell),
      techniqueExposure: persona.techniques,
      difficultyScore: 5 + puzzle % 12
    });
    const decision = selectAdaptiveGridSize(model, { previousSize: size });
    size = decision.gridSize;
    progression.push(size);
  }
  const advancedReadiness = getPlayerTechniqueSkill(model, 'line-pattern-contradiction-proof');
  const profile = getPlayerSkillProfile(model);
  const mastery = getAdaptiveMastery(model);
  const singleBudget = getGenerationContradictionBudget(mastery, profile);
  const pairBudget = getGenerationForcingPairBudget(mastery, profile);
  const lineBudget = getGenerationLinePatternBudget(mastery, profile);
  const lineDepth = getGenerationLinePatternDepth(mastery, profile);
  const route = progression.slice(0, 8).map(value => `${value}x${value}`).join(' -> ');
  console.log(`${persona.name.padEnd(20)} grid=${String(size).padStart(2)}x${String(size).padEnd(2)} mastery=${mastery.toFixed(3)} pace=${getProgressionProfile(model).paceSignal.toFixed(2)} single=${singleBudget} pair=${pairBudget} line=${lineBudget} depth=${lineDepth} route=${route}${progression.length > 8 ? ' -> …' : ''}`);
}
