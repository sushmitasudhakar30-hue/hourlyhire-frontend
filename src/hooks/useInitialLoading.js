import { useEffect, useState } from 'react';
import { useAppReady } from '../context/ReadinessContext.js';

/**
 * Demo data lives in local JS modules, so there is no real network request.
 * This hook recreates a short fetch window: once the preloader hands over
 * (or immediately on routes without a preloader), `loading` stays true for
 * `delay` milliseconds so sections can show skeleton placeholders.
 *
 * Pass a `key` (for example a route slug) to replay the loading state when it
 * changes — e.g. navigating from one service detail page to another.
 */
export default function useInitialLoading(delay = 650, key = 'initial') {
  const appReady = useAppReady();
  const [loadedKey, setLoadedKey] = useState(null);
  const loading = !appReady || loadedKey !== key;

  useEffect(() => {
    if (!appReady || loadedKey === key) return undefined;

    const timer = window.setTimeout(() => setLoadedKey(key), delay);
    return () => window.clearTimeout(timer);
  }, [appReady, delay, key, loadedKey]);

  return loading;
}
