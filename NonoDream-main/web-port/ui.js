/* Small UI helpers kept out of app.js: themes, dialogs and sharing. */
export const THEME_KEY = 'prasannaone.nonodream.theme.v1';
export const LEGACY_THEME_KEY = 'prasannaone.nonogram.theme.v1';
export const THEMES = Object.freeze({
  lavender: '#f7f4fb', ocean: '#f0f8fc', rose: '#fff4f6',
  forest: '#f1f7f1', midnight: '#171a27', amoled: '#000000'
});

export function createTheme(storage) {
  function read() {
    try {
      const saved = storage.getItem(THEME_KEY) ?? storage.getItem(LEGACY_THEME_KEY);
      return Object.hasOwn(THEMES, saved) ? saved : 'lavender';
    } catch { return 'lavender'; }
  }
  function apply(theme, persistChoice = false) {
    if (!Object.hasOwn(THEMES, theme)) theme = 'lavender';
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = THEMES[theme];
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      const selected = button.dataset.themeChoice === theme;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    if (persistChoice) { try { storage.setItem(THEME_KEY, theme); } catch (error) { console.warn('Theme preference could not be saved:', error); } }
  }
  return { read, apply };
}

export function openDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
}
export function closeDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
}

export async function shareGame(announce) {
  const shareData = { title: 'NonoDream', text: 'A little logic, one square at a time. Play NonoDream.', url: window.location.href };
  if (typeof navigator.share === 'function') {
    try { await navigator.share(shareData); return; }
    catch (error) { if (error?.name === 'AbortError') return; }
  }
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(shareData.url);
    announce('Game link copied.');
  } catch { window.prompt('Copy this link to share the game:', shareData.url); }
}
