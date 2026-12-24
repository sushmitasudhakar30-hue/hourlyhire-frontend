import { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarClock,
  CheckSquare,
  Clock4,
  FileSpreadsheet,
  History,
  Menu,
  X,
} from 'lucide-react';
import { INITIAL_WORKER_PROFILE } from '../models/attendanceModel.js';
import '../styles/worker-attendance.css';

const WORKER_NAV_ITEMS = [
  {
    to: '/worker/attendance',
    end: true,
    label: 'Check-In & Dashboard',
    icon: Clock4,
    badge: 'Live',
  },
  {
    to: '/worker/attendance/records',
    label: 'Daily Records & Hours',
    icon: CalendarClock,
  },
  {
    to: '/worker/attendance/timesheet',
    label: 'Timesheet & Corrections',
    icon: FileSpreadsheet,
  },
  {
    to: '/worker/attendance/history',
    label: 'History & Approvals',
    icon: History,
  },
];

/**
 * Worker Portal Layout
 * Provides persistent sidebar navigation (desktop) and slide-over drawer (mobile)
 * for all Worker Attendance & Working Hours features.
 */
export default function WorkerLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="wa-shell">
      {/* Mobile / Tablet Topbar */}
      <header className="wa-topbar">
        <div className="wa-topbar__brand">
          <span className="wa-topbar__logo" aria-hidden="true">
            <CheckSquare size={18} />
          </span>
          <div>
            <strong>HourlyHire</strong>
            <span>Worker Portal</span>
          </div>
        </div>

        <button
          type="button"
          className="wa-topbar__toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Backdrop for mobile drawer */}
      {menuOpen && (
        <div
          className="wa-backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`wa-sidebar${menuOpen ? ' is-open' : ''}`} aria-label="Worker navigation">
        <div className="wa-sidebar__head">
          <div className="wa-sidebar__brand">
            <span className="wa-sidebar__mark" aria-hidden="true">
              <CheckSquare size={20} />
            </span>
            <div>
              <strong className="wa-sidebar__title">HourlyHire</strong>
              <span className="wa-sidebar__role">Worker Module</span>
            </div>
          </div>
        </div>

        <div className="wa-sidebar__profile">
          <div className="wa-sidebar__avatar" aria-hidden="true">
            {INITIAL_WORKER_PROFILE.name
              .split(' ')
              .map((part) => part[0])
              .join('')}
          </div>
          <div className="wa-sidebar__profile-info">
            <strong>{INITIAL_WORKER_PROFILE.name}</strong>
            <span>{INITIAL_WORKER_PROFILE.id} • Attendance</span>
          </div>
        </div>

        <nav className="wa-sidebar__nav">
          <span className="wa-sidebar__section-label">Attendance &amp; Hours</span>
          <ul className="wa-sidebar__list">
            {WORKER_NAV_ITEMS.map(({ to, end, label, icon: Icon, badge }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) => `wa-nav-link${isActive ? ' is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="wa-nav-link__text">{label}</span>
                  {badge && <span className="wa-nav-link__badge">{badge}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="wa-sidebar__footer">
          <Link to="/" className="wa-nav-link wa-nav-link--muted">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Back to Public Site</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="wa-shell__main">
        <Outlet />
      </div>
    </div>
  );
}
