import { Worker } from 'node:worker_threads';
import { performance } from 'node:perf_hooks';
import { createPreloadPlan } from '../web-port/puzzle-preloader.js';

const adapter = new URL('./worker/node-worker-adapter.mjs', import.meta.url);
const journeySeed = '0123456789abcdef0123456789abcdef';
const ordinarySkills = {
  'four-line-consistency': { observations: 0, readiness: 0.5 },
  'five-line-consistency': { observations: 0, readiness: 0.5 },
  'grouped-band-consistency': { observations: 0, readiness: 0.5 }
};
const expertSkills = {
  'four-line-consistency': { observations: 8, readiness: 1 },
  'five-line-consistency': { observations: 8, readiness: 1 },
  'grouped-band-consistency': { observations: 8, readiness: 1 }
};

function makePlan(size, candidateCount, level, expert = false) {
  return createPreloadPlan({
    level, difficulty: 'normal', size, journeySeed,
    mastery: expert ? 1 : 0.3,
    paceSignal: 0,
    skillProfile: expert ? expertSkills : ordinarySkills,
    candidateCount
  });
}

async function runOne({ size, candidateCount, level, expert = false }) {
  const worker = new Worker(adapter, { type: 'module' });
  const plan = makePlan(size, candidateCount, level, expert);
  const start = performance.now();
  let started = false;
  let maxTimerDriftMs = 0;
  let expectedTick = performance.now() + 10;
  const timer = setInterval(() => {
    const now = performance.now();
    maxTimerDriftMs = Math.max(maxTimerDriftMs, Math.max(0, now - expectedTick));
    expectedTick = now + 10;
  }, 10);

  try {
    const result = await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error(`Worker timed out: ${size}x${size}, pool ${candidateCount}`)), 60_000);
      worker.on('message', message => {
        if (message.__started) { started = true; return; }
        clearTimeout(timeout);
        resolve(message);
      });
      worker.once('error', error => { clearTimeout(timeout); reject(error); });
      worker.postMessage({ id: level, plan });
    });
    const elapsedMs = performance.now() - start;
    if (result.error) throw new Error(result.error);
    return {
      size, candidateCount, expert, elapsedMs: Number(elapsedMs.toFixed(2)),
      candidatesEvaluated: result.selection?.candidatesEvaluated ?? null,
      solved: Boolean(result.analysis?.solved),
      workerMemory: result.__workerMemory,
      mainThreadMaxTimerDriftMs: Number(maxTimerDriftMs.toFixed(2)),
      workerStarted: started
    };
  } finally {
    clearInterval(timer);
    await worker.terminate();
  }
}

async function cancellationProbe() {
  const worker = new Worker(adapter, { type: 'module' });
  const plan = makePlan(15, 5, 9901, true);
  let started = false;
  let lateResult = false;
  worker.on('message', message => {
    if (message.__started) started = true;
    else lateResult = true;
  });
  worker.postMessage({ id: 9901, plan });
  const startWait = performance.now();
  while (!started && performance.now() - startWait < 5000) await new Promise(resolve => setTimeout(resolve, 1));
  const terminateStart = performance.now();
  const termination = await worker.terminate();
  const terminateMs = performance.now() - terminateStart;
  await new Promise(resolve => setTimeout(resolve, 50));
  return { started, terminateMs: Number(terminateMs.toFixed(2)), exitCode: termination, lateResult };
}

const results = [];
for (const [size, count] of [[8, 3], [10, 3], [12, 3], [15, 3], [15, 5]]) {
  results.push(await runOne({ size, candidateCount: count, level: 8000 + size * 10 + count, expert: false }));
}
const cancellation = await cancellationProbe();
console.log(JSON.stringify({
  benchmark: 'NonoDream v1.23.0 Worker-thread runtime profile',
  runtime: process.version,
  platform: `${process.platform}/${process.arch}`,
  cpuCount: (await import('node:os')).availableParallelism?.() ?? null,
  results,
  cancellation
}, null, 2));
