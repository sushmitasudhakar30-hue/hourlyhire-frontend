import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  computeAttendanceAnomalies,
  computePlannedVsActualComparison,
  computeWorkingHoursSummary,
} from '../models/attendanceModel.js';
import { attendanceService } from '../services/attendanceService.js';

/**
 * Controller hook for Daily Attendance Records & Working-Hours Summaries (Point 2).
 * Fetches via attendanceService with loading/error states for seamless backend swap.
 */
export function useDailyRecordsController() {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRecordId, setExpandedRecordId] = useState(null);

  const loadRecords = useCallback(async (isCancelled = () => false) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await attendanceService.getDailyRecords();
      if (isCancelled()) return;
      setRecords(Array.isArray(data) ? data : []);
    } catch (err) {
      if (isCancelled()) return;
      setLoadError(err?.message || 'Unable to load daily attendance records.');
    } finally {
      if (!isCancelled()) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadRecords(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, [loadRecords]);

  const toggleExpandRecord = useCallback((recordId) => {
    setExpandedRecordId((prev) => (prev === recordId ? null : recordId));
  }, []);

  const resetFilters = useCallback(() => {
    setStatusFilter('all');
    setSearchQuery('');
  }, []);

  const filteredRecords = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return records.filter((rec) => {
      if (statusFilter !== 'all' && rec.status !== statusFilter) return false;
      if (!query) return true;
      return (
        rec.employerName.toLowerCase().includes(query) ||
        rec.jobTitle.toLowerCase().includes(query) ||
        rec.location.toLowerCase().includes(query) ||
        rec.dayLabel.toLowerCase().includes(query)
      );
    });
  }, [records, statusFilter, searchQuery]);

  const summary = useMemo(
    () => computeWorkingHoursSummary(filteredRecords),
    [filteredRecords],
  );

  const plannedVsActual = useMemo(
    () => computePlannedVsActualComparison(filteredRecords),
    [filteredRecords],
  );

  const anomalies = useMemo(
    () => computeAttendanceAnomalies(records),
    [records],
  );

  const focusExceptionFilter = useCallback((nextStatus) => {
    setStatusFilter((prev) => (prev === nextStatus ? 'all' : nextStatus));
  }, []);

  return {
    records: filteredRecords,
    totalRecordCount: records.length,
    isLoading,
    loadError,
    retryLoad: () => loadRecords(),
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
  };
}
