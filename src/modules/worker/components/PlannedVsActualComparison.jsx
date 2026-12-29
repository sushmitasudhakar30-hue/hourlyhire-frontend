import { memo } from 'react';
import { BarChart3 } from 'lucide-react';

/**
 * Displays completed hours and a day-by-day planned-versus-actual hours comparison
 * using lightweight CSS bars (zero third-party chart bundle overhead).
 */
const PlannedVsActualComparison = memo(function PlannedVsActualComparison({ comparison }) {
  if (!comparison || comparison.items.length === 0) {
    return null;
  }

  const variancePrefix = comparison.netVarianceHours > 0 ? '+' : '';

  return (
    <section className="wa-card" aria-labelledby="pva-heading">
      <div className="wa-pva-header">
        <div>
          <span className="eyebrow">Hours Breakdown</span>
          <h2 id="pva-heading" className="wa-card__title">
            Completed vs. Planned Hours
          </h2>
        </div>

        <div className="wa-pva-totals">
          <div className="wa-pva-metric">
            <span>Completed</span>
            <strong>{comparison.totalCompletedHours} hrs</strong>
          </div>
          <div className="wa-pva-metric">
            <span>Planned</span>
            <strong>{comparison.totalPlannedHours} hrs</strong>
          </div>
          <div className="wa-pva-metric">
            <span>Net Variance</span>
            <strong>
              {variancePrefix}
              {comparison.netVarianceHours} hrs
            </strong>
          </div>
          <span className="tag tag--mint">
            <BarChart3 size={14} aria-hidden="true" />
            {comparison.adherencePercent}% Adherence
          </span>
        </div>
      </div>

      <div className="wa-pva-legend" aria-hidden="true">
        <span className="wa-pva-legend__item">
          <span className="wa-pva-swatch wa-pva-swatch--planned" />
          Planned Hours
        </span>
        <span className="wa-pva-legend__item">
          <span className="wa-pva-swatch wa-pva-swatch--actual" />
          Actual Completed Hours
        </span>
      </div>

      <div className="wa-pva-list">
        {comparison.items.map((item) => (
          <div key={item.id} className="wa-pva-row">
            <div className="wa-pva-row__info">
              <strong>{item.dayLabel}</strong>
              <span>{item.employerName}</span>
            </div>

            <div
              className="wa-pva-bars"
              aria-label={`${item.dayLabel}: ${item.actualHours} actual hours versus ${item.plannedHours} planned hours`}
            >
              <div className="wa-pva-bar-track">
                <div
                  className="wa-pva-bar wa-pva-bar--planned"
                  style={{ width: `${item.plannedWidthPercent}%` }}
                />
                <span className="wa-pva-bar-val">{item.plannedHours}h</span>
              </div>
              <div className="wa-pva-bar-track">
                <div
                  className="wa-pva-bar wa-pva-bar--actual"
                  style={{ width: `${item.actualWidthPercent}%` }}
                />
                <span className="wa-pva-bar-val">{item.actualHours}h</span>
              </div>
            </div>

            <div className="wa-pva-row__status">
              <span className={`wa-status-pill wa-status-pill--${item.varianceTone}`}>
                {item.varianceText}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

export default PlannedVsActualComparison;
