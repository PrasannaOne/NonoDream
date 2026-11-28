# NonoDream v1.20.0 · hybrid adversarial stress

## Scope

A deterministic 100-case stress run covered 11×11 through 15×15 boards, five structural families (checkerboard, vertical stripes, diagonal mixtures, quadrants and seeded random), and four reveal rates (0%, 8%, 20%, 40%). Each advanced proof stage had an independent 50,000-check cap. Every cell commitment was checked against the generated known completion; known input cells were also checked for preservation.

## Results

- 100/100 cases completed without false contradiction, incorrect commitment or proof-budget overrun.
- 66 solved and 34 safely stalled. A stall is not a failure and is not evidence of uniqueness.
- Maximum observed shared-domain re-propagation rounds: 1.
- Maximum line candidate count reported: 495.
- Grouped-band work: 109,719 checks across the corpus; maximum in one case: 42,396, below the 50,000 cap.
- Shared-domain pattern prunings: 1,364.
- Node/Linux measured latency: mean 3.470 ms, median 0.135 ms, P90 7.226 ms, maximum 34.227 ms. The distribution is strongly skewed by cold-start/JIT effects and should not be treated as a device-independent latency promise.

## Repeated timing investigation

Three representative cases were repeated 15 times in one Node process. The 11×11 diagonal case fell from 37.35 ms on its first run to roughly 1.9–4.3 ms on later runs. The 15×15 quadrant case fell from 85.93 ms to roughly 5.5–11.3 ms after warm-up. This points to runtime warm-up/JIT effects as a contributor to first-run outliers; it does not establish that all outliers are runtime-only. The 13×13 diagonal 40%-revealed case stayed below 5.4 ms in the repeated run.

## Interpretation and limits

- The existing monotonic shared-domain approach remained sound on this known-solution stress sample.
- Difficult diagonal and quadrant cases can stall despite using bounded advanced reasoning. This is safe behaviour, not a contradiction.
- The observed maximum grouped-band workload approached but did not exceed its configured cap.
- These are synthetic Node/Linux shared-core measurements, not browser Worker, Android, low-end-device or human-solving measurements.
- This benchmark does not prove uniqueness, global CSP consistency, or human difficulty.
