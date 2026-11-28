# NonoDream v1.3.0 · Clue-rhythm diversity diagnostics

## Test design

Three synthetic player profiles (newcomer, developing and experienced) each selected three puzzles at all eleven sizes. Each selection evaluated a three-candidate batch. The run therefore covered **99/99 selected puzzles** and 297 generated candidate evaluations across the profile/size combinations, with zero generation failures. Recent clue history was shared across grid sizes in each synthetic journey.

The descriptor combines 34 normalised statistics with a multiset of canonical per-line clue tokens. Its 55/45 distance blend is used only as the tertiary candidate tie-breaker, after reasoning score and solution-pattern novelty. It never rejects a valid puzzle or changes the logical difficulty score.

## Timing note

In the recorded Node.js v22.16.0, Linux x64 run, the experienced 15×15 profile's three-candidate batch averaged **391.663 ms**, with a maximum of **572.615 ms** across three selections. This is a useful desktop regression reference, not an Android promise. The full profile-by-size table is preserved in `RAW-RUN-V1.3.0-2026-11-22.md`.

The novelty measure is abstract and intentionally compact. It does not infer what a grid depicts. Run `npm run bench:clues`.
