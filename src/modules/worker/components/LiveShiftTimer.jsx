import { memo, useEffect, useState } from 'react';
import {
  ATTENDANCE_STATUS,
  calculateNetWorkedMs,
  formatElapsedDuration,
} from '../models/attendanceModel.js';

/**
 * Isolated 1-second timer component.
 * Keeps per-second state updates scoped to this small node so parent
 * dashboard cards and shift lists do not re-render every second.
 */
const LiveShiftTimer = memo(function LiveShiftTimer({ shift }) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  const isRunning = shift?.status === ATTENDANCE_STATUS.CHECKED_IN;

  useEffect(() => {
    if (!isRunning) return undefined;
    const timerId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [isRunning]);

  const elapsedMs = calculateNetWorkedMs(shift, shift?.checkOutTime ?? nowMs);

  return (
    <div className="wa-timer" aria-live="off">
      <span className="wa-timer__label">Active Work Time</span>
      <strong className="wa-timer__digits">{formatElapsedDuration(elapsedMs)}</strong>
    </div>
  );
});

export default LiveShiftTimer;
