import { CalendarCheck2, Clock3, IndianRupee, AlertCircle } from 'lucide-react';
import { useTimesheetController } from '../controllers/useTimesheetController.js';
import AttendanceStatCard from '../components/AttendanceStatCard.jsx';
import TimesheetSummaryGrid from '../components/TimesheetSummaryGrid.jsx';
import CorrectionRequestForm from '../components/CorrectionRequestForm.jsx';
import '../styles/worker-attendance.css';

/**
 * Worker Timesheet & Attendance Correction Request View (Point 5)
 */
export default function WorkerTimesheetView() {
  const {
    worker,
    records,
    corrections,
    timesheetSummary,
    isLoading,
    loadError,
    isSubmitting,
    retryLoad,
    form,
    formErrors,
    submitFeedback,
    updateField,
    prefillFromShift,
    handleSubmitCorrection,
  } = useTimesheetController();

  return (
    <section className="wa-dashboard" aria-labelledby="wa-timesheet-title">
      <div className="container wa-dashboard__container">
        <header className="wa-header">
          <div className="wa-header__intro">
            <span className="eyebrow">Timesheet &amp; Adjustments</span>
            <h1 id="wa-timesheet-title" className="wa-header__title">
              Timesheet &amp; <em>Corrections.</em>
            </h1>
            <p className="wa-header__subtitle">
              Review your weekly logged hours, estimated earnings, and submit attendance
              correction requests.
            </p>
          </div>
        </header>

        {isLoading ? (
          <div className="empty-state empty-state--compact" role="status">
            <p>Loading weekly timesheet...</p>
          </div>
        ) : loadError ? (
          <div className="empty-state empty-state--compact" role="alert">
            <h3>Could not load timesheet</h3>
            <p className="wa-placeholder__desc">{loadError}</p>
            <button type="button" className="btn btn--primary btn--sm" onClick={retryLoad}>
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="wa-kpi-grid" aria-label="Timesheet summary">
              <AttendanceStatCard
                label="Total Worked"
                value={`${timesheetSummary.totalWorkedHours} hrs`}
                subtext={`of ${timesheetSummary.totalPlannedHours} hrs planned`}
                icon={Clock3}
                accent="brand"
              />
              <AttendanceStatCard
                label="Shifts Logged"
                value={`${timesheetSummary.shiftCount}`}
                subtext={`${timesheetSummary.totalBreakMinutes} min breaks deducted`}
                icon={CalendarCheck2}
              />
              <AttendanceStatCard
                label="Estimated Pay"
                value={`₹${timesheetSummary.estimatedEarningsINR.toLocaleString('en-IN')}`}
                subtext={`At ₹${worker.hourlyRateINR}/hr base rate`}
                icon={IndianRupee}
              />
              <AttendanceStatCard
                label="Pending Approvals"
                value={`${timesheetSummary.pendingApprovalCount}`}
                subtext="Shifts awaiting employer sign-off"
                icon={AlertCircle}
              />
            </div>

            <TimesheetSummaryGrid
              records={records}
              summary={timesheetSummary}
              hourlyRateINR={worker.hourlyRateINR}
              onPrefillCorrection={prefillFromShift}
            />

            <CorrectionRequestForm
              records={records}
              corrections={corrections}
              form={form}
              formErrors={formErrors}
              isSubmitting={isSubmitting}
              submitFeedback={submitFeedback}
              onChangeField={updateField}
              onSubmit={handleSubmitCorrection}
            />
          </>
        )}
      </div>
    </section>
  );
}
