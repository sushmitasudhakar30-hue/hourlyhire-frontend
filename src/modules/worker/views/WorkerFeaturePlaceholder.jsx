import { Link } from 'react-router-dom';
import { ArrowLeft, Layers } from 'lucide-react';

/**
 * Clean placeholder screen for upcoming Worker Attendance & Hours sub-views
 * (Points 2–6) so navigation in WorkerLayout works end-to-end.
 */
export default function WorkerFeaturePlaceholder({ title, description, points = [] }) {
  return (
    <section className="wa-dashboard" aria-labelledby="wa-placeholder-title">
      <div className="container wa-dashboard__container">
        <div className="empty-state">
          <div className="empty-state__icon" aria-hidden="true">
            <Layers size={26} />
          </div>
          <span className="eyebrow">Upcoming Feature</span>
          <h1 id="wa-placeholder-title">{title}</h1>
          <p className="wa-placeholder__desc">{description}</p>

          {points.length > 0 && (
            <ul className="wa-placeholder__list">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}

          <Link to="/worker/attendance" className="btn btn--primary">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Return to Check-In &amp; Dashboard</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
