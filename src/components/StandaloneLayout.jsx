import { Outlet } from 'react-router-dom';
import ScrollToTop from './ScrollToTop.jsx';
import RouteMeta from './RouteMeta.jsx';

/**
 * Minimal full-page layout for routes that should not show the public site
 * chrome (announcement bar, header, footer). Keeps scroll restoration and
 * per-route metadata working the same way as the main Layout.
 */
export default function StandaloneLayout() {
  return (
    <>
      <ScrollToTop />
      <RouteMeta />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}
