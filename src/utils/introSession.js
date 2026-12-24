/**
 * Tracks whether the intro loading screen has already played during the
 * current browser session. `sessionStorage` is scoped to the tab and is
 * cleared when that browsing session ends, so the intro plays once on the
 * first visit and again in any new session.
 */
const INTRO_STORAGE_KEY = 'hourlyhire:intro-seen';

// Fallback for browsers where sessionStorage is blocked/unavailable.
let introSeenInMemory = false;

export function hasSeenIntro() {
  if (introSeenInMemory) return true;
  if (typeof window === 'undefined') return false;

  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeen() {
  introSeenInMemory = true;

  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    // Storage can be unavailable (e.g. blocked site data); the in-memory flag
    // still prevents the intro from replaying for the rest of this page view.
  }
}
