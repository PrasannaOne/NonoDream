# NonoDream v1.8.1 · Documentation Reconciliation

**Date:** 2026-11-22  
**Base:** v1.8.0  
**Runtime behavior:** unchanged  
**Progress key:** `prasannaone.nonodream.progress.v6`  
**Player-model schema:** 9  
**Service-worker shell:** `prasannaone-nonodream-shell-v17`

## Purpose

The v1.8.0 checklist retained a stale v0-era product statement that described beginner-first 5×5 onboarding. The current implementation instead starts every new profile directly on a neutral 7×7 puzzle without asking the player to self-classify. The source, tests, README and handoff already described the 7×7 behavior. This patch reconciles the master checklist and architecture documentation with that implementation.

## Changes

- Corrected the current product checklist to state that there is no onboarding questionnaire or starting-size selection and that new profiles start at 7×7.
- Added explicit checklist items for cold-start behavior, legacy schema-v9 normalization, active-board restoration and reset behavior.
- Added the v1.8 independent-oracle milestone and its coverage boundary to the master checklist.
- Updated architecture documentation to current schema 9 and service-worker shell v17 markers.
- Added decision D-044, explicitly superseding historical D-003 and D-043 for current new-journey behavior while retaining the historical records.
- Updated README, version marker, changelog and next-chat handoff.

No gameplay, UI, puzzle generation, solver, player model, storage schema, worker, PWA shell or service-worker runtime code changed.

## Verification

Verification results are recorded in `benchmarks/RELEASE-BENCHMARKS-V1.8.1.md`. Exact test, syntax-check and benchmark transcripts are included under `benchmarks/`.
