import { memo } from 'react';

/**
 * Reusable KPI summary card for the Worker Attendance Dashboard.
 * Memoized to avoid unnecessary re-renders when live timers tick.
 */
const AttendanceStatCard = memo(function AttendanceStatCard({
  label,
  value,
  subtext,
  icon: Icon,
  accent = 'default',
}) {
  return (
    <article className={`wa-stat-card wa-stat-card--${accent}`}>
      <div className="wa-stat-card__top">
        <span className="wa-stat-card__label">{label}</span>
        {Icon && (
          <span className="wa-stat-card__icon" aria-hidden="true">
            <Icon size={18} strokeWidth={2.1} />
          </span>
        )}
      </div>
      <div className="wa-stat-card__value">{value}</div>
      {subtext && <p className="wa-stat-card__subtext">{subtext}</p>}
    </article>
  );
});

export default AttendanceStatCard;
