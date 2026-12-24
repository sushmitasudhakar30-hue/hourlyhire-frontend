import { memo } from 'react';
import {
  CheckCircle2,
  Coffee,
  LogIn,
  LogOut,
  MapPin,
  Play,
  ShieldCheck,
  Clock3,
  AlertCircle,
} from 'lucide-react';
import {
  ATTENDANCE_STATUS,
  formatClockTime,
  formatScheduledTime,
  getAttendanceStatusMeta,
} from '../models/attendanceModel.js';
import LiveShiftTimer from './LiveShiftTimer.jsx';

/**
 * Primary Check-In / Check-Out & Break interface for the selected shift.
 */
const CheckInOutPanel = memo(function CheckInOutPanel({
  shift,
  isSubmitting = false,
  siteConfirmed,
  onToggleSiteConfirmed,
  shiftNote,
  onChangeShiftNote,
  feedback,
  timeline,
  onCheckIn,
  onToggleBreak,
  onCheckOut,
}) {
  if (!shift) return null;

  const statusMeta = getAttendanceStatusMeta(shift.status);
  const isIdle = shift.status === ATTENDANCE_STATUS.IDLE;
  const isCheckedIn = shift.status === ATTENDANCE_STATUS.CHECKED_IN;
  const isOnBreak = shift.status === ATTENDANCE_STATUS.ON_BREAK;
  const isCompleted = shift.status === ATTENDANCE_STATUS.CHECKED_OUT;

  return (
    <section className="wa-checkin-card" aria-labelledby="checkin-panel-title">
      <div className="wa-checkin-card__hero">
        <div className="wa-checkin-card__head">
          <div>
            <span className="eyebrow eyebrow--light">Active Shift Console</span>
            <h2 id="checkin-panel-title" className="wa-checkin-card__title">
              {shift.jobTitle}
            </h2>
            <p className="wa-checkin-card__subtitle">
              {shift.employerName} •{' '}
              <span className="wa-inline-icon">
                <MapPin size={14} aria-hidden="true" />
                {shift.location}
              </span>
            </p>
          </div>

          <span className={`wa-status-pill wa-status-pill--${statusMeta.tone}`}>
            {(isCheckedIn || isOnBreak) && <span className="pulse-dot" aria-hidden="true" />}
            {statusMeta.label}
          </span>
        </div>

        <div className="wa-checkin-card__metrics">
          <LiveShiftTimer shift={shift} />

          <div className="wa-shift-window">
            <div>
              <span className="wa-shift-window__label">Planned Window</span>
              <strong className="wa-shift-window__val">
                {formatScheduledTime(shift.plannedStart)} – {formatScheduledTime(shift.plannedEnd)}
              </strong>
            </div>
            <div>
              <span className="wa-shift-window__label">Check-In</span>
              <strong className="wa-shift-window__val">
                {formatClockTime(shift.checkInTime)}
              </strong>
            </div>
            <div>
              <span className="wa-shift-window__label">Check-Out</span>
              <strong className="wa-shift-window__val">
                {formatClockTime(shift.checkOutTime)}
              </strong>
            </div>
            <div>
              <span className="wa-shift-window__label">Break Logged</span>
              <strong className="wa-shift-window__val">{shift.breakMinutes || 0} min</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="wa-checkin-card__body">
        {feedback && (
          <div
            className={`wa-alert wa-alert--${feedback.type}`}
            role={feedback.type === 'error' ? 'alert' : 'status'}
          >
            {feedback.type === 'error' ? (
              <AlertCircle size={18} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={18} aria-hidden="true" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        {isIdle && (
          <div className="field field--check">
            <label className="checkbox" htmlFor="wa-site-confirm">
              <input
                id="wa-site-confirm"
                type="checkbox"
                checked={siteConfirmed}
                onChange={(e) => onToggleSiteConfirmed(e.target.checked)}
              />
              <span>
                <ShieldCheck size={16} className="wa-inline-shield" aria-hidden="true" />
                I confirm I have arrived at <strong>{shift.location}</strong> and am ready to start
                this shift.
              </span>
            </label>
          </div>
        )}

        {!isCompleted && (
          <div className="field">
            <label htmlFor="wa-shift-note">
              Shift Note <span className="field__optional">(optional)</span>
            </label>
            <input
              id="wa-shift-note"
              type="text"
              maxLength={140}
              value={shiftNote}
              onChange={(e) => onChangeShiftNote(e.target.value)}
              placeholder="e.g., Met site supervisor at gate, tools ready..."
            />
          </div>
        )}

        <div className="wa-checkin-actions">
          {isIdle && (
            <button
              type="button"
              className="btn btn--primary btn--lg"
              disabled={isSubmitting}
              onClick={onCheckIn}
            >
              <LogIn size={18} aria-hidden="true" />
              <span>{isSubmitting ? 'Checking In...' : 'Check In Now'}</span>
            </button>
          )}

          {(isCheckedIn || isOnBreak) && (
            <>
              <button
                type="button"
                className="btn btn--outline"
                disabled={isSubmitting}
                onClick={onToggleBreak}
              >
                {isOnBreak ? (
                  <>
                    <Play size={17} aria-hidden="true" />
                    <span>Resume Work</span>
                  </>
                ) : (
                  <>
                    <Coffee size={17} aria-hidden="true" />
                    <span>Take Break</span>
                  </>
                )}
              </button>

              <button
                type="button"
                className="btn btn--dark btn--lg"
                disabled={isSubmitting}
                onClick={onCheckOut}
              >
                <LogOut size={18} aria-hidden="true" />
                <span>{isSubmitting ? 'Saving...' : 'Check Out'}</span>
              </button>
            </>
          )}

          {isCompleted && (
            <div className="wa-completed-banner">
              <CheckCircle2 size={20} aria-hidden="true" />
              <div>
                <strong>Shift Completed</strong>
                <p>
                  Attendance logged from {formatClockTime(shift.checkInTime)} to{' '}
                  {formatClockTime(shift.checkOutTime)} • Pending employer approval
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="wa-timeline">
          <div className="wa-timeline__header">
            <Clock3 size={15} aria-hidden="true" />
            <span>Today&apos;s Activity Log</span>
          </div>

          {timeline.length === 0 ? (
            <p className="wa-timeline__empty">
              No check-in events recorded yet for this shift.
            </p>
          ) : (
            <ul className="wa-timeline__list">
              {timeline.map((event) => (
                <li key={event.id} className="wa-timeline__item">
                  <span className="wa-timeline__dot" aria-hidden="true" />
                  <div className="wa-timeline__content">
                    <strong>{event.title}</strong>
                    <span>{event.detail}</span>
                  </div>
                  <time className="wa-timeline__time">{event.time}</time>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
});

export default CheckInOutPanel;
