# NonoDream v1.1.0 release notes · Human Feedback Loop

## Release intent

This is a development engine release, not a public production/stability declaration. It adds a direct, optional human signal to the adaptive candidate selector while preserving the existing Bayesian mastery model and gradual grid-size journey.

## Player-visible changes

- The completion dialog now asks **How did that feel?**
- Players may select **Too easy**, **About right** or **Too hard**.
- Feedback is optional. The Next action remains available without answering.
- A selected rating is visibly marked and receives a short confirmation.
- Re-rating the same puzzle during replay replaces its previous rating instead of creating another record.

## Adaptive behaviour

- The latest twelve challenge ratings are stored locally in the player model.
- Ratings are keyed by completed level and puzzle fingerprint.
- Recent ratings use a recency-weighted average and are converted to a bounded candidate-percentile adjustment, maximum ±0.27.
- “Too easy” nudges the selection toward a higher-scored candidate; “Too hard” nudges it toward a lower-scored candidate; “About right” contributes a neutral signal.
- Feedback does not change the overall mastery posterior, technique-readiness posteriors or grid-size selection. This separation prevents one subjective rating from being mistaken for skill evidence.
- The feedback list participates in deterministic worker-preload identity. Submitting a rating invalidates an in-flight or ready preload and schedules a replacement.

## Correctness and compatibility

- Removed an advertised `cross-line-domain-consistency` solver technique that did not have an implementation. A regression test now requires the solver technique catalogue and Bayesian technique registry to match exactly.
- The player-model schema is v4. Schema-v3 saves migrate by preserving global alpha/beta evidence, observation counts, completion counts and technique posteriors while creating an empty feedback history.
- The progress schema/key remains `prasannaone.nonodream.progress.v6`; no puzzle-progress migration is required.
- Service-worker shell bumped from v10 to v11 so installed PWAs fetch the updated HTML, CSS and JavaScript.
- App-like board touch behaviour remains unchanged: no browser pinch zoom over the board; the global viewport is not scale-locked.
- No image generation, photo import, object recognition, accounts, remote telemetry or external AI service.

## Files and tests

The complete archive includes the app source, icons, PWA assets, solver, Bayesian model, adaptive generator, Worker preloader, test suite, simulations, historical benchmark reports, current benchmark scripts, README, architecture, decisions, check map, changelog, version marker and new-chat handoff.

Verification commands: `npm run check`, `npm test`, `npm run bench:feedback`, `npm run bench:nested` and `npm run simulate`. Test counts and benchmark values are recorded in the release report after the final clean-extraction run.

## Known limitations

- Self-reported ratings are subjective and sparse. The ±0.27 cap and recency weighting are an initial conservative controller, not a human-calibrated model.
- Grid-size nudging requires at least two matching “too hard” or “too easy” ratings among the latest three. One rating affects candidate choice only. The size nudge remains provisional until human playtesting.
- The reasoning difficulty score remains provisional. Technique readiness is a proxy from validated solver traces, not direct observation of human thought.
- The solver catalogue is limited to the implemented techniques; no unsupported technique should appear as a shipped feature.
- Physical-device and broad browser testing are deferred by the project owner. Desktop Node benchmarks do not establish phone performance.
