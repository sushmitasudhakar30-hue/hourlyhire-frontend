import { memo } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, ClockAlert, ArrowRight } from 'lucide-react';
import { RECORD_STATUS, formatScheduledTime } from '../models/attendanceModel.js';

/**
 * Displays late arrival and missing check-out indicators with quick-filter
 * actions and correction links.
 */
const AttendanceExceptionIndicators = memo(function AttendanceExceptionIndicators({
  anomalies,
  activeStatusFilter,
  onFilterByStatus,
}) {
  if (!anomalies) return null;

  const {
    lateArrivalCount,
    totalLateMinutes,
    missingCheckOutCount,
    punctualityRatePercent,
    lateArrivals,
    missingCheckOuts,
  } = anomalies;

  const isLateActive = activeStatusFilter === RECORD_STATUS.LATE;
  const isMissingActive = activeStatusFilter === RECORD_STATUS.MISSING_CHECKOUT;

  return (
    <section className="wa-indicators-grid" aria-label="Attendance exception indicators">
      {/* Late Arrival Indicator */}
      <article
        className={`wa-indicator-card${
          lateArrivalCount > 0 ? ' wa-indicator-card--warning' : ' wa-indicator-card--ok'
        }`}
      >
        <div className="wa-indicator-card__head">
          <div className="wa-indicator-card__title-group">
            <span className="wa-indicator-card__icon wa-indicator-card__icon--warning" aria-hidden="true">
              {lateArrivalCount > 0 ? <ClockAlert size={19} /> : <CheckCircle2 size={19} />}
            </span>
            <div>
              <h3>Late Arrival Indicator</h3>
              <p>
                {lateArrivalCount > 0
                  ? `${lateArrivalCount} late check-ins (${totalLateMinutes} min total) • ${punctualityRatePercent}% on-time`
                  : `No late arrivals • ${punctualityRatePercent}% on-time`}
              </p>
            </div>
          </div>

          {lateArrivalCount > 0 && (
            <button
              type="button"
              className={`chip${isLateActive ? ' is-active' : ''}`}
              aria-pressed={isLateActive}
              onClick={() => onFilterByStatus(RECORD_STATUS.LATE)}
            >
              {isLateActive ? 'Showing Late' : 'Filter Late'}
            </button>
          )}
        </div>

        {lateArrivals.length > 0 && (
          <ul className="wa-indicator-list">
            {lateArrivals.map((item) => (
              <li key={item.id} className="wa-indicator-list__item">
                <div>
                  <strong>{item.dayLabel}</strong>
                  <span>
                    {item.employerName} • Planned {formatScheduledTime(item.plannedStart)}, In{' '}
                    {formatScheduledTime(item.actualCheckIn)}
                  </span>
                </div>
                <span className="wa-inline-badge wa-inline-badge--warning">
                  +{item.lateByMinutes}m late
                </span>
              </li>
            ))}
          </ul>
        )}
      </article>

      {/* Missing Check-Out Indicator */}
      <article
        className={`wa-indicator-card${
          missingCheckOutCount > 0 ? ' wa-indicator-card--danger' : ' wa-indicator-card--ok'
        }`}
      >
        <div className="wa-indicator-card__head">
          <div className="wa-indicator-card__title-group">
            <span className="wa-indicator-card__icon wa-indicator-card__icon--danger" aria-hidden="true">
              {missingCheckOutCount > 0 ? <AlertTriangle size={19} /> : <CheckCircle2 size={19} />}
            </span>
            <div>
              <h3>Missing Check-Out Indicator</h3>
              <p>
                {missingCheckOutCount > 0
                  ? `${missingCheckOutCount} shift missing check-out timestamp — action needed`
                  : 'All completed shifts have valid check-out records'}
              </p>
            </div>
          </div>

          {missingCheckOutCount > 0 && (
            <button
              type="button"
              className={`chip${isMissingActive ? ' is-active' : ''}`}
              aria-pressed={isMissingActive}
              onClick={() => onFilterByStatus(RECORD_STATUS.MISSING_CHECKOUT)}
            >
              {isMissingActive ? 'Showing Missing' : 'Filter Missing'}
            </button>
          )}
        </div>

        {missingCheckOuts.length > 0 && (
          <ul className="wa-indicator-list">
            {missingCheckOuts.map((item) => (
              <li key={item.id} className="wa-indicator-list__item">
                <div>
                  <strong>{item.dayLabel}</strong>
                  <span>
                    {item.employerName} • Checked in {formatScheduledTime(item.actualCheckIn)},
                    Expected out {formatScheduledTime(item.plannedEnd)}
                  </span>
                </div>
                <Link to="/worker/attendance/timesheet" className="wa-correction-link">
                  <span>Fix</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </article>
    </section>
  );
});

export default AttendanceExceptionIndicators;
