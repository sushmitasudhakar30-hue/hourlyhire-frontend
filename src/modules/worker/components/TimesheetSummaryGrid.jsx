import { memo } from 'react';
import { Edit3 } from 'lucide-react';
import {
  formatScheduledTime,
  getApprovalStatusMeta,
} from '../models/attendanceModel.js';

/**
 * Weekly Timesheet table/cards with per-shift worked hours, breaks,
 * approval status, and quick prefill action for correction requests.
 */
const TimesheetSummaryGrid = memo(function TimesheetSummaryGrid({
  records,
  summary,
  hourlyRateINR,
  onPrefillCorrection,
}) {
  return (
    <section className="wa-card" aria-labelledby="timesheet-grid-heading">
      <div className="wa-card__header">
        <div>
          <span className="eyebrow">Current Pay Period</span>
          <h2 id="timesheet-grid-heading" className="wa-card__title">
            Weekly Timesheet
          </h2>
        </div>
        <span className="tag tag--mint">
          {summary.totalWorkedHours} hrs • ₹{summary.estimatedEarningsINR.toLocaleString('en-IN')}
        </span>
      </div>

      <div className="wa-table-wrap">
        <table className="wa-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Employer &amp; Shift</th>
              <th>Logged Time</th>
              <th>Worked</th>
              <th>Est. Pay</th>
              <th>Approval</th>
              <th aria-label="Correction" />
            </tr>
          </thead>
          <tbody>
            {records.map((rec) => {
              const approvalMeta = getApprovalStatusMeta(rec.approvalStatus);
              const shiftPay = Math.round((rec.actualHours || 0) * hourlyRateINR);

              return (
                <tr key={rec.id} className="wa-table__row">
                  <td data-label="Date">
                    <strong className="wa-cell-strong">{rec.dayLabel}</strong>
                  </td>
                  <td data-label="Employer & Shift">
                    <div className="wa-cell-stack">
                      <strong>{rec.employerName}</strong>
                      <span>{rec.jobTitle}</span>
                    </div>
                  </td>
                  <td data-label="Logged Time" className="wa-tabular">
                    {rec.actualCheckIn ? formatScheduledTime(rec.actualCheckIn) : '--:--'} –{' '}
                    {rec.actualCheckOut ? formatScheduledTime(rec.actualCheckOut) : 'Missing'}
                  </td>
                  <td data-label="Worked" className="wa-tabular">
                    <strong>{rec.actualHours > 0 ? `${rec.actualHours} hrs` : '—'}</strong>
                    <span className="wa-cell-sub"> / {rec.plannedHours}h</span>
                  </td>
                  <td data-label="Est. Pay" className="wa-tabular">
                    <strong>₹{shiftPay.toLocaleString('en-IN')}</strong>
                  </td>
                  <td data-label="Approval">
                    <span className={`wa-status-pill wa-status-pill--${approvalMeta.tone}`}>
                      {approvalMeta.label}
                    </span>
                  </td>
                  <td className="wa-table__action-cell">
                    <button
                      type="button"
                      className="wa-link-btn"
                      onClick={() => onPrefillCorrection(rec.id)}
                    >
                      <Edit3 size={14} aria-hidden="true" />
                      <span>Fix</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
});

export default TimesheetSummaryGrid;
