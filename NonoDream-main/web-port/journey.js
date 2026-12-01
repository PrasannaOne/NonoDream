/** Per-profile random seed: 128 bits from Web Crypto give each journey its own puzzles. */
export function createJourneySeed() {
  const words = new Uint32Array(4);
  try {
    if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(words);
    else throw new Error('Web Crypto unavailable');
  } catch {
    for (let i = 0; i < words.length; i++) words[i] = Math.floor(Math.random() * 0x100000000);
  }
  if (words.every(value => value === 0)) words[0] = 1;
  return [...words].map(value => value.toString(16).padStart(8, '0')).join('');
}
export function ensureJourneySeed(profile) {
  return typeof profile.journeySeed === 'string' && /^[a-f0-9]{32}$/i.test(profile.journeySeed)
    ? profile : { ...profile, journeySeed: createJourneySeed() };
}
