import { NavLink, Outlet, Link } from 'react-router-dom';
import { routeGroups } from '../routes';
import './PublicLayout.css';

export default function PublicLayout() {
  const navItems = routeGroups.public.filter((r) => r.nav);
  return (
    <div className="pub">
      <header className="pub__header">
        <Link to="/" className="pub__brand">HourlyHire</Link>
        <nav aria-label="Main navigation" className="pub__nav">
          {navItems.map((r) => (
            <NavLink key={r.path} to={r.path === '' ? '/' : `/${r.path}`} end className="pub__link">
              {r.label}
            </NavLink>
          ))}
          <Link to="/login" className="pub__link">Log in</Link>
        </nav>
      </header>
      <main className="pub__content"><Outlet /></main>
      <footer className="pub__footer">HourlyHire. Hire skilled workers by the hour.</footer>
    </div>
  );
}
