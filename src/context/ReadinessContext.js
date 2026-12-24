import { createContext, useContext } from 'react';

/**
 * `true` once the intro preloader has started handing over to the page
 * (or immediately on routes that do not show the preloader).
 * Data-driven sections use this to hold their skeletons until the handover.
 */
const ReadinessContext = createContext(true);

export function useAppReady() {
  return useContext(ReadinessContext);
}

export default ReadinessContext;
