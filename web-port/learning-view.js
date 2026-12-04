import { getPlayerSkillProfile } from './bayesian-player-model.js';

const $ = (id) => document.getElementById(id);
function make(tag, cls, text) { const node = document.createElement(tag); if (cls) node.className = cls; if (text !== undefined) node.textContent = text; return node; }

export function renderLearning(playerModel) {
  const overview = $('learningOverview');
  const list = $('learningSkillList');
  if (!overview || !list) return;
  const count = playerModel.completedPuzzles || 0;
  overview.textContent = count
    ? `${count} puzzle${count === 1 ? '' : 's'} completed. Your next puzzles are shaped by your progress.`
    : 'NonoDream is just getting to know your solving style.';
  list.replaceChildren();
  const profile = getPlayerSkillProfile(playerModel);
  const observedSkills = Object.values(profile)
    .filter(skill => skill.observations)
    .sort((a, b) => b.observations - a.observations);
  for (const skill of observedSkills.slice(0, 3)) {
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
  } else if (observedSkills.length > 3) {
    const more = make('span', 'learning-more', `+ ${observedSkills.length - 3} more patterns are quietly shaping future puzzles.`);
    list.append(more);
  }
}
