import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ATTENDANCE_STATUS,
  INITIAL_WEEKLY_SUMMARY,
  INITIAL_WORKER_PROFILE,
  calculateNetWorkedMs,
  formatClockTime,
  msToHours,
} from '../models/attendanceModel.js';
import { attendanceService } from '../services/attendanceService.js';

/**
 * Worker Attendance Controller Hook
 * Consumes attendanceService (async API-ready) and manages loading, error,
 * submission locks, shift selection, break tracking, and derived metrics.
 */
export function useAttendanceController() {
  const [worker, setWorker] = useState(INITIAL_WORKER_PROFILE);
  const [shifts, setShifts] = useState([]);
  const [selectedShiftId, setSelectedShiftId] = useState(null);
  const [weeklySummary, setWeeklySummary] = useState(INITIAL_WEEKLY_SUMMARY);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [siteConfirmed, setSiteConfirmed] = useState(false);
  const [shiftNote, setShiftNote] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [timelineEvents, setTimelineEvents] = useState([]);

  const loadDashboard = useCallback(async (isCancelled = () => false) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await attendanceService.getDashboardData();
      if (isCancelled()) return;
      setWorker(data.worker);
      setShifts(data.shifts);
      setWeeklySummary(data.weeklySummary);
      setSelectedShiftId((prev) => prev || data.shifts[0]?.id || null);
    } catch (err) {
      if (isCancelled()) return;
      setLoadError(err?.message || 'Unable to load attendance dashboard.');
    } finally {
      if (!isCancelled()) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadDashboard(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, [loadDashboard]);

  const activeShift = useMemo(
    () => shifts.find((shift) => shift.id === selectedShiftId) || shifts[0] || null,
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

  const handleCheckIn = useCallback(async () => {
    if (!activeShift || isSubmitting) return;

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

    setIsSubmitting(true);
    try {
      const now = Date.now();
      const result = await attendanceService.checkInShift({
        shiftId: activeShift.id,
        note: shiftNote.trim(),
        timestamp: now,
      });

      setShifts((prev) =>
        prev.map((shift) =>
          shift.id === activeShift.id
            ? {
                ...shift,
                status: result.status,
                checkInTime: result.checkInTime,
                notes: result.notes,
              }
            : shift,
        ),
      );

      appendTimelineEvent(
        activeShift.id,
        'Checked in to shift',
        `${activeShift.employerName} • ${activeShift.location}`,
        result.checkInTime,
      );

      setFeedback({
        type: 'success',
        message: `Checked in at ${formatClockTime(result.checkInTime)}. Your shift timer is now running.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err?.message || 'Failed to check in. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [activeShift, isSubmitting, siteConfirmed, shiftNote, appendTimelineEvent]);

  const handleToggleBreak = useCallback(async () => {
    if (!activeShift || isSubmitting) return;
    if (
      activeShift.status !== ATTENDANCE_STATUS.CHECKED_IN &&
      activeShift.status !== ATTENDANCE_STATUS.ON_BREAK
    ) {
      return;
    }

    setIsSubmitting(true);
    try {
      const now = Date.now();
      const wasOnBreak = activeShift.status === ATTENDANCE_STATUS.ON_BREAK;
      const result = await attendanceService.toggleShiftBreak({
        shift: activeShift,
        timestamp: now,
      });

      setShifts((prev) =>
        prev.map((shift) =>
          shift.id === activeShift.id
            ? {
                ...shift,
                status: result.status,
                activeBreakStart: result.activeBreakStart,
                breakMinutes: result.breakMinutes,
              }
            : shift,
        ),
      );

      if (wasOnBreak) {
        appendTimelineEvent(
          activeShift.id,
          'Break ended',
          `Resumed work (+${result.addedBreakMinutes} min break logged)`,
          now,
        );
        setFeedback({ type: 'success', message: 'Welcome back! Shift timer resumed.' });
      } else {
        appendTimelineEvent(activeShift.id, 'Break started', 'Shift timer paused', now);
        setFeedback({ type: 'info', message: `Break started at ${formatClockTime(now)}.` });
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err?.message || 'Could not update break status. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [activeShift, isSubmitting, appendTimelineEvent]);

  const handleCheckOut = useCallback(async () => {
    if (!activeShift || isSubmitting) return;

    if (
      activeShift.status !== ATTENDANCE_STATUS.CHECKED_IN &&
      activeShift.status !== ATTENDANCE_STATUS.ON_BREAK
    ) {
      setFeedback({ type: 'error', message: 'Check in first before checking out.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const now = Date.now();
      const result = await attendanceService.checkOutShift({
        shift: activeShift,
        note: shiftNote.trim(),
        timestamp: now,
      });

      setShifts((prev) =>
        prev.map((shift) =>
          shift.id === activeShift.id
            ? {
                ...shift,
                status: result.status,
                checkOutTime: result.checkOutTime,
                breakMinutes: result.breakMinutes,
                activeBreakStart: result.activeBreakStart,
                notes: result.notes,
              }
            : shift,
        ),
      );

      appendTimelineEvent(
        activeShift.id,
        'Checked out of shift',
        'Submitted to employer for attendance approval',
        result.checkOutTime,
      );

      setFeedback({
        type: 'success',
        message: `Checked out at ${formatClockTime(result.checkOutTime)}. Attendance record saved.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err?.message || 'Failed to check out. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [activeShift, isSubmitting, shiftNote, appendTimelineEvent]);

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
    isLoading,
    loadError,
    isSubmitting,
    retryLoad: () => loadDashboard(),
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
