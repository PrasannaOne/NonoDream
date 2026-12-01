import { accrueActiveTime } from './completion.js';

/** Foreground-only solving timer. Idle, hidden and dialog time never accrues. */
export function createActiveTimer(now = () => globalThis.performance?.now?.() ?? Date.now()) {
  let elapsed = 0, startedAt = null;
  return {
    get running() { return startedAt !== null; },
    resume() { if (startedAt === null) startedAt = now(); },
    pause() {
      if (startedAt === null) return;
      elapsed = accrueActiveTime(elapsed, startedAt, now());
      startedAt = null;
    },
    elapsed() { return startedAt === null ? elapsed : accrueActiveTime(elapsed, startedAt, now()); },
    reset(ms = 0) { elapsed = ms; startedAt = null; }
  };
}
