import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);

test('offline app shell includes the new adaptive generator module', async () => {
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
  assert.match(serviceWorker, /\.\/web-port\/adaptive-generator\.js/);
  assert.match(serviceWorker, /\.\/web-port\/puzzle-diversity\.js/);
  assert.match(serviceWorker, /\.\/web-port\/clue-diversity\.js/);
  assert.match(serviceWorker, /\.\/web-port\/difficulty-calibration\.js/);
});

test('manifest icon paths resolve to packaged NonoDream icons', async () => {
  const manifest = JSON.parse(await readFile(resolve(root, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.short_name, 'NonoDream');
  for (const icon of manifest.icons) {
    const path = resolve(root, icon.src);
    const bytes = await readFile(path);
    assert.deepEqual([...bytes.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
    assert.equal(bytes.readUInt32BE(16), Number(icon.sizes.split('x')[0]));
    assert.equal(bytes.readUInt32BE(20), Number(icon.sizes.split('x')[1]));
  }
});

test('experienced player profiles request a wider worker candidate pool while foreground fallback stays bounded', async () => {
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  assert.match(app, /getAdaptiveCandidateCount\(getGenerationMastery\(playerModel\), getPlayerSkillProfile\(playerModel\)\)/);
  assert.match(app, /candidateCount: 3/);
  assert.match(app, /function buildPreloadPlan/);
});

test('game entrypoint imports the production adaptive generator', async () => {
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  assert.match(app, /from '\.\/adaptive-generator\.js'/);
  assert.match(app, /generateAdaptivePuzzle/);
  assert.match(app, /createVisualSignature/);
  assert.match(app, /recentVisualPatterns/);
  assert.match(app, /recentCluePatterns/);
  assert.match(app, /createCluePatternSignature/);
  assert.match(app, /completeLevel\(progress, finishedLevel, puzzle\.fingerprint, puzzle\.points, puzzle\.visualSignature/);
});


test('every offline app-shell asset exists in the packaged project', async () => {
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  const shell = serviceWorker.match(/const APP_SHELL = \[([\s\S]*?)\]\.map/);
  assert.ok(shell, 'APP_SHELL array should be present');
  const paths = [...shell[1].matchAll(/'([^']+)'/g)].map(match => match[1]).filter(path => path !== './');
  assert.ok(paths.length >= 15);
  for (const asset of paths) {
    await readFile(resolve(root, asset));
  }
});


test('settings explain the local adaptive profile and expose separate learning-only and full-game resets', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  assert.match(html, /Your progress/);
  assert.match(html, /resetLearningButton/);
  assert.match(html, /resetGameButton/);
  assert.match(app, /getGenerationMastery/);
  assert.match(html, /Challenge feedback/);
  assert.match(html, /data-difficulty-rating=\"too-easy\"/);
  assert.match(html, /data-difficulty-rating=\"about-right\"/);
  assert.match(html, /data-difficulty-rating=\"too-hard\"/);
  assert.match(html, /Keeps your current puzzle, completed levels, points and journey/);
  assert.match(html, /Clears the current puzzle, all level progress, points and learning/);
  assert.match(app, /createInitialPlayerModel\(\)/);
  assert.match(app, /recordDifficultyFeedback/);
  assert.match(app, /difficultyFeedback: playerModel\.recentDifficultyFeedback/);
  assert.match(app, /Your board, levels and points were kept/);
  assert.match(app, /A fresh NonoDream journey is ready/);
  assert.equal((app.match(/puzzlePreloader\.invalidate\(\)/g) || []).length, 5);
  const learningReset = app.slice(app.indexOf("$('resetLearningButton')"), app.indexOf("$('resetGameButton')"));
  const fullReset = app.slice(app.indexOf("$('resetGameButton')"), app.indexOf("$('aboutButton')"));
  assert.doesNotMatch(learningReset, /loadLevel\(1\)/);
  assert.match(fullReset, /repository\.reset\(\)/);
  assert.match(fullReset, /progress = ensureJourneySeed\(repository\.reset\(\)\)/);
  assert.match(fullReset, /loadLevel\(1\)/);
  assert.doesNotMatch(fullReset, /removeItem|THEME_KEY|applyTheme/);
});


test('historical v1.3 product contract and current release metadata remain complete', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const decisions = await readFile(resolve(root, 'docs/DECISIONS.md'), 'utf8');
  const checkmap = await readFile(resolve(root, 'docs/NONODREAM-CHECKMAP.md'), 'utf8');
  const fullGridBenchmark = await readFile(resolve(root, 'benchmarks/GENERATION-V0.7.0-ALL-GRIDS.md'), 'utf8');
  const benchmarkScript = await readFile(resolve(root, 'benchmarks/generation-benchmark.js'), 'utf8');
  const diversityDoc = await readFile(resolve(root, 'benchmarks/DIVERSITY-V0.8.0.md'), 'utf8');
  const diversityCode = await readFile(resolve(root, 'web-port/puzzle-diversity.js'), 'utf8');
  const versionFile = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  const releaseNotes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V0.8.0.md'), 'utf8');
  const currentNotes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V1.3.0.md'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');
  const fileMap = await readFile(resolve(root, 'docs/PROJECT-FILE-MAP.md'), 'utf8');
  const clueCode = await readFile(resolve(root, 'web-port/clue-diversity.js'), 'utf8');
  assert.equal(packageData.name, 'nonodream');
  assert.equal(packageData.version, '1.25.0');
  const modelCode = await readFile(resolve(root, 'web-port/bayesian-player-model.js'), 'utf8');
  const controllerCode = await readFile(resolve(root, 'web-port/adaptive-controller.js'), 'utf8');
  const appCode = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  assert.match(modelCode, /PLAYER_MODEL_SCHEMA = 12/);
  assert.match(modelCode, /consumeGridFeedbackNudge/);
  assert.match(controllerCode, /state\.pendingGridFeedbackNudge/);
  assert.match(appCode, /plannedAdaptiveSelection/);
  assert.match(appCode, /consumeGridFeedbackNudge\(playerModel\)/);
  assert.ok(appCode.indexOf('save(); render();') < appCode.indexOf('consumeGridFeedbackNudge(playerModel)'), 'the one-shot nudge must be consumed only after save and render succeed');
  assert.match(packageData.scripts.check, /simulations/);
  assert.match(decisions, /D-017: Browser zoom over the puzzle board \(superseded\)/);
  assert.match(decisions, /D-018: App-like board gesture contract/);
  assert.match(checkmap, /`touch-action: none`/);
  assert.match(checkmap, /5×5 through 15×15/);
  assert.match(decisions, /D-024: Full supported-grid benchmark/);
  assert.match(decisions, /D-025: Observable outcome evidence/);
  assert.match(decisions, /D-026: Separate learning and full-game resets/);
  assert.match(fullGridBenchmark, /5×5–15×15/);
  assert.match(fullGridBenchmark, /297 candidates passed/);
  assert.match(benchmarkScript, /Array.from\(\{ length: 11 \}/);
  assert.match(diversityDoc, /eight rotations and reflections/);
  assert.match(diversityCode, /isVisualNearDuplicate/);
  assert.match(versionFile, /Product version:\*\* 1\.25\.0/);
  const changelog = await readFile(resolve(root, 'CHANGELOG.md'), 'utf8');
  assert.match(changelog, /v1\.5\.0/);
  assert.match(currentNotes, /two of the latest three/);
  assert.match(handoff, /Current version:\*\* 1\.25\.0/);
  assert.match(fileMap, /web-port\//);
  assert.match(packageData.scripts['bench:all'], /bench:feedback/);
  assert.match(packageData.scripts['bench:all'], /bench:paired/);
  const corpus = JSON.parse(await readFile(resolve(root, 'benchmarks/corpus/reference-corpus-v1.3.0.json'), 'utf8'));
  assert.equal(corpus.version, '1.3.0');
  assert.equal(corpus.records.length, 55);
  const pairedReport = await readFile(resolve(root, 'benchmarks/PAIRED-LINE-V1.3.0.md'), 'utf8');
  const corpusReport = await readFile(resolve(root, 'benchmarks/REFERENCE-CORPUS-V1.3.0.md'), 'utf8');
  const releaseBenchmarkReport = await readFile(resolve(root, 'benchmarks/RELEASE-BENCHMARKS-V1.3.0.md'), 'utf8');
  const rawBenchmarkRun = await readFile(resolve(root, 'benchmarks/RAW-RUN-V1.3.0-2026-11-22.md'), 'utf8');
  assert.match(pairedReport, /360-board/);
  assert.match(corpusReport, /55\/55/);
  assert.match(releaseBenchmarkReport, /90\/90/);
  assert.match(rawBenchmarkRun, /npm run bench:all/);
  const pairedBenchmark = await readFile(resolve(root, 'benchmarks/paired-line-consistency-benchmark.js'), 'utf8');
  assert.match(pairedBenchmark, /paired-line consistency benchmark/);
  const engineCode = await readFile(resolve(root, 'web-port/puzzle-engine.js'), 'utf8');
  const adaptiveCode = await readFile(resolve(root, 'web-port/adaptive-generator.js'), 'utf8');
  assert.match(engineCode, /paired-line-consistency/);
  assert.match(engineCode, /maxPairedLineChecks/);
  assert.match(adaptiveCode, /getGenerationPairedLineBudget/);
  assert.match(clueCode, /normalised by line length/);
  assert.match(releaseNotes, /Journey Diversity/);
  assert.match(checkmap, /clue-rhythm/);
  const progress = await readFile(resolve(root, 'web-port/progress.js'), 'utf8');
  assert.match(progress, /nonodream\.progress\.v6/);
  assert.match(progress, /nonodream\.progress\.v5/);
});

test('active-time and interaction telemetry are wired into gameplay and persistence', async () => {
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  const progress = await readFile(resolve(root, 'web-port/progress.js'), 'utf8');
  const model = await readFile(resolve(root, 'web-port/bayesian-player-model.js'), 'utf8');
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  assert.match(app, /visibilitychange/);
  assert.match(app, /pagehide/);
  assert.match(app, /addEventListener\('blur'/);
  assert.match(app, /addEventListener\('focus'/);
  assert.match(app, /setInterval\(\(\) => .*15_000/);
  assert.match(app, /pauseActiveTimer/);
  assert.match(app, /activeElapsedMs/);
  assert.match(app, /fillActions: actionStats\.fillActions/);
  assert.match(app, /crossActions: actionStats\.crossActions/);
  assert.match(app, /completedRows: actionStats\.completedRows/);
  assert.match(progress, /activeElapsedMs/);
  assert.match(model, /PLAYER_MODEL_SCHEMA = 12/);
  assert.match(model, /correctCrosses/);
  assert.match(model, /correctFills/);
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
});

test('v1.4 historical release documentation remains complete', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const version = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  const readme = await readFile(resolve(root, 'README.md'), 'utf8');
  const releaseNotes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V1.4.0.md'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');
  const report = await readFile(resolve(root, 'benchmarks/RAW-RUN-V1.4.0-2026-11-22.md'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(version, /Product version:\*\* 1\.25\.0/);
  assert.match(readme, /Current release · v1\.25\.0/);
  assert.match(releaseNotes, /Foreground-only timing/);
  assert.match(releaseNotes, /fill\/cross accuracy/);
  assert.match(handoff, /Current version:\*\* 1\.25\.0/);
  assert.match(report, /NonoDream full-grid adaptive generation benchmark/);
  assert.match(report, /6\/6 fixtures passed/);
});


test('v1.5 adaptive progression uses clean pace acceleration and comfortable grid feedback', async () => {
  const controller = await readFile(resolve(root, 'web-port/adaptive-controller.js'), 'utf8');
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  const generator = await readFile(resolve(root, 'web-port/adaptive-generator.js'), 'utf8');
  const preload = await readFile(resolve(root, 'web-port/puzzle-preloader.js'), 'utf8');
  assert.match(controller, /getProgressionProfile/);
  assert.match(controller, /fast-lane-strong-accurate-fast-completions/);
  assert.match(controller, /comfortable-grid-size-preference/);
  assert.match(controller, /paceSignal/);
  assert.match(app, /getProgressionProfile\(playerModel\)\.paceSignal/);
  assert.match(generator, /tempoBoost/);
  assert.match(preload, /paceSignal/);
});


test('v1.5 release metadata and fast-lane progression benchmark are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const version = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  const readme = await readFile(resolve(root, 'README.md'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');
  const report = await readFile(resolve(root, 'benchmarks/PROGRESSION-V1.5.0.md'), 'utf8');
  const script = await readFile(resolve(root, 'benchmarks/progression-benchmark.js'), 'utf8');
  const controller = await readFile(resolve(root, 'web-port/adaptive-controller.js'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(version, /Product version:\*\* 1\.25\.0/);
  assert.match(readme, /Current release · v1\.25\.0/);
  assert.match(handoff, /Current version:\*\* 1\.25\.0/);
  assert.match(report, /5×5 → 8×8 → 12×12 → 15×15/);
  assert.match(report, /10×10 specialist/);
  assert.match(script, /Fast but inaccurate/);
  assert.match(controller, /comfortable-grid-size-preference/);
  assert.match(controller, /fast-lane-strong-accurate-fast-completions/);
  assert.match(packageData.scripts['bench:all'], /bench:progression/);
});


test('v1.6 cold-start placement and engine-relative difficulty calibration are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const version = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  const readme = await readFile(resolve(root, 'README.md'), 'utf8');
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');
  const calibration = JSON.parse(await readFile(resolve(root, 'benchmarks/cold-start-difficulty-calibration-v1.21.0.json'), 'utf8'));
  const calibrationCode = await readFile(resolve(root, 'web-port/difficulty-calibration.js'), 'utf8');
  const calibrationReport = await readFile(resolve(root, 'benchmarks/DIFFICULTY-CALIBRATION-V1.6.0.md'), 'utf8');
  const model = await readFile(resolve(root, 'web-port/bayesian-player-model.js'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(version, /Product version:\*\* 1\.25\.0/);
  assert.match(readme, /Current release · v1\.25\.0/);
  assert.match(handoff, /Current version:\*\* 1\.25\.0/);
  assert.equal(calibration.version, '1.21.0');
  assert.equal(calibration.totalSamples, 440);
  assert.equal(calibration.totalFailures, 0);
  assert.match(calibrationCode, /engine-reference-40-per-size-v1.21.0/);
  assert.match(calibrationCode, /humanCalibrated: false/);
  assert.match(calibrationCode, /NOT a human difficulty calibration/);
  assert.match(calibrationReport, /440/);
  assert.match(model, /PLAYER_MODEL_SCHEMA = 12/);
  assert.match(html, /id=\"board\"/);
  assert.doesNotMatch(html, /placementDialog|data-start-placement|Where should we begin/);
  assert.doesNotMatch(app, /recordColdStartPlacement|shouldPromptForColdStartPlacement|placementDialog/);
  assert.match(packageData.scripts['bench:all'], /bench:calibration/);
});


test('v1.8 independent oracle release artifacts and honest scope are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const version = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  const readme = await readFile(resolve(root, 'README.md'), 'utf8');
  const oracle = await readFile(resolve(root, 'benchmarks/independent-row-mask-oracle.js'), 'utf8');
  const benchmark = await readFile(resolve(root, 'benchmarks/independent-oracle-benchmark.js'), 'utf8');
  const audit = await readFile(resolve(root, 'docs/TECHNICAL-AUDIT-V1.7.0.md'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(version, /Product version:\*\* 1\.25\.0/);
  assert.match(readme, /126 deterministic generated puzzles across every supported size/);
  assert.match(packageData.scripts['bench:all'], /bench:oracle/);
  assert.match(benchmark, /Cases: \$\{cases\}/);
  assert.match(audit, /Technique readiness is indirect/);
  assert.doesNotMatch(oracle, /countSolutions\s*\(|solveLogically\s*\(/);
});


test('v1.10 full-range verification and performance artifacts are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const version = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  const readme = await readFile(resolve(root, 'README.md'), 'utf8');
  const architecture = await readFile(resolve(root, 'docs/ARCHITECTURE.md'), 'utf8');
  const checkmap = await readFile(resolve(root, 'docs/NONODREAM-CHECKMAP.md'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  const oracleTest = await readFile(resolve(root, 'tests/independent-oracle.test.js'), 'utf8');
  const intelligenceTest = await readFile(resolve(root, 'tests/puzzle-intelligence.test.js'), 'utf8');
  const oracleBenchmark = await readFile(resolve(root, 'benchmarks/independent-oracle-benchmark.js'), 'utf8');
  const stressBenchmark = await readFile(resolve(root, 'benchmarks/performance-stress-benchmark.js'), 'utf8');
  const releaseNotes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V1.10.0.md'), 'utf8');
  const playtestProtocol = await readFile(resolve(root, 'docs/HUMAN-PLAYTEST-PROTOCOL.md'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(version, /Product version:\*\* 1\.25\.0/);
  assert.match(version, /126 deterministic generated puzzles/);
  assert.match(version, /5,000,000-node cap at 11×11/);
  assert.match(readme, /Current release · v1\.25\.0/);
  assert.match(architecture, /v1\.11\.0/);
  assert.match(architecture, /126 deterministic (?:cases|generated puzzles)/);
  assert.match(checkmap, /72 adversarial low-budget solver checks/);
  assert.match(handoff, /Current version:\*\* 1\.25\.0/);
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
  assert.match(oracleTest, /extends exact differential checks through 15x15/);
  assert.match(intelligenceTest, /adversarial low-budget solver profiles/);
  assert.match(oracleBenchmark, /5,000,000/);
  assert.match(stressBenchmark, /heapUsed/);
  assert.match(stressBenchmark, /maxAttempts: 500/);
  assert.match(stressBenchmark, /: 8;/);
  assert.match(packageData.scripts['bench:all'], /bench:stress/);
  assert.match(packageData.scripts['bench:stress'], /--expose-gc/);
  assert.match(releaseNotes, /No save migration is required/);
  assert.match(playtestProtocol, /proposed, not yet executed/);
  assert.match(playtestProtocol, /Keep gameplay telemetry on the participant's device by default/);
});



test('v1.11 randomized proof-soundness assurance is packaged and accurately scoped', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const version = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  const readme = await readFile(resolve(root, 'README.md'), 'utf8');
  const architecture = await readFile(resolve(root, 'docs/ARCHITECTURE.md'), 'utf8');
  const checkmap = await readFile(resolve(root, 'docs/NONODREAM-CHECKMAP.md'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');
  const benchmark = await readFile(resolve(root, 'benchmarks/proof-soundness-property-benchmark.js'), 'utf8');
  const releaseNotes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V1.11.0.md'), 'utf8');
  const testFile = await readFile(resolve(root, 'tests/puzzle-intelligence.test.js'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(version, /Product version:\*\* 1\.25\.0/);
  assert.match(readme, /Current release · v1\.25\.0/);
  assert.match(architecture, /v1\.11\.0 proof-soundness verification/);
  assert.match(checkmap, /300 total/);
  assert.match(handoff, /300 known-valid partial boards/);
  assert.match(benchmark, /known completion/);
  assert.match(packageData.scripts['bench:all'], /bench:soundness/);
  assert.match(packageData.scripts['bench:all'], /bench:expert-pool:smoke/);
  assert.match(packageData.scripts['bench:expert-pool'], /expert-candidate-pool-benchmark/);
  assert.match(packageData.scripts['bench:soundness'], /proof-soundness-property-benchmark/);
  assert.match(releaseNotes, /does not prove solver soundness/);
  assert.match(testFile, /randomized known-solution partial boards/);
});


test('v1.13 three-line reasoning, bounded Worker budget and schema migration are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const engine = await readFile(resolve(root, 'web-port/puzzle-engine.js'), 'utf8');
  const adaptive = await readFile(resolve(root, 'web-port/adaptive-generator.js'), 'utf8');
  const model = await readFile(resolve(root, 'web-port/bayesian-player-model.js'), 'utf8');
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  const benchmark = await readFile(resolve(root, 'benchmarks/three-line-consistency-benchmark.js'), 'utf8');
  const report = await readFile(resolve(root, 'benchmarks/RELEASE-BENCHMARKS-V1.13.0.md'), 'utf8');
  const notes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V1.13.0.md'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(engine, /'three-line-consistency'/);
  assert.match(engine, /maxThreeLineChecks/);
  assert.match(engine, /Do not begin a triple that cannot be exhaustively completed/);
  assert.match(adaptive, /getGenerationThreeLineBudget/);
  assert.match(model, /PLAYER_MODEL_SCHEMA = 12/);
  assert.match(model, /'three-line-consistency'/);
  assert.match(app, /maxThreeLineChecks: 0/);
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
  assert.match(benchmark, /cases: 220/);
  assert.match(report, /220\/220/);
  assert.match(notes, /does not prove solver soundness/);
  assert.match(packageData.scripts['bench:all'], /bench:three-line/);
});


test('v1.14 four-line reasoning, Bayesian gate and foreground safety are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const engine = await readFile(resolve(root, 'web-port/puzzle-engine.js'), 'utf8');
  const adaptive = await readFile(resolve(root, 'web-port/adaptive-generator.js'), 'utf8');
  const model = await readFile(resolve(root, 'web-port/bayesian-player-model.js'), 'utf8');
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  const benchmark = await readFile(resolve(root, 'benchmarks/four-line-consistency-benchmark.js'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(engine, /'four-line-consistency'/);
  assert.match(engine, /maxFourLineChecks/);
  assert.match(engine, /an interrupted group is never used to prune any domain/);
  assert.match(adaptive, /getGenerationFourLineBudget/);
  assert.match(model, /PLAYER_MODEL_SCHEMA = 12/);
  assert.match(model, /'four-line-consistency'/);
  assert.match(app, /maxFourLineChecks: 0/);
  assert.match(benchmark, /independent row-mask exact-search oracle/);
  assert.match(packageData.scripts['bench:all'], /bench:four-line/);
});


test('v1.15 four-line axis diagnostics, column-only proof and budget assurance are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const engine = await readFile(resolve(root, 'web-port/puzzle-engine.js'), 'utf8');
  const fourLineTests = await readFile(resolve(root, 'tests/four-line-consistency.test.js'), 'utf8');
  const benchmark = await readFile(resolve(root, 'benchmarks/four-line-consistency-benchmark.js'), 'utf8');
  const report = await readFile(resolve(root, 'benchmarks/RELEASE-BENCHMARKS-V1.15.0.md'), 'utf8');
  const checkmap = await readFile(resolve(root, 'docs/NONODREAM-CHECKMAP.md'), 'utf8');
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(engine, /fourLineAxisFilter/);
  assert.match(engine, /fourLineRowChecks/);
  assert.match(engine, /fourLineColumnChecks/);
  assert.match(engine, /fourLineRowPatternRemovals/);
  assert.match(engine, /fourLineColumnPatternRemovals/);
  assert.match(fourLineTests, /column-primary path alone/);
  assert.match(fourLineTests, /propagationCycles >= 2/);
  assert.match(fourLineTests, /budget boundary never exceeds its cap/);
  assert.match(benchmark, /four-line-consistency-v2/);
  assert.match(report, /v1\.15\.0/);
  assert.match(checkmap, /v1\.15\.0 four-line solver assurance/);
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
  assert.match(packageData.scripts['bench:all'], /bench:four-line/);
});


test('historical v1.16 five-line fixture, adaptive gate, foreground safety and release artifacts remain packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const engine = await readFile(resolve(root, 'web-port/puzzle-engine.js'), 'utf8');
  const adaptive = await readFile(resolve(root, 'web-port/adaptive-generator.js'), 'utf8');
  const model = await readFile(resolve(root, 'web-port/bayesian-player-model.js'), 'utf8');
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  const fixture = await readFile(resolve(root, 'benchmarks/fixtures/five-line-consistency-cases.js'), 'utf8');
  const tests = await readFile(resolve(root, 'tests/five-line-consistency.test.js'), 'utf8');
  const benchmark = await readFile(resolve(root, 'benchmarks/five-line-consistency-benchmark.js'), 'utf8');
  const report = await readFile(resolve(root, 'benchmarks/RELEASE-BENCHMARKS-V1.16.0.md'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(engine, /'five-line-consistency'/);
  assert.match(engine, /maxFiveLineChecks/);
  assert.match(engine, /fiveLineBudgetExhausted/);
  assert.match(adaptive, /getGenerationFiveLineBudget/);
  assert.match(model, /PLAYER_MODEL_SCHEMA = 12/);
  assert.match(model, /'five-line-consistency'/);
  assert.match(app, /maxFiveLineChecks: 0/);
  const analyser = await readFile(resolve(root, 'web-port/difficulty-analyzer.js'), 'utf8');
  assert.match(analyser, /maxFiveLineChecks: 0/);
  assert.match(fixture, /five-line-unique-8x8-column-quintuple-01/);
  assert.match(tests, /retains its independently verified proof on the stored v1\.17 four-line-stall state/);
  assert.match(tests, /shared hybrid propagation combines three-\/four-line eliminations/);
  assert.match(benchmark, /oppositeValuesRejected/);
  assert.match(benchmark, /fiveLineChecks/);
  assert.match(report, /168\/168/);
  assert.match(report, /five-line consistency/i);
  assert.match(handoff, /v1\.16\.0/);
  assert.match(packageData.scripts['bench:all'], /bench:five-line/);
  assert.ok(packageData.scripts.check.includes("'*.mjs'"));
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
});

test('five-line research script and benchmark commands resolve to packaged files', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const researchScript = packageData.scripts['research:five-line'];
  assert.equal(researchScript, 'node benchmarks/research-five-line-consistency.mjs');
  await readFile(resolve(root, 'benchmarks/research-five-line-consistency.mjs'), 'utf8');
  await readFile(resolve(root, 'benchmarks/five-line-consistency-benchmark.js'), 'utf8');
  assert.match(packageData.scripts['bench:all'], /bench:five-line/);
  assert.ok(packageData.scripts['check'].includes("'*.mjs'"));
});

test('v1.17 complementary five-line axis fixture, Worker batch diagnostics and release evidence are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const adaptive = await readFile(resolve(root, 'web-port/adaptive-generator.js'), 'utf8');
  const preload = await readFile(resolve(root, 'web-port/puzzle-preload-core.js'), 'utf8');
  const fixture = await readFile(resolve(root, 'benchmarks/fixtures/five-line-consistency-cases.js'), 'utf8');
  const tests = await readFile(resolve(root, 'tests/five-line-consistency.test.js'), 'utf8');
  const preloadTests = await readFile(resolve(root, 'tests/adaptive-preload.test.js'), 'utf8');
  const benchmark = await readFile(resolve(root, 'benchmarks/five-line-worker-stress-benchmark.js'), 'utf8');
  const activeProof = await readFile(resolve(root, 'benchmarks/verify-active-five-line-worker-candidate.mjs'), 'utf8');
  const report = await readFile(resolve(root, 'benchmarks/RELEASE-BENCHMARKS-V1.17.0.md'), 'utf8');
  const fresh = await readFile(resolve(root, 'benchmarks/FRESH-ARCHIVE-RETEST-V1.17.0.md'), 'utf8');
  const releaseNotes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V1.17.0.md'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');
  const checkmap = await readFile(resolve(root, 'docs/NONODREAM-CHECKMAP.md'), 'utf8');
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
  assert.match(fixture, /fiveLineUnique8x8Row/);
  assert.match(tests, /five-row consistency forces the transposed fixture cells/);
  assert.match(tests, /row-primary five-line proof can solve the transposed fixture/);
  assert.match(adaptive, /fiveLineCandidateWork/);
  assert.match(adaptive, /fiveLineBatchChecks/);
  assert.match(adaptive, /maxFiveLineCandidateChecks/);
  assert.match(adaptive, /engineRelativeDifficultyPercentile/);
  assert.match(preloadTests, /reports five-line proof work across every candidate/);
  assert.match(benchmark, /fiveLineCandidateWork/);
  assert.match(activeProof, /946352/);
  assert.match(activeProof, /count, 1/);
  assert.equal(packageData.scripts['verify:five-line-active-candidate'], 'node benchmarks/verify-active-five-line-worker-candidate.mjs');
  assert.match(packageData.scripts['bench:all'], /bench:five-line-worker/);
  assert.match(report, /49,912/);
  assert.match(report, /946,352/);
  assert.match(report, /not real browser Worker-thread isolation/);
  assert.match(fresh, /fresh extraction/i);
  assert.match(releaseNotes, /row-primary/);
  assert.match(handoff, /v1\.17\.0/);
  assert.match(checkmap, /v1\.17\.0/);
});

test('v1.18 shared hybrid-domain propagation and complete release documentation are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const engine = await readFile(resolve(root, 'web-port/puzzle-engine.js'), 'utf8');
  const hybridTests = await readFile(resolve(root, 'tests/hybrid-domain-propagation.test.js'), 'utf8');
  const hybridBenchmark = await readFile(resolve(root, 'benchmarks/hybrid-domain-propagation-benchmark.js'), 'utf8');
  const fiveLineTests = await readFile(resolve(root, 'tests/five-line-consistency.test.js'), 'utf8');
  const fiveLineBenchmark = await readFile(resolve(root, 'benchmarks/five-line-consistency-benchmark.js'), 'utf8');
  const readme = await readFile(resolve(root, 'README.md'), 'utf8');
  const architecture = await readFile(resolve(root, 'docs/ARCHITECTURE.md'), 'utf8');
  const decisions = await readFile(resolve(root, 'docs/DECISIONS.md'), 'utf8');
  const checkmap = await readFile(resolve(root, 'docs/NONODREAM-CHECKMAP.md'), 'utf8');
  const fileMap = await readFile(resolve(root, 'docs/PROJECT-FILE-MAP.md'), 'utf8');
  const version = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  const changelog = await readFile(resolve(root, 'CHANGELOG.md'), 'utf8');
  const releaseReport = await readFile(resolve(root, 'benchmarks/RELEASE-BENCHMARKS-V1.18.0.md'), 'utf8');
  const releaseNotes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V1.18.0.md'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');

  assert.equal(packageData.version, '1.25.0');
  assert.equal(packageData.scripts['bench:hybrid'], 'node benchmarks/hybrid-domain-propagation-benchmark.js');
  assert.match(packageData.scripts['bench:all'], /bench:hybrid/);
  assert.match(engine, /getSharedLineDomains/);
  assert.match(engine, /commitSharedDomainConsensus/);
  assert.match(engine, /hybridDomainPrunings/);
  assert.match(engine, /hybridBoardFilterRemovals/);
  assert.match(engine, /hybridPropagationRounds/);
  assert.match(hybridTests, /shared hybrid domains let three- and four-line eliminations cooperate on both fixture axes/);
  assert.match(hybridTests, /maxFiveLineChecks: 0/);
  assert.match(hybridBenchmark, /samplesPerSize = 20/);
  assert.match(hybridBenchmark, /const sizes = \[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15\]/);
  assert.match(fiveLineTests, /stored v1\.17 four-line-stall state/);
  assert.match(fiveLineBenchmark, /oppositeValuesRejected/);
  assert.match(readme, /Current release · v1\.25\.0/);
  assert.match(readme, /shared hybrid-domain propagation/i);
  assert.match(architecture, /Shared hybrid-domain propagation · v1\.18\.0/);
  assert.match(decisions, /D-057: Share monotonic candidate domains/);
  assert.match(checkmap, /v1\.18\.0 shared hybrid-domain propagation/);
  assert.match(fileMap, /v1\.18\.0 shared hybrid-domain propagation additions/);
  assert.match(version, /Product version:\*\* 1\.25\.0/);
  assert.match(changelog, /1\.18\.0 · Shared Hybrid-Domain Propagation/);
  assert.match(releaseReport, /Shared hybrid-domain soundness and propagation/);
  assert.match(releaseReport, /179\/179 passed/);
  assert.match(releaseNotes, /row and column candidate domains/i);
  assert.match(handoff, /Current version:\*\* 1\.25\.0/);
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
});


test('v1.19 grouped-band consistency is wired, evidence-gated and packaged for offline use', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const engine = await readFile(resolve(root, 'web-port/puzzle-engine.js'), 'utf8');
  const scheduler = await readFile(resolve(root, 'web-port/line-group-scheduler.js'), 'utf8');
  const adaptive = await readFile(resolve(root, 'web-port/adaptive-generator.js'), 'utf8');
  const analyser = await readFile(resolve(root, 'web-port/difficulty-analyzer.js'), 'utf8');
  const model = await readFile(resolve(root, 'web-port/bayesian-player-model.js'), 'utf8');
  const app = await readFile(resolve(root, 'web-port/app.js'), 'utf8');
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  const tests = await readFile(resolve(root, 'tests/grouped-band-consistency.test.js'), 'utf8');
  const benchmark = await readFile(resolve(root, 'benchmarks/grouped-band-consistency-benchmark.js'), 'utf8');
  const readme = await readFile(resolve(root, 'README.md'), 'utf8');
  const architecture = await readFile(resolve(root, 'docs/ARCHITECTURE.md'), 'utf8');
  const checkmap = await readFile(resolve(root, 'docs/NONODREAM-CHECKMAP.md'), 'utf8');
  const version = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  const changelog = await readFile(resolve(root, 'CHANGELOG.md'), 'utf8');
  const report = await readFile(resolve(root, 'benchmarks/RELEASE-BENCHMARKS-V1.19.0.md'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');

  assert.equal(packageData.version, '1.25.0');
  assert.equal(packageData.scripts['bench:grouped-band'], 'node benchmarks/grouped-band-consistency-benchmark.js');
  assert.match(packageData.scripts['bench:all'], /bench:grouped-band/);
  assert.match(engine, /'grouped-band-consistency'/);
  assert.match(engine, /maxGroupedLineChecks/);
  assert.match(engine, /grouped-band-empty-domain/);
  assert.match(engine, /grouped-band-no-supported-tuples/);
  assert.match(scheduler, /partitionLineGroups/);
  assert.match(scheduler, /11→5\+3\+3/);
  assert.match(scheduler, /15→5\+5\+5/);
  assert.match(adaptive, /getGenerationGroupedBandBudget/);
  assert.match(adaptive, /fiveLine\.observations < 2/);
  assert.match(analyser, /groupedBandConsistencyCount/);
  assert.match(model, /'grouped-band-consistency'/);
  assert.match(app, /maxGroupedLineChecks: 0/);
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
  assert.match(serviceWorker, /\.\/web-port\/line-group-scheduler\.js/);
  assert.match(tests, /11x11 grouped consistency couples 5\+3\+3 bands/);
  assert.match(tests, /15x15 grouped consistency couples 5\+5\+5 bands/);
  assert.match(benchmark, /220 seeded known-solution partial boards/);
  assert.match(readme, /Current release · v1\.25\.0/);
  assert.match(architecture, /Grouped-band consistency · v1\.19\.0/);
  assert.match(checkmap, /v1\.19\.0 grouped-band consistency/);
  assert.match(version, /Product version:\*\* 1\.25\.0/);
  assert.match(changelog, /1\.19\.0 · Grouped-Band Consistency/);
  assert.match(report, /zero false contradictions and zero incorrect commitments/);
  assert.match(handoff, /Current version:\*\* 1\.25\.0/);
});

test('v1.20 adversarial hybrid assurance benchmark and regression are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const benchmark = await readFile(resolve(root, 'benchmarks/hybrid-adversarial-stress-v1.20.0.js'), 'utf8');
  const regression = await readFile(resolve(root, 'tests/hybrid-adversarial-stress.test.js'), 'utf8');
  const report = await readFile(resolve(root, 'benchmarks/HYBRID-ADVERSARIAL-STRESS-V1.20.0.md'), 'utf8');
  const releaseNotes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V1.20.0.md'), 'utf8');
  const version = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  const changelog = await readFile(resolve(root, 'CHANGELOG.md'), 'utf8');
  const readme = await readFile(resolve(root, 'README.md'), 'utf8');
  const handoff = await readFile(resolve(root, 'NEXT-CHAT-HANDOFF.md'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.equal(packageData.scripts['bench:hybrid-stress'], 'node benchmarks/hybrid-adversarial-stress-v1.20.0.js');
  assert.match(benchmark, /const BUDGET = 50000/);
  assert.match(benchmark, /false contradictions: 0/);
  assert.match(regression, /11x11–15x15 structures/);
  assert.match(report, /42,396/);
  assert.match(releaseNotes, /190\/190 automated tests/);
  assert.match(version, /Product version:\*\* 1\.25\.0/);
  assert.match(changelog, /1\.20\.0 · Hybrid Adversarial Assurance/);
  assert.match(readme, /Current release · v1\.25\.0/);
  assert.match(handoff, /Current version:\*\* 1\.25\.0/);
});


test('v1.21 reasoning-trace attribution fixes and deterministic audit are packaged', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  const engine = await readFile(resolve(root, 'web-port/puzzle-engine.js'), 'utf8');
  const analyser = await readFile(resolve(root, 'web-port/difficulty-analyzer.js'), 'utf8');
  const audit = await readFile(resolve(root, 'benchmarks/reasoning-trace-audit-v1.21.0.js'), 'utf8');
  const report = await readFile(resolve(root, 'benchmarks/REASONING-TRACE-AUDIT-V1.21.0.md'), 'utf8');
  const releaseNotes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V1.21.0.md'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.equal(packageData.scripts['bench:trace-audit'], 'node benchmarks/reasoning-trace-audit-v1.21.0.js');
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
  assert.match(engine, /proofDepth: nestedProofPatternsRejected > 0 \? 2 : 1/);
  assert.match(engine, /nestedLinePatternProbes: nestedLinePatternProbes - nestedProbesAtDomainStart/);
  assert.match(analyser, /human-logic-trace-v14-actual-proof-depth-and-event-work/);
  assert.match(audit, /nonodream-trace-attribution-v121/);
  assert.match(report, /Duplicate cell attributions \| 0/);
  assert.match(releaseNotes, /Reasoning-Trace Accuracy/);
});


test('v1.22 generator trace-selection audit remains packaged in the v1.24 runtime shell', async () => {
  const packageData = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const serviceWorker = await readFile(resolve(root, 'service-worker.js'), 'utf8');
  const benchmark = await readFile(resolve(root, 'benchmarks/generator-trace-ranking-audit-v1.22.0.js'), 'utf8');
  const report = await readFile(resolve(root, 'benchmarks/GENERATOR-TRACE-SELECTION-V1.22.0.md'), 'utf8');
  const testFile = await readFile(resolve(root, 'tests/generator-trace-ranking.test.js'), 'utf8');
  const version = await readFile(resolve(root, 'VERSION.md'), 'utf8');
  assert.equal(packageData.version, '1.25.0');
  assert.equal(packageData.scripts['bench:trace-ranking'], 'node benchmarks/generator-trace-ranking-audit-v1.22.0.js');
  assert.match(packageData.scripts['bench:all'], /bench:trace-ranking/);
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
  assert.match(benchmark, /330/);
  assert.match(report, /14\/20 \(70%\)/);
  assert.match(report, /selected candidate was identical under the legacy and corrected scoring in all 30 batches/);
  assert.match(testFile, /legacy nested-event scoring overstates/);
  assert.match(version, /Product version:\*\* 1\.25\.0/);
});


test('v1.23 Worker runtime profiling remains packaged in v1.24', async () => {
  const root = new URL('../', import.meta.url);
  const read = async path => await (await import('node:fs/promises')).readFile(new URL(path, root), 'utf8');
  const version = await read('VERSION.md');
  const workerProfile = await read('benchmarks/node-worker-runtime-profile-v1.23.0.mjs');
  const adapter = await read('benchmarks/worker/node-worker-adapter.mjs');
  const preloader = await read('web-port/puzzle-preloader.js');
  const serviceWorker = await read('service-worker.js');
  assert.match(version, /Product version:\*\* 1\.25\.0/);
  assert.match(version, /shell-v38/);
  assert.match(workerProfile, /node-worker-adapter/);
  assert.match(adapter, /puzzle-worker\.js/);
  assert.match(preloader, /Terminate it immediately/);
  assert.match(serviceWorker, /prasannaone-nonodream-shell-v38/);
});

test('v1.24 mobile interface guardrails and release metadata are packaged', async () => {
  const layout = await readFile(resolve(root, 'web-port/layout.js'), 'utf8');
  const boardView = await readFile(resolve(root, 'web-port/board-view.js'), 'utf8');
  const styles = await readFile(resolve(root, 'web-port/styles.css'), 'utf8');
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const releaseNotes = await readFile(resolve(root, 'docs/RELEASE-NOTES-V1.24.0.md'), 'utf8');

  assert.match(layout, /export function getMajorGridDividerIndices/);
  assert.match(layout, /if \(size < 10\) return \[\]/);
  assert.match(boardView, /getMajorGridDividerIndices\(puzzle\.width\)/);
  assert.match(boardView, /verticalDividers\.has\(col\)/);
  assert.match(boardView, /horizontalDividers\.has\(row\)/);
  assert.match(styles, /--grid-stroke: clamp\(1\.1px/);
  assert.match(styles, /\.row-clue\s*\{[\s\S]*?gap: \.52em/);
  assert.match(html, /title="Restart puzzle"/);
  assert.match(releaseNotes, /7×7 board stays visually continuous/);
});
