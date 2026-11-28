import { performance } from 'node:perf_hooks';
import { generateAdaptivePuzzle } from '../web-port/adaptive-generator.js';
import { getVisualNovelty } from '../web-port/puzzle-diversity.js';

const SAMPLES = Number.isSafeInteger(Number(process.env.SAMPLES))
  ? Math.max(3, Math.min(100, Number(process.env.SAMPLES))) : 12;
const GRID_SIZES = Array.from({ length: 11 }, (_, index) => index + 5);

function round(value) { return Number(value.toFixed(3)); }

console.log('# NonoDream solution-pattern diversity benchmark');
console.log(`Node ${process.version}; ${process.platform}/${process.arch}; ${SAMPLES} sequential puzzles per grid size.`);
console.log('Each next puzzle receives the previous 32 solution-pattern signatures. Generation still performs exact uniqueness and enabled human-logic validation.');
console.log('');
console.log('| Grid | Generated | Exact repeats | Near-repeat violations | Mean nearest-pattern novelty | Min distance (cells) | Mean generation | Max generation |');
console.log('|---:|---:|---:|---:|---:|---:|---:|---:|');

let allGenerated = 0;
let allFailures = 0;
for (const size of GRID_SIZES) {
  const history = [];
  const seen = new Set();
  const times = [];
  const noveltyValues = [];
  const distances = [];
  let exactRepeats = 0;
  let nearViolations = 0;

  for (let index = 0; index < SAMPLES; index++) {
    const started = performance.now();
    try {
      const result = generateAdaptivePuzzle({
        level: index + 1,
        seed: `nonodream-v080-diversity-${size}-${String(index).padStart(3, '0')}`,
        size,
        mastery: 0.3,
        candidateCount: 1,
        maxAttempts: 5000,
        avoidVisualPatterns: history
      });
      const puzzle = result.puzzle;
      const novelty = getVisualNovelty(puzzle.solution, history);
      if (seen.has(puzzle.fingerprint)) exactRepeats++;
      if (novelty.minimumDistance !== null && novelty.minimumDistance <= (size >= 8 ? Math.max(2, Math.floor(size * size * 0.04)) : 0)) nearViolations++;
      seen.add(puzzle.fingerprint);
      history.push(puzzle.visualSignature);
      if (history.length > 32) history.shift();
      noveltyValues.push(novelty.novelty);
      if (novelty.minimumDistance !== null) distances.push(novelty.minimumDistance);
      times.push(performance.now() - started);
    } catch (error) {
      allFailures++;
      console.error(`FAILED ${size}x${size} #${index + 1}: ${error.message}`);
    }
  }
  allGenerated += times.length;
  const mean = times.length ? times.reduce((sum, value) => sum + value, 0) / times.length : 0;
  const max = times.length ? Math.max(...times) : 0;
  const meanNovelty = noveltyValues.length ? noveltyValues.reduce((sum, value) => sum + value, 0) / noveltyValues.length : 1;
  const minDistance = distances.length ? Math.min(...distances) : null;
  console.log(`| ${size}×${size} | ${times.length}/${SAMPLES} | ${exactRepeats} | ${nearViolations} | ${round(meanNovelty)} | ${minDistance ?? 'n/a'} | ${round(mean)} ms | ${round(max)} ms |`);
}
console.log('');
console.log(`Total: ${allGenerated}/${GRID_SIZES.length * SAMPLES} puzzles generated; ${allFailures} generation failures.`);
if (allFailures || allGenerated !== GRID_SIZES.length * SAMPLES) process.exitCode = 1;
