import { useCallback, useEffect, useMemo, useState } from 'react';
import { SHIFT_APPROVAL_STATUS } from '../models/attendanceModel.js';
import { attendanceService } from '../services/attendanceService.js';

/**
 * Controller hook for Attendance History & Approval Statuses (Point 5 & 6).
 */
export function useAttendanceHistoryController() {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [approvalFilter, setApprovalFilter] = useState('all');

  const loadHistory = useCallback(async (isCancelled = () => false) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await attendanceService.getAttendanceHistory();
      if (isCancelled()) return;
      setHistory(Array.isArray(data) ? data : []);
    } catch (err) {
      if (isCancelled()) return;
      setLoadError(err?.message || 'Unable to load attendance history.');
    } finally {
      if (!isCancelled()) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadHistory(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, [loadHistory]);

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setApprovalFilter('all');
  }, []);

  const filteredHistory = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return history.filter((item) => {
      if (approvalFilter !== 'all' && item.approvalStatus !== approvalFilter) return false;
      if (!query) return true;
      return (
        item.employerName.toLowerCase().includes(query) ||
        item.jobTitle.toLowerCase().includes(query) ||
        item.dayLabel.toLowerCase().includes(query) ||
        (item.weekLabel && item.weekLabel.toLowerCase().includes(query))
      );
    });
  }, [history, searchQuery, approvalFilter]);

  const historySummary = useMemo(() => {
    const totalHours = Number(
      filteredHistory.reduce((sum, item) => sum + (item.actualHours || 0), 0).toFixed(2),
    );
    const totalEarningsINR = Math.round(
      filteredHistory.reduce(
        (sum, item) => sum + (item.actualHours || 0) * (item.hourlyRateINR || 450),
        0,
      ),
    );
    const approvedCount = filteredHistory.filter(
      (item) => item.approvalStatus === SHIFT_APPROVAL_STATUS.APPROVED,
    ).length;

    return {
      totalShifts: filteredHistory.length,
      totalHours,
      totalEarningsINR,
      approvedCount,
    };
  }, [filteredHistory]);

  return {
    history: filteredHistory,
    totalCount: history.length,
    historySummary,
    isLoading,
    loadError,
    retryLoad: () => loadHistory(),
    searchQuery,
    setSearchQuery,
    approvalFilter,
    setApprovalFilter,
    resetFilters,
  };
}
