import { NavLink, Outlet, Link } from 'react-router-dom';
import './DashboardLayout.css';

/** Shared shell for Admin, Worker and Employer areas. */
export default function DashboardLayout({ title, base, routes }) {
  const navItems = routes.filter((r) => r.label);
  return (
    <div className="dash">
      <aside className="dash__sidebar">
        <div className="dash__brand">HourlyHire <span>{title}</span></div>
        <nav aria-label={`${title} navigation`}>
          {navItems.map((r) => (
            <NavLink key={r.path} to={`${base}/${r.path}`} className="dash__link">
              {r.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="dash__main">
        <header className="dash__topbar">
          <Link to="/">Back to website</Link>
        </header>
        <main className="dash__content"><Outlet /></main>
      </div>
    </div>
  );
}
