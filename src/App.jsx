import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Preloader from './components/Preloader.jsx';
import ReadinessContext from './context/ReadinessContext.js';
import { hasSeenIntro, markIntroSeen } from './utils/introSession.js';
import Layout from './components/Layout.jsx';
import StandaloneLayout from './components/StandaloneLayout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import HowItWorksPage from './pages/HowItWorksPage.jsx';
import Services from './pages/Services.jsx';
import ServiceDetails from './pages/ServiceDetails.jsx';
import FAQ from './pages/FAQ.jsx';
import Contact from './pages/Contact.jsx';
import SignIn from './pages/SignIn.jsx';
import Terms from './pages/Terms.jsx';
import NotFound from './pages/NotFound.jsx';

const WorkerLayout = lazy(() =>
  import('./modules/worker/layouts/WorkerLayout.jsx'),
);
const WorkerAttendanceDashboard = lazy(() =>
  import('./modules/worker/views/WorkerAttendanceDashboard.jsx'),
);
const WorkerFeaturePlaceholder = lazy(() =>
  import('./modules/worker/views/WorkerFeaturePlaceholder.jsx'),
);

/**
 * Detect a real browser reload using the Navigation Timing API. Client-side
 * React Router navigation never creates a new navigation entry, so it cannot
 * trigger this. Falls back to the legacy API on older browsers.
 */
function detectBrowserReload() {
  if (typeof window === 'undefined' || typeof performance === 'undefined') return false;

  const [entry] = performance.getEntriesByType?.('navigation') ?? [];
  if (entry?.type) return entry.type === 'reload';

  const legacyType = performance.navigation?.type;
  return legacyType === 1 || legacyType === performance.navigation?.TYPE_RELOAD;
}

const pageReloaded = detectBrowserReload();

// On a browser refresh, replace the current history entry with Home before
// BrowserRouter mounts, so the router initialises at "/" directly (no extra
// render, no reload, no redirect loop). Refreshing from Sign In, Services,
// About, Contact, FAQ, etc. therefore always lands on Home.
if (
  pageReloaded &&
  typeof window !== 'undefined' &&
  !window.location.pathname.startsWith('/worker') &&
  (window.location.pathname !== '/' || window.location.search || window.location.hash)
) {
  window.history.replaceState(null, '', '/');
}

function AppShell({ reloaded }) {
  // The intro plays once per browsing session on a normal first visit. A
  // browser refresh is a returning visit and renders Home immediately without
  // the intro, even if the intro flag was never persisted.
  const [introDue] = useState(() => !reloaded && !hasSeenIntro());
  const [phase, setPhase] = useState(() => (introDue ? 'loading' : 'ready'));
  const revealed = phase !== 'loading';

  const handleRevealStart = useCallback(() => setPhase('revealing'), []);
  const handlePreloaderFinish = useCallback(() => {
    markIntroSeen();
    setPhase('ready');
  }, []);

  // Record the intro as seen as soon as it starts, so refreshing midway
  // through it cannot replay the animation in the same session. A reload also
  // keeps the flag persisted (it skips the intro regardless).
  useEffect(() => {
    if (reloaded || introDue) markIntroSeen();
  }, [introDue, reloaded]);

  return (
    <ReadinessContext.Provider value={revealed}>
      <div
        className={`site${revealed ? ' site--revealed' : ''}`}
        aria-hidden={revealed ? undefined : 'true'}
        inert={revealed ? undefined : ''}
      >
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetails />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          {/* Full-page account view: rendered without the public header/footer. */}
          <Route element={<StandaloneLayout />}>
            <Route path="/signin" element={<SignIn />} />
          </Route>

          {/* Worker Portal Layout with nested Attendance & Working Hours routes */}
          <Route
            path="/worker/attendance"
            element={
              <Suspense fallback={<div className="container section">Loading worker portal...</div>}>
                <WorkerLayout />
              </Suspense>
            }
          >
            <Route
              index
              element={
                <Suspense fallback={<div className="container section">Loading dashboard...</div>}>
                  <WorkerAttendanceDashboard />
                </Suspense>
              }
            />
            <Route
              path="records"
              element={
                <Suspense fallback={<div className="container section">Loading records...</div>}>
                  <WorkerFeaturePlaceholder
                    title="Daily Records & Working Hours"
                    description="Points 2–4: Daily attendance logs, completed vs. planned hours, late arrival and missing check-out indicators."
                    points={[
                      'Daily attendance records and working-hours summaries',
                      'Completed hours and planned-versus-actual hours comparison',
                      'Late arrival and missing check-out indicators',
                    ]}
                  />
                </Suspense>
              }
            />
            <Route
              path="timesheet"
              element={
                <Suspense fallback={<div className="container section">Loading timesheet...</div>}>
                  <WorkerFeaturePlaceholder
                    title="Timesheet & Correction Requests"
                    description="Point 5: Weekly timesheet view and attendance correction request submission."
                    points={[
                      'Weekly timesheet breakdown by shift and employer',
                      'Submit attendance correction requests with reason and revised time',
                    ]}
                  />
                </Suspense>
              }
            />
            <Route
              path="history"
              element={
                <Suspense fallback={<div className="container section">Loading history...</div>}>
                  <WorkerFeaturePlaceholder
                    title="Attendance History & Approvals"
                    description="Points 5–6: Historical attendance records and employer approval statuses."
                    points={[
                      'Filterable attendance history across past bookings',
                      'Employer attendance approval status (Pending, Approved, Needs Review)',
                    ]}
                  />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </div>

      {phase !== 'ready' && (
        <Preloader onRevealStart={handleRevealStart} onFinish={handlePreloaderFinish} />
      )}
    </ReadinessContext.Provider>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppShell reloaded={pageReloaded} />
    </BrowserRouter>
  );
}
