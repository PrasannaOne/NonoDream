# NonoDream v1.23.0 · Worker Runtime Profile

**Date:** 2026-11-26  
**Runtime:** Node.js v22.16.0, Linux x64, 4 available CPU threads  
**Purpose:** Execute the production `web-port/puzzle-worker.js` in an isolated Node Worker thread, rather than calling the generator synchronously in the benchmark process.

## Method

- `benchmarks/worker/node-worker-adapter.mjs` is a thin Node `worker_threads` bridge. It imports the actual production `web-port/puzzle-worker.js` and forwards messages without replacing the generator or solver.
- `benchmarks/node-worker-runtime-profile-v1.23.0.mjs` measures message-to-result wall time, worker-isolate heap use, process RSS observed from the worker, and main-thread 10 ms timer drift while the worker generates.
- Ordinary profile, normal difficulty, mastery 0.30, three candidates for 8×8, 10×10, 12×12 and 15×15; also 15×15 with five candidates.
- A separate cancellation probe starts a 15×15 five-candidate expert plan and terminates the active Worker.

## Results

| Board | Candidate pool | Wall time | Worker heap used | Process RSS observed | Main-thread max timer drift |
|---|---:|---:|---:|---:|---:|
| 8×8 | 3 | 62.90 ms | 8.18 MB | 50.44 MB | 0.31 ms |
| 10×10 | 3 | 59.63 ms | 8.47 MB | 51.55 MB | 0.97 ms |
| 12×12 | 3 | 83.39 ms | 7.88 MB | 54.54 MB | 0.51 ms |
| 15×15 | 3 | 199.67 ms | 10.93 MB | 56.46 MB | 0.73 ms |
| 15×15 | 5 | 424.67 ms | 8.73 MB | 56.57 MB | 0.96 ms |

All five generated puzzles solved and evaluated the requested candidate count.

### Cancellation

- Worker received the job: yes.
- `Worker.terminate()` completion: 1.44 ms.
- Exit code: 1 (terminated before normal completion).
- Late result after termination: no.

## Runtime change

`createPuzzlePreloader().invalidate()` previously cleared the pending key but allowed stale generation to continue consuming CPU in the background Worker. It now terminates that Worker immediately. A later request lazily creates a fresh Worker. A regression test verifies that an invalidated worker is terminated, its late message cannot be accepted, and the next plan gets a new worker.

The service-worker shell advances v28→v29 because `puzzle-preloader.js` is part of the offline app shell.

## Limitations

- This is a Node Worker-thread profile of the production worker module, not a browser Worker measurement. The adapter adds a small bridge and Node's scheduler/runtime differs from Chromium/WebView.
- Chromium in this execution environment did not complete even a trivial headless `data:` page navigation, so no valid browser timing is claimed.
- RSS is process-wide, not attributable solely to the worker isolate. `heapUsedBytes` is the worker isolate's heap measurement.
- The 4-core host is not representative of low-end Android. Physical Android, Chrome Android and installed-PWA lifecycle/memory tests remain required.
- These are single-run observations, not stable latency percentiles. A repeat run measured 70.14, 54.10, 77.98, 209.13 and 394.62 ms for the same five profiles, with 2.02 ms termination. The first and repeat runs show normal seed/scheduling and runtime variation; do not treat either as a device SLA. The repeat transcript is `benchmarks/run-logs/v1.23.0/worker-profile-repeat.json`.

## Reproduction

```bash
node benchmarks/node-worker-runtime-profile-v1.23.0.mjs
npm test
npm run check
```
