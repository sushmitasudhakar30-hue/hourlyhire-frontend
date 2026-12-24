import { memo } from 'react';
import { CalendarClock, MapPin } from 'lucide-react';
import {
  formatScheduledTime,
  getAttendanceStatusMeta,
} from '../models/attendanceModel.js';

/**
 * Displays today's assigned shifts and lets the worker select a shift
 * to manage in the Check-In / Check-Out panel.
 */
const TodayShiftList = memo(function TodayShiftList({ shifts, selectedShiftId, onSelectShift }) {
  return (
    <section className="wa-card" aria-labelledby="today-shifts-heading">
      <div className="wa-card__header">
        <div>
          <span className="eyebrow">Today&apos;s Schedule</span>
          <h2 id="today-shifts-heading" className="wa-card__title">
            Assigned Shifts
          </h2>
        </div>
        <span className="tag tag--plain">{shifts.length} shifts</span>
      </div>

      <div className="wa-shift-list" role="listbox" aria-label="Assigned shifts for today">
        {shifts.map((shift) => {
          const isSelected = shift.id === selectedShiftId;
          const statusMeta = getAttendanceStatusMeta(shift.status);

          return (
            <button
              key={shift.id}
              type="button"
              role="option"
              aria-selected={isSelected}
              className={`wa-shift-item${isSelected ? ' is-selected' : ''}`}
              onClick={() => onSelectShift(shift.id)}
            >
              <div className="wa-shift-item__top">
                <span className="wa-shift-item__employer">{shift.employerName}</span>
                <span className={`wa-status-pill wa-status-pill--${statusMeta.tone}`}>
                  {statusMeta.label}
                </span>
              </div>

              <p className="wa-shift-item__job">{shift.jobTitle}</p>

              <div className="wa-shift-item__meta">
                <span>
                  <CalendarClock size={14} aria-hidden="true" />
                  {formatScheduledTime(shift.plannedStart)} – {formatScheduledTime(shift.plannedEnd)}
                </span>
                <span>
                  <MapPin size={14} aria-hidden="true" />
                  {shift.location}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
});

export default TodayShiftList;
