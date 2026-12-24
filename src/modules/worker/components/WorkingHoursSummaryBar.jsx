import { memo } from 'react';
import { CalendarDays, Clock3, Coffee, Gauge } from 'lucide-react';
import AttendanceStatCard from './AttendanceStatCard.jsx';

/**
 * Working-Hours Summary Strip + Planned-vs-Actual Progress Bar.
 */
const WorkingHoursSummaryBar = memo(function WorkingHoursSummaryBar({ summary }) {
  const variancePrefix = summary.varianceHours > 0 ? '+' : '';

  return (
    <div className="wa-summary-wrap">
      <div className="wa-kpi-grid" aria-label="Working hours summary">
        <AttendanceStatCard
          label="Worked Hours"
          value={`${summary.totalActualHours} hrs`}
          subtext={`Across ${summary.completedDays} completed shifts`}
          icon={Clock3}
          accent="brand"
        />
        <AttendanceStatCard
          label="Planned Hours"
          value={`${summary.totalPlannedHours} hrs`}
          subtext={`${summary.totalRecords} scheduled shifts shown`}
          icon={CalendarDays}
        />
        <AttendanceStatCard
          label="Daily Average"
          value={`${summary.avgDailyHours} hrs`}
          subtext={`Variance ${variancePrefix}${summary.varianceHours} hrs`}
          icon={Gauge}
        />
        <AttendanceStatCard
          label="Breaks Logged"
          value={`${summary.totalBreakMinutes} min`}
          subtext="Excluded from net worked hours"
          icon={Coffee}
        />
      </div>

      <div className="wa-progress-card" aria-label="Hours completion progress">
        <div className="wa-progress-card__head">
          <div>
            <strong>Working Hours Completion</strong>
            <span>
              {summary.totalActualHours} of {summary.totalPlannedHours} planned hours completed
            </span>
          </div>
          <span className="tag tag--mint">{summary.completionPercent}%</span>
        </div>
        <div
          className="wa-progress-track"
          role="progressbar"
          aria-valuenow={summary.completionPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="wa-progress-fill"
            style={{ width: `${summary.completionPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
});

export default WorkingHoursSummaryBar;
