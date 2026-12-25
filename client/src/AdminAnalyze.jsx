import { useState } from 'react';
import './Analyze.css';
import './SalesBarChart.css';
import './AdminAnalyze.css';
import StatCard from './StatCard.jsx';
import SalesBarChart from './SalesBarChart.jsx';
import {
  getAdminAnalyzeStats,
  getAdminRevenueVsCost,
} from './adminAnalyzeMockData.js';

const RANGE_OPTIONS = [7, 14, 30];

function AdminAnalyze() {
  const [selectedDays, setSelectedDays] = useState(7);
  const stats = getAdminAnalyzeStats(selectedDays);
  const revenueVsCostData = getAdminRevenueVsCost(selectedDays);

  function handleDaysChange(event) {
    setSelectedDays(Number(event.target.value));
  }

  return (
    <main className="analyze-page">
      <header className="analyze-topbar">
        <div className="analyze-breadcrumb">
          <strong>Operations</strong>
          <span aria-hidden="true">/</span>
          <span>Analyze</span>
        </div>

        <div className="analyze-cashier-profile">
          <span aria-hidden="true">A</span>
          Admin
        </div>
      </header>

      <section className="analyze-content" aria-label="Admin analyze content">
        <div className="analyze-heading">
          <div>
            <span className="analyze-eyebrow">REPORTING</span>
            <h1>Analyze performance</h1>
            <p>
              Track sales, monitor inventory, and review purchasing activity.
            </p>
          </div>

          <div className="admin-analyze-actions">
            <label className="sales-chart-card__range-control">
              <svg
                className="sales-chart-card__calendar-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </svg>
              <select
                className="sales-chart-card__range-select"
                aria-label="Select date range"
                value={selectedDays}
                onChange={handleDaysChange}
              >
                {RANGE_OPTIONS.map((days) => (
                  <option key={days} value={days}>
                    Last {days} days
                  </option>
                ))}
              </select>
              <svg
                className="sales-chart-card__chevron-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </label>

            <button type="button" className="analyze-export-button" disabled>
              <svg
                className="analyze-export-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 4v11m0 0-4-4m4 4 4-4" />
                <path d="M5 19h14" />
              </svg>
              <span>Export report</span>
            </button>
          </div>
        </div>

        <section
          className="admin-analyze-stats-grid"
          aria-label="Admin performance summary"
        >
          {stats.map(({ id, label, value, subtitle, tone }) => (
            <StatCard
              key={id}
              label={label}
              value={value}
              subtitle={subtitle}
              tone={tone}
            />
          ))}
        </section>

        <section
          className="admin-analyze-chart-section"
          aria-label="Revenue versus cost"
        >
          <SalesBarChart
            title="Revenue vs cost"
            subtitle="Cost is based on supplier unit cost"
            data={revenueVsCostData}
            primaryKey="revenue"
            primaryLabel="Revenue"
            secondaryKey="cost"
            secondaryLabel="Cost"
            showRangeSelect={false}
          />
        </section>
      </section>
    </main>
  );
}

export default AdminAnalyze;
