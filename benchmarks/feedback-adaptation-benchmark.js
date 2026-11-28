import { getTargetDifficultyPercentile } from '../web-port/adaptive-generator.js';
import { getDifficultyFeedbackAdjustment } from '../web-port/bayesian-player-model.js';

const sequences = [
  { name: 'newcomer · no feedback', mastery: 0.3, ratings: [] },
  { name: 'newcomer · one too-easy', mastery: 0.3, ratings: [{ rating: 'too-easy' }] },
  { name: 'newcomer · repeated too-easy', mastery: 0.3, ratings: Array(3).fill({ rating: 'too-easy' }) },
  { name: 'steady · about right', mastery: 0.58, ratings: Array(3).fill({ rating: 'about-right' }) },
  { name: 'experienced · no feedback', mastery: 0.9, ratings: [] },
  { name: 'experienced · repeated too-hard', mastery: 0.9, ratings: Array(3).fill({ rating: 'too-hard' }) },
  { name: 'mixed recent feedback', mastery: 0.72, ratings: [
    { rating: 'too-easy' }, { rating: 'too-easy' }, { rating: 'too-hard' },
    { rating: 'about-right' }, { rating: 'too-hard' }
  ] }
];

console.log('# NonoDream optional difficulty feedback diagnostic');
console.log('Synthetic ratings only. This checks bounded controller direction, not human calibration.');
console.log('');
console.log('| Example profile | Mastery | Ratings | Adjustment | Candidate percentile |');
console.log('|---|---:|---:|---:|---:|');
for (const item of sequences) {
  const adjustment = getDifficultyFeedbackAdjustment(item.ratings);
  const percentile = getTargetDifficultyPercentile(item.mastery, item.ratings);
  console.log(`| ${item.name} | ${item.mastery.toFixed(2)} | ${item.ratings.length} | ${adjustment >= 0 ? '+' : ''}${adjustment.toFixed(3)} | ${percentile.toFixed(3)} |`);
  if (percentile < 0.05 || percentile > 0.95) throw new Error('Feedback percentile exceeded its safety bounds.');
}
const newcomerBase = getTargetDifficultyPercentile(0.3);
const newcomerEasy = getTargetDifficultyPercentile(0.3, Array(3).fill({ rating: 'too-easy' }));
const expertBase = getTargetDifficultyPercentile(0.9);
const expertHard = getTargetDifficultyPercentile(0.9, Array(3).fill({ rating: 'too-hard' }));
if (!(newcomerEasy > newcomerBase && expertHard < expertBase)) {
  throw new Error('Feedback direction does not match the intended adaptive behaviour.');
}
