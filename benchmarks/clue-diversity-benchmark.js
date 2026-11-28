import { performance } from 'node:perf_hooks';
import { generateAdaptivePuzzle } from '../web-port/adaptive-generator.js';

const SAMPLES = Number.isSafeInteger(Number(process.env.SAMPLES))
  ? Math.max(1, Math.min(20, Number(process.env.SAMPLES))) : 3;
const GRID_SIZES = Array.from({ length: 11 }, (_, index) => index + 5);
const PROFILES = [
  { name: 'newcomer', mastery: 0.3 },
  { name: 'developing', mastery: 0.55 },
  { name: 'experienced', mastery: 0.85 }
];
const round = value => Number(value.toFixed(3));

console.log('# NonoDream clue-rhythm diversity benchmark');
console.log(`Node ${process.version}; ${process.platform}/${process.arch}; ${SAMPLES} selected puzzles per grid/profile; 3 candidates per selection.`);
console.log('Clue-pattern history is shared across grid sizes within each synthetic journey. It is a tie-breaker only; it never rejects puzzles or changes logical validation.');
console.log('');
console.log('| Profile | Grid | Generated | Mean clue novelty | Min clue novelty | Mean batch time | Max batch time |');
console.log('|---|---:|---:|---:|---:|---:|---:|');
let total = 0, failures = 0;
for (const profile of PROFILES) {
  const history = [];
  for (const size of GRID_SIZES) {
    const times = [], novelty = [];
    for (let index = 0; index < SAMPLES; index++) {
      const started = performance.now();
      try {
        const result = generateAdaptivePuzzle({
          level: total + index + 1,
          seed: `nonodream-v090-clues-${profile.name}-${size}-${index}`,
          size,
          mastery: profile.mastery,
          candidateCount: 3,
          maxAttempts: 5000,
          avoidCluePatterns: history
        });
        const signature = result.selection.cluePatternSignature;
        if (signature) history.push(signature);
        if (history.length > 32) history.shift();
        novelty.push(result.selection.cluePatternNovelty);
        times.push(performance.now() - started);
      } catch (error) {
        failures++;
        console.error(`FAILED ${profile.name} ${size}x${size} #${index + 1}: ${error.message}`);
      }
    }
    total += times.length;
    console.log(`| ${profile.name} | ${size}×${size} | ${times.length}/${SAMPLES} | ${novelty.length ? round(novelty.reduce((a,b)=>a+b,0)/novelty.length) : 'n/a'} | ${novelty.length ? round(Math.min(...novelty)) : 'n/a'} | ${times.length ? round(times.reduce((a,b)=>a+b,0)/times.length) : 'n/a'} ms | ${times.length ? round(Math.max(...times)) : 'n/a'} ms |`);
  }
}
console.log('');
console.log(`Total: ${total}/${PROFILES.length * GRID_SIZES.length * SAMPLES} puzzles; ${failures} generation failures.`);
if (failures || total !== PROFILES.length * GRID_SIZES.length * SAMPLES) process.exitCode = 1;
