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

/* --------------------------------------------------------------------------
   Point 2: Daily Attendance Records & Working-Hours Summaries
   -------------------------------------------------------------------------- */

export const RECORD_STATUS = {
  ON_TIME: 'on_time',
  LATE: 'late',
  MISSING_CHECKOUT: 'missing_checkout',
  UPCOMING: 'upcoming',
};

export const INITIAL_DAILY_RECORDS = [
  {
    id: 'REC-2026-1224',
    date: '2026-12-24',
    dayLabel: 'Thu, 24 Dec',
    employerName: 'GreenLeaf Residences',
    jobTitle: 'Electrical Panel Inspection & Wiring',
    location: 'Indiranagar, 12th Main',
    plannedStart: '09:00',
    plannedEnd: '17:00',
    actualCheckIn: '08:56',
    actualCheckOut: '17:05',
    breakMinutes: 30,
    plannedHours: 8,
    actualHours: 7.65,
    status: RECORD_STATUS.ON_TIME,
    approvalStatus: SHIFT_APPROVAL_STATUS.PENDING,
    note: 'Completed panel check on Blocks A & B.',
  },
  {
    id: 'REC-2026-1223',
    date: '2026-12-23',
    dayLabel: 'Wed, 23 Dec',
    employerName: 'Metro Co-Work Hub',
    jobTitle: 'Backup Inverter & Lighting Check',
    location: 'Koramangala 4th Block',
    plannedStart: '09:00',
    plannedEnd: '17:00',
    actualCheckIn: '09:22',
    actualCheckOut: '17:15',
    breakMinutes: 30,
    plannedHours: 8,
    actualHours: 7.38,
    status: RECORD_STATUS.LATE,
    approvalStatus: SHIFT_APPROVAL_STATUS.APPROVED,
    note: 'Traffic delay near Silk Board; informed supervisor.',
  },
  {
    id: 'REC-2026-1222',
    date: '2026-12-22',
    dayLabel: 'Tue, 22 Dec',
    employerName: 'Oakridge Retail Plaza',
    jobTitle: 'HVAC & Breaker Maintenance',
    location: 'HSR Layout Sector 2',
    plannedStart: '10:00',
    plannedEnd: '18:00',
    actualCheckIn: '09:55',
    actualCheckOut: null,
    breakMinutes: 30,
    plannedHours: 8,
    actualHours: 0,
    status: RECORD_STATUS.MISSING_CHECKOUT,
    approvalStatus: SHIFT_APPROVAL_STATUS.NEEDS_REVIEW,
    note: 'Check-out missed after closing; correction needed.',
  },
  {
    id: 'REC-2026-1221',
    date: '2026-12-21',
    dayLabel: 'Mon, 21 Dec',
    employerName: 'GreenLeaf Residences',
    jobTitle: 'Common Area Lighting Upgrade',
    location: 'Indiranagar, 12th Main',
    plannedStart: '09:00',
    plannedEnd: '15:00',
    actualCheckIn: '08:58',
    actualCheckOut: '15:10',
    breakMinutes: 15,
    plannedHours: 6,
    actualHours: 5.95,
    status: RECORD_STATUS.ON_TIME,
    approvalStatus: SHIFT_APPROVAL_STATUS.APPROVED,
    note: 'All 18 LED fixtures replaced.',
  },
  {
    id: 'REC-2026-1219',
    date: '2026-12-19',
    dayLabel: 'Sat, 19 Dec',
    employerName: 'Brigade Tech Park',
    jobTitle: 'Socket & Earthing Audit',
    location: 'Whitefield Main Rd',
    plannedStart: '09:30',
    plannedEnd: '17:30',
    actualCheckIn: '09:28',
    actualCheckOut: '17:45',
    breakMinutes: 30,
    plannedHours: 8,
    actualHours: 7.78,
    status: RECORD_STATUS.ON_TIME,
    approvalStatus: SHIFT_APPROVAL_STATUS.APPROVED,
    note: 'Audit report signed by facility manager.',
  },
  {
    id: 'REC-2026-1218',
    date: '2026-12-18',
    dayLabel: 'Fri, 18 Dec',
    employerName: 'Metro Co-Work Hub',
    jobTitle: 'Conference Room AV Wiring',
    location: 'Koramangala 4th Block',
    plannedStart: '10:00',
    plannedEnd: '16:00',
    actualCheckIn: '10:18',
    actualCheckOut: '16:20',
    breakMinutes: 20,
    plannedHours: 6,
    actualHours: 5.7,
    status: RECORD_STATUS.LATE,
    approvalStatus: SHIFT_APPROVAL_STATUS.APPROVED,
    note: 'Arrived 18 mins late; stayed 20 mins extra.',
  },
];

/**
 * Compute working-hours summary across a list of daily attendance records.
 */
export function computeWorkingHoursSummary(records) {
  const totalRecords = records.length;
  const totalPlannedHours = Number(
    records.reduce((sum, rec) => sum + (rec.plannedHours || 0), 0).toFixed(2),
  );
  const totalActualHours = Number(
    records.reduce((sum, rec) => sum + (rec.actualHours || 0), 0).toFixed(2),
  );
  const totalBreakMinutes = records.reduce((sum, rec) => sum + (rec.breakMinutes || 0), 0);
  const completedDays = records.filter((rec) => rec.actualHours > 0).length;
  const avgDailyHours = completedDays > 0 ? Number((totalActualHours / completedDays).toFixed(2)) : 0;
  const varianceHours = Number((totalActualHours - totalPlannedHours).toFixed(2));
  const completionPercent =
    totalPlannedHours > 0 ? Math.min(100, Math.round((totalActualHours / totalPlannedHours) * 100)) : 0;

  return {
    totalRecords,
    completedDays,
    totalPlannedHours,
    totalActualHours,
    totalBreakMinutes,
    avgDailyHours,
    varianceHours,
    completionPercent,
  };
}

/**
 * Map a daily record status to label and CSS tone.
 */
export function getRecordStatusMeta(status) {
  switch (status) {
    case RECORD_STATUS.ON_TIME:
      return { label: 'On Time', tone: 'active' };
    case RECORD_STATUS.LATE:
      return { label: 'Late Arrival', tone: 'warning' };
    case RECORD_STATUS.MISSING_CHECKOUT:
      return { label: 'Missing Check-Out', tone: 'danger' };
    case RECORD_STATUS.UPCOMING:
    default:
      return { label: 'Scheduled', tone: 'idle' };
  }
}

/* --------------------------------------------------------------------------
   Point 3: Completed Hours & Planned-Versus-Actual Comparison
   -------------------------------------------------------------------------- */

/**
 * Build planned-vs-actual hours comparison metrics and bar-width percentages
 * from a list of daily attendance records.
 */
export function computePlannedVsActualComparison(records = []) {
  const safeRecords = Array.isArray(records) ? records : [];
  if (safeRecords.length === 0) {
    return {
      totalCompletedHours: 0,
      totalPlannedHours: 0,
      netVarianceHours: 0,
      adherencePercent: 0,
      onTargetCount: 0,
      items: [],
    };
  }

  const maxHours = Math.max(
    1,
    ...safeRecords.map((rec) => Math.max(rec.plannedHours || 0, rec.actualHours || 0)),
  );

  let totalCompletedHours = 0;
  let totalPlannedHours = 0;
  let onTargetCount = 0;

  const items = safeRecords.map((rec) => {
    const planned = Number(rec.plannedHours || 0);
    const actual = Number(rec.actualHours || 0);
    const variance = Number((actual - planned).toFixed(2));

    totalPlannedHours += planned;
    totalCompletedHours += actual;

    let varianceTone = 'neutral';
    let varianceText = 'On Target';

    if (rec.status === RECORD_STATUS.MISSING_CHECKOUT) {
      varianceTone = 'danger';
      varianceText = 'Missing Out';
    } else if (Math.abs(variance) <= 0.25) {
      onTargetCount += 1;
      varianceTone = 'active';
      varianceText = variance === 0 ? 'Exact Match' : `${variance > 0 ? '+' : ''}${variance}h`;
    } else if (variance > 0.25) {
      varianceTone = 'active';
      varianceText = `+${variance}h`;
    } else {
      varianceTone = 'warning';
      varianceText = `${variance}h`;
    }

    return {
      id: rec.id,
      dayLabel: rec.dayLabel,
      employerName: rec.employerName,
      plannedHours: planned,
      actualHours: actual,
      varianceHours: variance,
      varianceTone,
      varianceText,
      plannedWidthPercent: Math.round((planned / maxHours) * 100),
      actualWidthPercent: Math.round((actual / maxHours) * 100),
    };
  });

  const roundedCompleted = Number(totalCompletedHours.toFixed(2));
  const roundedPlanned = Number(totalPlannedHours.toFixed(2));
  const netVarianceHours = Number((roundedCompleted - roundedPlanned).toFixed(2));
  const adherencePercent =
    roundedPlanned > 0 ? Math.min(100, Math.round((roundedCompleted / roundedPlanned) * 100)) : 0;

  return {
    totalCompletedHours: roundedCompleted,
    totalPlannedHours: roundedPlanned,
    netVarianceHours,
    adherencePercent,
    onTargetCount,
    items,
  };
}

/* --------------------------------------------------------------------------
   Point 4: Late Arrival & Missing Check-Out Indicators
   -------------------------------------------------------------------------- */

/**
 * Parse a 24-hour "HH:MM" string into total minutes since midnight.
 * Returns null for invalid or missing inputs.
 */
export function parseTime24ToMinutes(time24) {
  if (typeof time24 !== 'string' || !time24.includes(':')) return null;
  const [hoursStr, minutesStr] = time24.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  return hours * 60 + minutes;
}

/**
 * Calculate how many minutes late a worker checked in relative to plannedStart.
 * Returns 0 if on time, early, or missing timestamps.
 */
export function getShiftLateMinutes(plannedStart, actualCheckIn) {
  const plannedMins = parseTime24ToMinutes(plannedStart);
  const actualMins = parseTime24ToMinutes(actualCheckIn);
  if (plannedMins === null || actualMins === null) return 0;
  return Math.max(0, actualMins - plannedMins);
}

/**
 * Derive late arrival and missing check-out indicators from attendance records.
 */
export function computeAttendanceAnomalies(records = []) {
  const safeRecords = Array.isArray(records) ? records : [];
  const lateArrivals = [];
  const missingCheckOuts = [];
  let totalLateMinutes = 0;

  for (const rec of safeRecords) {
    const lateByMinutes = getShiftLateMinutes(rec.plannedStart, rec.actualCheckIn);
    if (rec.status === RECORD_STATUS.LATE || lateByMinutes > 0) {
      totalLateMinutes += lateByMinutes;
      lateArrivals.push({
        id: rec.id,
        dayLabel: rec.dayLabel,
        employerName: rec.employerName,
        jobTitle: rec.jobTitle,
        plannedStart: rec.plannedStart,
        actualCheckIn: rec.actualCheckIn,
        lateByMinutes,
      });
    }

    if (rec.status === RECORD_STATUS.MISSING_CHECKOUT || (rec.actualCheckIn && !rec.actualCheckOut)) {
      missingCheckOuts.push({
        id: rec.id,
        dayLabel: rec.dayLabel,
        employerName: rec.employerName,
        jobTitle: rec.jobTitle,
        plannedEnd: rec.plannedEnd,
        actualCheckIn: rec.actualCheckIn,
      });
    }
  }

  const totalCount = safeRecords.length;
  const onTimeCount = Math.max(0, totalCount - lateArrivals.length);
  const punctualityRatePercent =
    totalCount > 0 ? Math.round((onTimeCount / totalCount) * 100) : 100;

  return {
    lateArrivalCount: lateArrivals.length,
    totalLateMinutes,
    missingCheckOutCount: missingCheckOuts.length,
    punctualityRatePercent,
    lateArrivals,
    missingCheckOuts,
  };
}

/* --------------------------------------------------------------------------
   Point 5: Timesheet, Correction Requests & Attendance History
   -------------------------------------------------------------------------- */

export const CORRECTION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

export const CORRECTION_TYPES = [
  { value: 'missing_checkout', label: 'Missing Check-Out Time' },
  { value: 'checkin_adjustment', label: 'Check-In Time Adjustment' },
  { value: 'break_adjustment', label: 'Break Duration Adjustment' },
];

export const INITIAL_CORRECTION_REQUESTS = [
  {
    id: 'COR-2026-014',
    shiftId: 'REC-2026-1222',
    dayLabel: 'Tue, 22 Dec',
    employerName: 'Oakridge Retail Plaza',
    correctionType: 'missing_checkout',
    requestedCheckIn: '09:55',
    requestedCheckOut: '18:05',
    reason: 'Phone battery died before tapping check-out at the exit gate.',
    status: CORRECTION_STATUS.PENDING,
    submittedAt: '2026-12-23T09:15:00',
  },
  {
    id: 'COR-2026-011',
    shiftId: 'REC-2026-1218',
    dayLabel: 'Fri, 18 Dec',
    employerName: 'Metro Co-Work Hub',
    correctionType: 'checkin_adjustment',
    requestedCheckIn: '10:05',
    requestedCheckOut: '16:20',
    reason: 'Building security badge scan delayed check-in at reception.',
    status: CORRECTION_STATUS.APPROVED,
    submittedAt: '2026-12-19T11:30:00',
  },
];

export const INITIAL_ATTENDANCE_HISTORY = [
  ...INITIAL_DAILY_RECORDS.map((rec) => ({
    ...rec,
    weekLabel: 'Current Week (Dec 18 – Dec 24)',
    hourlyRateINR: 450,
  })),
  {
    id: 'REC-2026-1215',
    date: '2026-12-15',
    dayLabel: 'Tue, 15 Dec',
    weekLabel: 'Previous Week (Dec 11 – Dec 17)',
    employerName: 'Skyline Corporate Suites',
    jobTitle: 'UPS Battery & Distribution Check',
    location: 'MG Road, Bengaluru',
    plannedStart: '09:00',
    plannedEnd: '17:00',
    actualCheckIn: '08:55',
    actualCheckOut: '17:05',
    breakMinutes: 30,
    plannedHours: 8,
    actualHours: 7.67,
    hourlyRateINR: 475,
    status: RECORD_STATUS.ON_TIME,
    approvalStatus: SHIFT_APPROVAL_STATUS.APPROVED,
    note: 'Completed ahead of schedule.',
  },
  {
    id: 'REC-2026-1213',
    date: '2026-12-13',
    dayLabel: 'Sun, 13 Dec',
    weekLabel: 'Previous Week (Dec 11 – Dec 17)',
    employerName: 'GreenLeaf Residences',
    jobTitle: 'Emergency Generator Wiring Fix',
    location: 'Indiranagar, 12th Main',
    plannedStart: '10:00',
    plannedEnd: '14:00',
    actualCheckIn: '09:58',
    actualCheckOut: '14:15',
    breakMinutes: 0,
    plannedHours: 4,
    actualHours: 4.28,
    hourlyRateINR: 520,
    status: RECORD_STATUS.ON_TIME,
    approvalStatus: SHIFT_APPROVAL_STATUS.APPROVED,
    note: 'Weekend emergency callout.',
  },
];

/**
 * Compute weekly timesheet totals from daily records.
 */
export function computeTimesheetSummary(records = [], hourlyRateINR = 450) {
  const safeRecords = Array.isArray(records) ? records : [];
  const totalPlannedHours = Number(
    safeRecords.reduce((sum, rec) => sum + (rec.plannedHours || 0), 0).toFixed(2),
  );
  const totalWorkedHours = Number(
    safeRecords.reduce((sum, rec) => sum + (rec.actualHours || 0), 0).toFixed(2),
  );
  const totalBreakMinutes = safeRecords.reduce((sum, rec) => sum + (rec.breakMinutes || 0), 0);
  const estimatedEarningsINR = Math.round(totalWorkedHours * hourlyRateINR);
  const pendingApprovalCount = safeRecords.filter(
    (rec) => rec.approvalStatus !== SHIFT_APPROVAL_STATUS.APPROVED,
  ).length;

  return {
    shiftCount: safeRecords.length,
    totalPlannedHours,
    totalWorkedHours,
    totalBreakMinutes,
    estimatedEarningsINR,
    pendingApprovalCount,
  };
}

/**
 * Map correction request status to display label and CSS tone.
 */
export function getCorrectionStatusMeta(status) {
  switch (status) {
    case CORRECTION_STATUS.APPROVED:
      return { label: 'Approved', tone: 'active' };
    case CORRECTION_STATUS.REJECTED:
      return { label: 'Declined', tone: 'danger' };
    case CORRECTION_STATUS.PENDING:
    default:
      return { label: 'Pending Review', tone: 'warning' };
  }
}

/**
 * Map employer approval status to display label and CSS tone.
 */
export function getApprovalStatusMeta(status) {
  switch (status) {
    case SHIFT_APPROVAL_STATUS.APPROVED:
      return { label: 'Approved', tone: 'active' };
    case SHIFT_APPROVAL_STATUS.NEEDS_REVIEW:
      return { label: 'Needs Review', tone: 'danger' };
    case SHIFT_APPROVAL_STATUS.PENDING:
    default:
      return { label: 'Pending Approval', tone: 'warning' };
  }
}
