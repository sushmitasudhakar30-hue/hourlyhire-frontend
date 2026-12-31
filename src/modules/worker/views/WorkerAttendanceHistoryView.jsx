import { CalendarCheck2, Clock3, IndianRupee, Search, ShieldCheck } from 'lucide-react';
import {
  SHIFT_APPROVAL_STATUS,
  formatScheduledTime,
  getApprovalStatusMeta,
  getRecordStatusMeta,
} from '../models/attendanceModel.js';
import { useAttendanceHistoryController } from '../controllers/useAttendanceHistoryController.js';
import AttendanceStatCard from '../components/AttendanceStatCard.jsx';
import '../styles/worker-attendance.css';

const APPROVAL_FILTERS = [
  { value: 'all', label: 'All Shifts' },
  { value: SHIFT_APPROVAL_STATUS.APPROVED, label: 'Approved' },
  { value: SHIFT_APPROVAL_STATUS.PENDING, label: 'Pending' },
  { value: SHIFT_APPROVAL_STATUS.NEEDS_REVIEW, label: 'Needs Review' },
];

/**
 * Attendance History & Employer Approval Status View (Point 5 & 6)
 */
export default function WorkerAttendanceHistoryView() {
  const {
    history,
    totalCount,
    historySummary,
    isLoading,
    loadError,
    retryLoad,
    searchQuery,
    setSearchQuery,
    approvalFilter,
    setApprovalFilter,
    resetFilters,
  } = useAttendanceHistoryController();

  return (
    <section className="wa-dashboard" aria-labelledby="wa-history-title">
      <div className="container wa-dashboard__container">
        <header className="wa-header">
          <div className="wa-header__intro">
            <span className="eyebrow">Past Bookings &amp; Sign-Off</span>
            <h1 id="wa-history-title" className="wa-header__title">
              Attendance <em>History.</em>
            </h1>
            <p className="wa-header__subtitle">
              Browse past shift attendance records, logged hours, and employer approval status.
            </p>
          </div>
        </header>

        {isLoading ? (
          <div className="empty-state empty-state--compact" role="status">
            <p>Loading attendance history...</p>
          </div>
        ) : loadError ? (
          <div className="empty-state empty-state--compact" role="alert">
            <h3>Could not load attendance history</h3>
            <p className="wa-placeholder__desc">{loadError}</p>
            <button type="button" className="btn btn--primary btn--sm" onClick={retryLoad}>
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="wa-kpi-grid" aria-label="History summary">
              <AttendanceStatCard
                label="Total Hours Logged"
                value={`${historySummary.totalHours} hrs`}
                subtext={`Across ${historySummary.totalShifts} shifts shown`}
                icon={Clock3}
                accent="brand"
              />
              <AttendanceStatCard
                label="Approved Shifts"
                value={`${historySummary.approvedCount} / ${historySummary.totalShifts}`}
                subtext="Signed off by employers"
                icon={ShieldCheck}
              />
              <AttendanceStatCard
                label="Total Earnings"
                value={`₹${historySummary.totalEarningsINR.toLocaleString('en-IN')}`}
                subtext="Based on logged worked hours"
                icon={IndianRupee}
              />
              <AttendanceStatCard
                label="Records Available"
                value={`${totalCount}`}
                subtext="Current & previous weeks"
                icon={CalendarCheck2}
              />
            </div>

            <section className="wa-card" aria-labelledby="history-table-heading">
              <div className="wa-records-toolbar">
                <div>
                  <span className="eyebrow">All Recorded Shifts</span>
                  <h2 id="history-table-heading" className="wa-card__title">
                    Shift History &amp; Approval Log
                  </h2>
                </div>

                <div className="wa-records-controls">
                  <div className="wa-search-box">
                    <Search size={16} className="wa-search-box__icon" aria-hidden="true" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search employer, job, or week..."
                      aria-label="Search attendance history"
                    />
                  </div>

                  <div className="wa-filter-chips" role="group" aria-label="Filter by approval status">
                    {APPROVAL_FILTERS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={`chip${approvalFilter === opt.value ? ' is-active' : ''}`}
                        aria-pressed={approvalFilter === opt.value}
                        onClick={() => setApprovalFilter(opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {history.length === 0 ? (
                <div className="empty-state empty-state--compact">
                  <h3>No matching history records</h3>
                  <p className="wa-placeholder__desc">
                    Try clearing your search or approval filter ({totalCount} total records).
                  </p>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={resetFilters}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="wa-table-wrap">
                  <table className="wa-table">
                    <thead>
                      <tr>
                        <th>Date &amp; Period</th>
                        <th>Employer &amp; Shift</th>
                        <th>Check-In / Out</th>
                        <th>Worked</th>
                        <th>Attendance</th>
                        <th>Employer Approval</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.map((item) => {
                        const attMeta = getRecordStatusMeta(item.status);
                        const appMeta = getApprovalStatusMeta(item.approvalStatus);

                        return (
                          <tr key={item.id} className="wa-table__row">
                            <td data-label="Date & Period">
                              <div className="wa-cell-stack">
                                <strong>{item.dayLabel}</strong>
                                <span>{item.weekLabel}</span>
                              </div>
                            </td>
                            <td data-label="Employer & Shift">
                              <div className="wa-cell-stack">
                                <strong>{item.employerName}</strong>
                                <span>{item.jobTitle}</span>
                              </div>
                            </td>
                            <td data-label="Check-In / Out" className="wa-tabular">
                              {item.actualCheckIn
                                ? formatScheduledTime(item.actualCheckIn)
                                : '--:--'}{' '}
                              –{' '}
                              {item.actualCheckOut
                                ? formatScheduledTime(item.actualCheckOut)
                                : 'Missing'}
                            </td>
                            <td data-label="Worked" className="wa-tabular">
                              <strong>{item.actualHours > 0 ? `${item.actualHours} hrs` : '—'}</strong>
                            </td>
                            <td data-label="Attendance">
                              <span className={`wa-status-pill wa-status-pill--${attMeta.tone}`}>
                                {attMeta.label}
                              </span>
                            </td>
                            <td data-label="Employer Approval">
                              <span className={`wa-status-pill wa-status-pill--${appMeta.tone}`}>
                                {appMeta.label}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </section>
  );
}
