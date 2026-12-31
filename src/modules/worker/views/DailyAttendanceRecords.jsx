import { useDailyRecordsController } from '../controllers/useDailyRecordsController.js';
import WorkingHoursSummaryBar from '../components/WorkingHoursSummaryBar.jsx';
import AttendanceExceptionIndicators from '../components/AttendanceExceptionIndicators.jsx';
import PlannedVsActualComparison from '../components/PlannedVsActualComparison.jsx';
import DailyRecordsTable from '../components/DailyRecordsTable.jsx';
import '../styles/worker-attendance.css';

/**
 * Daily Attendance Records & Working-Hours Summaries View (Point 2)
 */
export default function DailyAttendanceRecords() {
  const {
    records,
    totalRecordCount,
    isLoading,
    loadError,
    retryLoad,
    summary,
    plannedVsActual,
    anomalies,
    focusExceptionFilter,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    expandedRecordId,
    toggleExpandRecord,
    resetFilters,
  } = useDailyRecordsController();

  return (
    <section className="wa-dashboard" aria-labelledby="wa-records-page-title">
      <div className="container wa-dashboard__container">
        <header className="wa-header">
          <div className="wa-header__intro">
            <span className="eyebrow">Working Hours &amp; Logs</span>
            <h1 id="wa-records-page-title" className="wa-header__title">
              Daily Attendance <em>Records.</em>
            </h1>
            <p className="wa-header__subtitle">
              Review your daily check-in/check-out logs, break deductions, and working-hours
              summaries.
            </p>
          </div>
        </header>

        {isLoading ? (
          <div className="empty-state empty-state--compact" role="status">
            <p>Loading daily attendance records...</p>
          </div>
        ) : loadError ? (
          <div className="empty-state empty-state--compact" role="alert">
            <h3>Could not load records</h3>
            <p className="wa-placeholder__desc">{loadError}</p>
            <button type="button" className="btn btn--primary btn--sm" onClick={retryLoad}>
              Retry
            </button>
          </div>
        ) : (
          <>
            <WorkingHoursSummaryBar summary={summary} />

            <AttendanceExceptionIndicators
              anomalies={anomalies}
              activeStatusFilter={statusFilter}
              onFilterByStatus={focusExceptionFilter}
            />

            <PlannedVsActualComparison comparison={plannedVsActual} />

            <DailyRecordsTable
              records={records}
              totalRecordCount={totalRecordCount}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              expandedRecordId={expandedRecordId}
              onToggleExpand={toggleExpandRecord}
              onResetFilters={resetFilters}
            />
          </>
        )}
      </div>
    </section>
  );
}
