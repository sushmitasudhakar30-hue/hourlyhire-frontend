import { useState } from 'react';
import { CalendarCheck2, Clock4, Flame, TrendingUp } from 'lucide-react';
import { useAttendanceController } from '../controllers/useAttendanceController.js';
import AttendanceStatCard from '../components/AttendanceStatCard.jsx';
import CheckInOutPanel from '../components/CheckInOutPanel.jsx';
import TodayShiftList from '../components/TodayShiftList.jsx';
import '../styles/worker-attendance.css';

/**
 * Worker Attendance & Working Hours Dashboard (View)
 * Point 1: Worker attendance dashboard and check-in/check-out interfaces.
 */
export default function WorkerAttendanceDashboard() {
  const {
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
  } = useAttendanceController();

  const [todayFormatted] = useState(() =>
    new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
  );

  return (
    <section className="wa-dashboard" aria-labelledby="wa-dashboard-title">
      <div className="container wa-dashboard__container">
        <header className="wa-header">
          <div className="wa-header__intro">
            <span className="eyebrow">Worker Attendance &amp; Hours</span>
            <h1 id="wa-dashboard-title" className="wa-header__title">
              Good day, <em>{worker.name}.</em>
            </h1>
            <p className="wa-header__subtitle">
              {worker.role} • {worker.location} • ID {worker.id}
            </p>
          </div>

          <div className="wa-header__meta">
            <span className="tag tag--mint">{todayFormatted}</span>
          </div>
        </header>

        <div className="wa-kpi-grid" aria-label="Attendance summary metrics">
          <AttendanceStatCard
            label="Completed Today"
            value={`${dashboardMetrics.completedTodayHours} hrs`}
            subtext={`of ${dashboardMetrics.totalPlannedToday} hrs planned today`}
            icon={Clock4}
            accent="brand"
          />
          <AttendanceStatCard
            label="Weekly Progress"
            value={`${dashboardMetrics.weeklyCompletedHours} hrs`}
            subtext={`Target ${dashboardMetrics.weeklyPlannedHours} hrs this week`}
            icon={TrendingUp}
          />
          <AttendanceStatCard
            label="Attendance Rate"
            value={`${dashboardMetrics.attendanceRatePercent}%`}
            subtext="Verified across recent bookings"
            icon={CalendarCheck2}
          />
          <AttendanceStatCard
            label="On-Time Streak"
            value={`${dashboardMetrics.onTimeStreakDays} days`}
            subtext="Consecutive punctual check-ins"
            icon={Flame}
          />
        </div>

        <div className="wa-main-grid">
          <CheckInOutPanel
            shift={activeShift}
            siteConfirmed={siteConfirmed}
            onToggleSiteConfirmed={setSiteConfirmed}
            shiftNote={shiftNote}
            onChangeShiftNote={setShiftNote}
            feedback={feedback}
            timeline={shiftTimeline}
            onCheckIn={handleCheckIn}
            onToggleBreak={handleToggleBreak}
            onCheckOut={handleCheckOut}
          />

          <TodayShiftList
            shifts={shifts}
            selectedShiftId={selectedShiftId}
            onSelectShift={selectShift}
          />
        </div>
      </div>
    </section>
  );
}
