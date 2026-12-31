/**
 * Worker Attendance Service Layer
 *
 * All data fetching and mutations for the Worker Attendance module go through
 * this file. Currently backed by static mock data; replace the body of each
 * function with fetch/axios calls when backend endpoints are ready.
 */

import {
  ATTENDANCE_STATUS,
  CORRECTION_STATUS,
  INITIAL_ATTENDANCE_HISTORY,
  INITIAL_CORRECTION_REQUESTS,
  INITIAL_DAILY_RECORDS,
  INITIAL_TODAY_SHIFTS,
  INITIAL_WEEKLY_SUMMARY,
  INITIAL_WORKER_PROFILE,
} from '../models/attendanceModel.js';

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

export const attendanceService = {
  /**
   * GET /api/worker/attendance/dashboard
   */
  async getDashboardData() {
    return {
      worker: cloneData(INITIAL_WORKER_PROFILE),
      shifts: cloneData(INITIAL_TODAY_SHIFTS),
      weeklySummary: cloneData(INITIAL_WEEKLY_SUMMARY),
    };
  },

  /**
   * POST /api/worker/attendance/shifts/:shiftId/check-in
   */
  async checkInShift({ shiftId, note, timestamp = Date.now() }) {
    return {
      shiftId,
      status: ATTENDANCE_STATUS.CHECKED_IN,
      checkInTime: timestamp,
      notes: note || '',
    };
  },

  /**
   * POST /api/worker/attendance/shifts/:shiftId/break
   */
  async toggleShiftBreak({ shift, timestamp = Date.now() }) {
    if (shift.status === ATTENDANCE_STATUS.CHECKED_IN) {
      return {
        shiftId: shift.id,
        status: ATTENDANCE_STATUS.ON_BREAK,
        activeBreakStart: timestamp,
        breakMinutes: shift.breakMinutes || 0,
        addedBreakMinutes: 0,
      };
    }

    const addedBreakMinutes = shift.activeBreakStart
      ? Math.max(1, Math.round((timestamp - shift.activeBreakStart) / 60000))
      : 0;

    return {
      shiftId: shift.id,
      status: ATTENDANCE_STATUS.CHECKED_IN,
      activeBreakStart: null,
      breakMinutes: (shift.breakMinutes || 0) + addedBreakMinutes,
      addedBreakMinutes,
    };
  },

  /**
   * POST /api/worker/attendance/shifts/:shiftId/check-out
   */
  async checkOutShift({ shift, note, timestamp = Date.now() }) {
    const extraBreakMinutes =
      shift.status === ATTENDANCE_STATUS.ON_BREAK && shift.activeBreakStart
        ? Math.max(1, Math.round((timestamp - shift.activeBreakStart) / 60000))
        : 0;

    return {
      shiftId: shift.id,
      status: ATTENDANCE_STATUS.CHECKED_OUT,
      checkOutTime: timestamp,
      breakMinutes: (shift.breakMinutes || 0) + extraBreakMinutes,
      activeBreakStart: null,
      notes: note || shift.notes || '',
    };
  },

  /**
   * GET /api/worker/attendance/records
   */
  async getDailyRecords() {
    return cloneData(INITIAL_DAILY_RECORDS);
  },

  /**
   * GET /api/worker/attendance/hours-comparison
   */
  async getPlannedVsActualHours() {
    return cloneData(INITIAL_DAILY_RECORDS);
  },

  /**
   * GET /api/worker/attendance/exceptions
   */
  async getAttendanceExceptions() {
    return cloneData(INITIAL_DAILY_RECORDS);
  },

  /**
   * GET /api/worker/attendance/timesheet
   */
  async getTimesheetData() {
    return {
      worker: cloneData(INITIAL_WORKER_PROFILE),
      records: cloneData(INITIAL_DAILY_RECORDS),
      corrections: cloneData(INITIAL_CORRECTION_REQUESTS),
    };
  },

  /**
   * POST /api/worker/attendance/corrections
   */
  async submitCorrectionRequest(payload) {
    return {
      id: `COR-${Date.now()}`,
      ...payload,
      status: CORRECTION_STATUS.PENDING,
      submittedAt: new Date().toISOString(),
    };
  },

  /**
   * GET /api/worker/attendance/history
   */
  async getAttendanceHistory() {
    return cloneData(INITIAL_ATTENDANCE_HISTORY);
  },
};
