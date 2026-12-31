import { Fragment, memo } from 'react';
import { AlertTriangle, ChevronDown, ChevronUp, ClockAlert, MapPin, Search } from 'lucide-react';
import {
  RECORD_STATUS,
  formatScheduledTime,
  getRecordStatusMeta,
  getShiftLateMinutes,
} from '../models/attendanceModel.js';

const FILTER_OPTIONS = [
  { value: 'all', label: 'All Records' },
  { value: RECORD_STATUS.ON_TIME, label: 'On Time' },
  { value: RECORD_STATUS.LATE, label: 'Late Arrival' },
  { value: RECORD_STATUS.MISSING_CHECKOUT, label: 'Missing Check-Out' },
];

/**
 * Responsive Daily Attendance Records list/table with filter chips, search,
 * and expandable shift details.
 */
const DailyRecordsTable = memo(function DailyRecordsTable({
  records,
  totalRecordCount,
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchChange,
  expandedRecordId,
  onToggleExpand,
  onResetFilters,
}) {
  return (
    <section className="wa-card" aria-labelledby="daily-records-heading">
      <div className="wa-records-toolbar">
        <div>
          <span className="eyebrow">Attendance Log</span>
          <h2 id="daily-records-heading" className="wa-card__title">
            Daily Attendance Records
          </h2>
        </div>

        <div className="wa-records-controls">
          <div className="wa-search-box">
            <Search size={16} className="wa-search-box__icon" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search employer, job, or date..."
              aria-label="Search daily attendance records"
            />
          </div>

          <div className="wa-filter-chips" role="group" aria-label="Filter by attendance status">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`chip${statusFilter === opt.value ? ' is-active' : ''}`}
                aria-pressed={statusFilter === opt.value}
                onClick={() => onStatusFilterChange(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {records.length === 0 ? (
        <div className="empty-state empty-state--compact">
          <h3>No matching attendance records</h3>
          <p className="wa-placeholder__desc">
            Try clearing your search or status filter ({totalRecordCount} total records available).
          </p>
          <button type="button" className="btn btn--outline btn--sm" onClick={onResetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="wa-table-wrap">
          <table className="wa-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Shift &amp; Employer</th>
                <th>Planned</th>
                <th>Check-In / Out</th>
                <th>Worked</th>
                <th>Status</th>
                <th aria-label="Details" />
              </tr>
            </thead>
            <tbody>
              {records.map((rec) => {
                const statusMeta = getRecordStatusMeta(rec.status);
                const isExpanded = expandedRecordId === rec.id;
                const lateMinutes = getShiftLateMinutes(rec.plannedStart, rec.actualCheckIn);
                const isMissingOut =
                  rec.status === RECORD_STATUS.MISSING_CHECKOUT ||
                  (Boolean(rec.actualCheckIn) && !rec.actualCheckOut);

                return (
                  <Fragment key={rec.id}>
                    <tr className={`wa-table__row${isExpanded ? ' is-expanded' : ''}`}>
                      <td data-label="Date">
                        <strong className="wa-cell-strong">{rec.dayLabel}</strong>
                      </td>
                      <td data-label="Shift & Employer">
                        <div className="wa-cell-stack">
                          <strong>{rec.jobTitle}</strong>
                          <span>{rec.employerName}</span>
                        </div>
                      </td>
                      <td data-label="Planned" className="wa-tabular">
                        {formatScheduledTime(rec.plannedStart)} –{' '}
                        {formatScheduledTime(rec.plannedEnd)}
                        <span className="wa-cell-sub"> ({rec.plannedHours}h)</span>
                      </td>
                      <td data-label="Check-In / Out" className="wa-tabular">
                        <div className="wa-checkin-cell">
                          <span>
                            {rec.actualCheckIn ? formatScheduledTime(rec.actualCheckIn) : '--:--'} –{' '}
                            {rec.actualCheckOut ? formatScheduledTime(rec.actualCheckOut) : 'Missing'}
                          </span>
                          {lateMinutes > 0 && (
                            <span className="wa-inline-badge wa-inline-badge--warning">
                              <ClockAlert size={12} aria-hidden="true" />+{lateMinutes}m late
                            </span>
                          )}
                          {isMissingOut && (
                            <span className="wa-inline-badge wa-inline-badge--danger">
                              <AlertTriangle size={12} aria-hidden="true" />
                              No check-out
                            </span>
                          )}
                        </div>
                      </td>
                      <td data-label="Worked" className="wa-tabular">
                        <strong>{rec.actualHours > 0 ? `${rec.actualHours} hrs` : '—'}</strong>
                      </td>
                      <td data-label="Status">
                        <span className={`wa-status-pill wa-status-pill--${statusMeta.tone}`}>
                          {statusMeta.label}
                        </span>
                      </td>
                      <td className="wa-table__action-cell">
                        <button
                          type="button"
                          className="wa-expand-btn"
                          aria-expanded={isExpanded}
                          aria-label={isExpanded ? 'Hide shift details' : 'Show shift details'}
                          onClick={() => onToggleExpand(rec.id)}
                        >
                          {isExpanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                        </button>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr className="wa-table__detail-row">
                        <td colSpan={7}>
                          <div className="wa-record-detail">
                            <span>
                              <MapPin size={14} aria-hidden="true" />
                              <strong>Location:</strong> {rec.location}
                            </span>
                            <span>
                              <strong>Break Logged:</strong> {rec.breakMinutes} min
                            </span>
                            <span>
                              <strong>Record ID:</strong> {rec.id}
                            </span>
                            {rec.note && (
                              <p className="wa-record-detail__note">
                                <strong>Note:</strong> {rec.note}
                              </p>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
});

export default DailyRecordsTable;
