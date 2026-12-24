/**
 * Worker Attendance Model
 * Pure data definitions, initial mock shifts, and domain helper functions.
 * Structured to be drop-in replaceable with backend API responses later.
 */

export const ATTENDANCE_STATUS = {
  IDLE: 'not_checked_in',
  CHECKED_IN: 'checked_in',
  ON_BREAK: 'on_break',
  CHECKED_OUT: 'checked_out',
};

export const SHIFT_APPROVAL_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  NEEDS_REVIEW: 'needs_review',
};

export const INITIAL_WORKER_PROFILE = {
  id: 'WRK-1042',
  name: 'Sourabh Soni',
  role: 'Electrical & Maintenance Specialist',
  location: 'Bengaluru, IN',
  hourlyRateINR: 450,
};

export const INITIAL_TODAY_SHIFTS = [
  {
    id: 'SHF-2026-101',
    employerName: 'GreenLeaf Residences',
    jobTitle: 'Electrical Panel Inspection & Wiring',
    location: 'Indiranagar, 12th Main, Bengaluru',
    plannedStart: '09:00',
    plannedEnd: '17:00',
    plannedHours: 8,
    hourlyRateINR: 450,
    status: ATTENDANCE_STATUS.IDLE,
    checkInTime: null,
    checkOutTime: null,
    breakMinutes: 0,
    activeBreakStart: null,
    notes: '',
    approvalStatus: SHIFT_APPROVAL_STATUS.PENDING,
  },
  {
    id: 'SHF-2026-102',
    employerName: 'Metro Co-Work Hub',
    jobTitle: 'Backup Inverter & Lighting Check',
    location: 'Koramangala 4th Block, Bengaluru',
    plannedStart: '18:00',
    plannedEnd: '20:30',
    plannedHours: 2.5,
    hourlyRateINR: 500,
    status: ATTENDANCE_STATUS.IDLE,
    checkInTime: null,
    checkOutTime: null,
    breakMinutes: 0,
    activeBreakStart: null,
    notes: '',
    approvalStatus: SHIFT_APPROVAL_STATUS.PENDING,
  },
];

export const INITIAL_WEEKLY_SUMMARY = {
  completedHours: 34.5,
  plannedHours: 40,
  attendanceRatePercent: 96,
  onTimeStreakDays: 12,
};

/**
 * Format a Date or timestamp (ms) into HH:MM AM/PM.
 */
export function formatClockTime(timestamp) {
  if (!timestamp) return '--:--';
  return new Date(timestamp).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Format 24-hour "HH:MM" string into "HH:MM AM/PM".
 */
export function formatScheduledTime(time24) {
  if (!time24 || !time24.includes(':')) return '--:--';
  const [hoursStr, minutesStr] = time24.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 || 12;
  return `${String(displayHour).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
}

/**
 * Format duration in milliseconds to HH:MM:SS for live shift timer.
 */
export function formatElapsedDuration(ms) {
  const safeMs = Math.max(0, ms);
  const totalSeconds = Math.floor(safeMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((val) => String(val).padStart(2, '0')).join(':');
}

/**
 * Calculate net worked milliseconds for a shift at a given reference timestamp.
 */
export function calculateNetWorkedMs(shift, nowMs = Date.now()) {
  if (!shift || !shift.checkInTime) return 0;
  const endMs = shift.checkOutTime ?? nowMs;
  const grossMs = Math.max(0, endMs - shift.checkInTime);
  const completedBreakMs = (shift.breakMinutes || 0) * 60 * 1000;
  const ongoingBreakMs =
    shift.status === ATTENDANCE_STATUS.ON_BREAK && shift.activeBreakStart
      ? Math.max(0, endMs - shift.activeBreakStart)
      : 0;
  return Math.max(0, grossMs - completedBreakMs - ongoingBreakMs);
}

/**
 * Convert milliseconds to decimal hours rounded to 2 decimals.
 */
export function msToHours(ms) {
  return Number((ms / (1000 * 60 * 60)).toFixed(2));
}

/**
 * Determine human-readable label and badge tone for attendance status.
 */
export function getAttendanceStatusMeta(status) {
  switch (status) {
    case ATTENDANCE_STATUS.CHECKED_IN:
      return { label: 'Checked In', tone: 'active' };
    case ATTENDANCE_STATUS.ON_BREAK:
      return { label: 'On Break', tone: 'warning' };
    case ATTENDANCE_STATUS.CHECKED_OUT:
      return { label: 'Checked Out', tone: 'done' };
    case ATTENDANCE_STATUS.IDLE:
    default:
      return { label: 'Not Checked In', tone: 'idle' };
  }
}
