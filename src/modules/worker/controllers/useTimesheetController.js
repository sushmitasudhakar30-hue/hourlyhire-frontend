import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CORRECTION_TYPES,
  INITIAL_WORKER_PROFILE,
  computeTimesheetSummary,
} from '../models/attendanceModel.js';
import { attendanceService } from '../services/attendanceService.js';

const INITIAL_FORM = {
  shiftId: '',
  correctionType: CORRECTION_TYPES[0].value,
  requestedCheckIn: '',
  requestedCheckOut: '',
  reason: '',
};

/**
 * Controller hook for Weekly Timesheet & Attendance Correction Requests (Point 5).
 */
export function useTimesheetController() {
  const [worker, setWorker] = useState(INITIAL_WORKER_PROFILE);
  const [records, setRecords] = useState([]);
  const [corrections, setCorrections] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [submitFeedback, setSubmitFeedback] = useState(null);

  const loadTimesheet = useCallback(async (isCancelled = () => false) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await attendanceService.getTimesheetData();
      if (isCancelled()) return;
      setWorker(data.worker || INITIAL_WORKER_PROFILE);
      const nextRecords = Array.isArray(data.records) ? data.records : [];
      setRecords(nextRecords);
      setCorrections(Array.isArray(data.corrections) ? data.corrections : []);
      setForm((prev) => ({
        ...prev,
        shiftId: prev.shiftId || nextRecords[0]?.id || '',
      }));
    } catch (err) {
      if (isCancelled()) return;
      setLoadError(err?.message || 'Unable to load timesheet data.');
    } finally {
      if (!isCancelled()) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadTimesheet(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, [loadTimesheet]);

  const updateField = useCallback((name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setSubmitFeedback(null);
  }, []);

  const prefillFromShift = useCallback(
    (shiftId) => {
      const target = records.find((rec) => rec.id === shiftId);
      if (!target) return;
      setForm((prev) => ({
        ...prev,
        shiftId: target.id,
        requestedCheckIn: target.actualCheckIn || target.plannedStart || '',
        requestedCheckOut: target.actualCheckOut || target.plannedEnd || '',
      }));
      setFormErrors({});
      setSubmitFeedback(null);
    },
    [records],
  );

  const handleSubmitCorrection = useCallback(
    async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      const errors = {};
      if (!form.shiftId) errors.shiftId = 'Please select a shift record.';
      if (!form.requestedCheckIn && !form.requestedCheckOut) {
        errors.requestedCheckOut = 'Provide at least one corrected check-in or check-out time.';
      }
      if (form.reason.trim().length < 10) {
        errors.reason = 'Please enter a brief reason (at least 10 characters).';
      }

      if (Object.keys(errors).length > 0) {
        setFormErrors(errors);
        return;
      }

      const selectedShift = records.find((rec) => rec.id === form.shiftId);
      setIsSubmitting(true);
      setSubmitFeedback(null);

      try {
        const created = await attendanceService.submitCorrectionRequest({
          shiftId: form.shiftId,
          dayLabel: selectedShift?.dayLabel || 'Selected Shift',
          employerName: selectedShift?.employerName || 'Employer',
          correctionType: form.correctionType,
          requestedCheckIn: form.requestedCheckIn,
          requestedCheckOut: form.requestedCheckOut,
          reason: form.reason.trim(),
        });

        setCorrections((prev) => [created, ...prev]);
        setForm((prev) => ({
          ...INITIAL_FORM,
          shiftId: prev.shiftId,
        }));
        setSubmitFeedback({
          type: 'success',
          message: `Correction request ${created.id} submitted for employer review.`,
        });
      } catch (err) {
        setSubmitFeedback({
          type: 'error',
          message: err?.message || 'Failed to submit correction request.',
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [form, isSubmitting, records],
  );

  const timesheetSummary = useMemo(
    () => computeTimesheetSummary(records, worker.hourlyRateINR),
    [records, worker.hourlyRateINR],
  );

  return {
    worker,
    records,
    corrections,
    timesheetSummary,
    isLoading,
    loadError,
    isSubmitting,
    retryLoad: () => loadTimesheet(),
    form,
    formErrors,
    submitFeedback,
    updateField,
    prefillFromShift,
    handleSubmitCorrection,
  };
}
