import { useCallback, useMemo, useState } from 'react';
import {
  ATTENDANCE_STATUS,
  INITIAL_TODAY_SHIFTS,
  INITIAL_WEEKLY_SUMMARY,
  INITIAL_WORKER_PROFILE,
  calculateNetWorkedMs,
  formatClockTime,
  msToHours,
} from '../models/attendanceModel.js';

/**
 * Worker Attendance Controller Hook
 * Encapsulates shift selection, check-in/check-out transitions, break tracking,
 * form validation, activity timeline events, and derived dashboard metrics.
 */
export function useAttendanceController() {
  const [worker] = useState(INITIAL_WORKER_PROFILE);
  const [shifts, setShifts] = useState(INITIAL_TODAY_SHIFTS);
  const [selectedShiftId, setSelectedShiftId] = useState(INITIAL_TODAY_SHIFTS[0].id);
  const [weeklySummary] = useState(INITIAL_WEEKLY_SUMMARY);

  const [siteConfirmed, setSiteConfirmed] = useState(false);
  const [shiftNote, setShiftNote] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [timelineEvents, setTimelineEvents] = useState([]);

  const activeShift = useMemo(
    () => shifts.find((shift) => shift.id === selectedShiftId) || shifts[0],
    [shifts, selectedShiftId],
  );

  const selectShift = useCallback((shiftId) => {
    setSelectedShiftId(shiftId);
    setFeedback(null);
  }, []);

  const appendTimelineEvent = useCallback((shiftId, title, detail, timestamp) => {
    setTimelineEvents((prev) => [
      {
        id: `${shiftId}-${timestamp}-${prev.length}`,
        shiftId,
        title,
        detail,
        time: formatClockTime(timestamp),
      },
      ...prev,
    ]);
  }, []);

  const handleCheckIn = useCallback(() => {
    if (!activeShift) return;

    if (activeShift.status !== ATTENDANCE_STATUS.IDLE) {
      setFeedback({ type: 'error', message: 'You have already checked in for this shift.' });
      return;
    }

    if (!siteConfirmed) {
      setFeedback({
        type: 'error',
        message: 'Please confirm you are at the job location before checking in.',
      });
      return;
    }

    const now = Date.now();
    const trimmedNote = shiftNote.trim();

    setShifts((prev) =>
      prev.map((shift) =>
        shift.id === activeShift.id
          ? {
              ...shift,
              status: ATTENDANCE_STATUS.CHECKED_IN,
              checkInTime: now,
              notes: trimmedNote,
            }
          : shift,
      ),
    );

    appendTimelineEvent(
      activeShift.id,
      'Checked in to shift',
      `${activeShift.employerName} • ${activeShift.location}`,
      now,
    );

    setFeedback({
      type: 'success',
      message: `Checked in at ${formatClockTime(now)}. Your shift timer is now running.`,
    });
  }, [activeShift, siteConfirmed, shiftNote, appendTimelineEvent]);

  const handleToggleBreak = useCallback(() => {
    if (!activeShift) return;
    const now = Date.now();

    if (activeShift.status === ATTENDANCE_STATUS.CHECKED_IN) {
      setShifts((prev) =>
        prev.map((shift) =>
          shift.id === activeShift.id
            ? {
                ...shift,
                status: ATTENDANCE_STATUS.ON_BREAK,
                activeBreakStart: now,
              }
            : shift,
        ),
      );
      appendTimelineEvent(activeShift.id, 'Break started', 'Shift timer paused', now);
      setFeedback({ type: 'info', message: `Break started at ${formatClockTime(now)}.` });
      return;
    }

    if (activeShift.status === ATTENDANCE_STATUS.ON_BREAK) {
      const addedBreakMinutes = activeShift.activeBreakStart
        ? Math.max(1, Math.round((now - activeShift.activeBreakStart) / 60000))
        : 0;

      setShifts((prev) =>
        prev.map((shift) =>
          shift.id === activeShift.id
            ? {
                ...shift,
                status: ATTENDANCE_STATUS.CHECKED_IN,
                breakMinutes: (shift.breakMinutes || 0) + addedBreakMinutes,
                activeBreakStart: null,
              }
            : shift,
        ),
      );
      appendTimelineEvent(
        activeShift.id,
        'Break ended',
        `Resumed work (+${addedBreakMinutes} min break logged)`,
        now,
      );
      setFeedback({ type: 'success', message: 'Welcome back! Shift timer resumed.' });
    }
  }, [activeShift, appendTimelineEvent]);

  const handleCheckOut = useCallback(() => {
    if (!activeShift) return;

    if (
      activeShift.status !== ATTENDANCE_STATUS.CHECKED_IN &&
      activeShift.status !== ATTENDANCE_STATUS.ON_BREAK
    ) {
      setFeedback({ type: 'error', message: 'Check in first before checking out.' });
      return;
    }

    const now = Date.now();
    const extraBreakMinutes =
      activeShift.status === ATTENDANCE_STATUS.ON_BREAK && activeShift.activeBreakStart
        ? Math.max(1, Math.round((now - activeShift.activeBreakStart) / 60000))
        : 0;

    const trimmedNote = shiftNote.trim();

    setShifts((prev) =>
      prev.map((shift) =>
        shift.id === activeShift.id
          ? {
              ...shift,
              status: ATTENDANCE_STATUS.CHECKED_OUT,
              checkOutTime: now,
              breakMinutes: (shift.breakMinutes || 0) + extraBreakMinutes,
              activeBreakStart: null,
              notes: trimmedNote || shift.notes,
            }
          : shift,
      ),
    );

    appendTimelineEvent(
      activeShift.id,
      'Checked out of shift',
      'Submitted to employer for attendance approval',
      now,
    );

    setFeedback({
      type: 'success',
      message: `Checked out at ${formatClockTime(now)}. Attendance record saved.`,
    });
  }, [activeShift, shiftNote, appendTimelineEvent]);

  const shiftTimeline = useMemo(
    () => timelineEvents.filter((event) => event.shiftId === activeShift?.id),
    [timelineEvents, activeShift],
  );

  const dashboardMetrics = useMemo(() => {
    const totalPlannedToday = shifts.reduce((sum, s) => sum + (s.plannedHours || 0), 0);
    const totalCompletedMsToday = shifts.reduce(
      (sum, s) => sum + (s.checkOutTime ? calculateNetWorkedMs(s, s.checkOutTime) : 0),
      0,
    );
    const completedTodayHours = msToHours(totalCompletedMsToday);

    return {
      totalPlannedToday,
      completedTodayHours,
      weeklyCompletedHours: weeklySummary.completedHours + completedTodayHours,
      weeklyPlannedHours: weeklySummary.plannedHours,
      attendanceRatePercent: weeklySummary.attendanceRatePercent,
      onTimeStreakDays: weeklySummary.onTimeStreakDays,
    };
  }, [shifts, weeklySummary]);

  return {
    worker,
    shifts,
    activeShift,
    selectedShiftId,
    selectShift,
    siteConfirmed,
    setSiteConfirmed,
    shiftNote,
    setShiftNote,
    feedback,
    shiftTimeline,
    dashboardMetrics,
    handleCheckIn,
    handleToggleBreak,
    handleCheckOut,
  };
}
