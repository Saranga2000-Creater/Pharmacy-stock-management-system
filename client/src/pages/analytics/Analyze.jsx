import { useEffect, useState } from 'react';
import '../../components/analytics/AnalyzeStates.css';
import './Analyze.css';
import StatCard from '../../components/analytics/StatCard.jsx';
import SalesBarChart from '../../components/analytics/SalesBarChart.jsx';
import LowStockWatchlist from '../../components/analytics/LowStockWatchlist.jsx';
import ExpiringSoon from '../../components/analytics/ExpiringSoon.jsx';
import RecentSupplierOrders from '../../components/analytics/RecentSupplierOrders.jsx';
import { fetchCashierReport } from '../../features/analytics/analyzeApi.js';
import { downloadAnalyzeReportCsv } from '../../features/analytics/exportAnalyzeCsv.js';

const SKELETON_STAT_IDS = ['stat-1', 'stat-2', 'stat-3', 'stat-4'];
const MAX_EXPIRING_ITEMS = 5;

function Analyze() {
  const [selectedDays, setSelectedDays] = useState(7);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadReport() {
      try {
        const data = await fetchCashierReport(selectedDays);
        if (isActive) {
          setReport(data);
          setError('');
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || 'Unable to load analytics data.');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadReport();

    return () => {
      isActive = false;
    };
  }, [selectedDays, reloadKey]);

  function handleDaysChange(days) {
    setSelectedDays(days);
    setLoading(true);
    setError('');
  }

  function handleRetry() {
    setLoading(true);
    setError('');
    setReloadKey((previous) => previous + 1);
  }

  function handleExportReport() {
    if (!report) return;
    downloadAnalyzeReportCsv(report, MAX_EXPIRING_ITEMS);
  }

  const stats = report?.stats ?? [];
  const dailySales = report?.dailySales ?? [];
  const lowStockItems = report?.lowStockItems ?? [];
  const expiringBatches = report?.expiringBatches ?? [];
  const recentSupplierOrders = report?.recentSupplierOrders ?? [];

  const isReportEmpty =
    !loading &&
    !error &&
    report !== null &&
    stats.length === 0 &&
    dailySales.length === 0 &&
    lowStockItems.length === 0 &&
    expiringBatches.length === 0 &&
    recentSupplierOrders.length === 0;

  return (
    <main className="analyze-page">
      <header className="analyze-topbar">
        <div className="analyze-breadcrumb">
          <strong>Operations</strong>
          <span aria-hidden="true">/</span>
          <span>Analyze</span>
        </div>

        <div className="analyze-cashier-profile">
          <span aria-hidden="true">C</span>
          Cashier
        </div>
      </header>

      <section className="analyze-content" aria-label="Analyze content">
        <div className="analyze-heading">
          <div>
            <span className="analyze-eyebrow">REPORTING</span>
            <h1>Analyze performance</h1>
            <p>
              Track sales, monitor inventory, and review purchasing activity.
            </p>
          </div>

          <button
            type="button"
            className="analyze-export-button"
            onClick={handleExportReport}
            disabled={loading || Boolean(error) || !report || isReportEmpty}
          >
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

        {error && (
          <div className="analyze-page-banner analyze-page-banner--error" role="alert">
            <p>{error}</p>
            <button
              type="button"
              className="analyze-card-retry-button"
              onClick={handleRetry}
            >
              Retry
            </button>
          </div>
        )}

        {isReportEmpty ? (
          <section className="analyze-page-empty" aria-label="No analytics data">
            <h2>No analytics data yet</h2>
            <p>
              Sales, inventory alerts, and supplier orders will appear here once
              activity is recorded for the last {selectedDays} days.
            </p>
            <button
              type="button"
              className="analyze-card-retry-button"
              onClick={handleRetry}
            >
              Retry
            </button>
          </section>
        ) : (
          <>
            <section
              className="analyze-stats-grid"
              aria-label="Performance summary"
            >
              {loading
                ? SKELETON_STAT_IDS.map((id) => (
                    <StatCard key={id} loading />
                  ))
                : error
                  ? SKELETON_STAT_IDS.map((id) => (
                      <StatCard
                        key={id}
                        error="Failed to load"
                        onRetry={handleRetry}
                      />
                    ))
                  : stats.length === 0
                    ? [
                        <StatCard
                          key="empty-stat"
                          label="Summary"
                          value={null}
                          subtitle={`Last ${selectedDays} days`}
                        />,
                      ]
                    : stats.map(({ id, label, value, subtitle }) => (
                        <StatCard
                          key={id}
                          label={label}
                          value={value}
                          subtitle={subtitle}
                        />
                      ))}
            </section>

            <section
              className="analyze-charts-section"
              aria-label="Sales analytics and inventory alerts"
            >
              <SalesBarChart
                title="Sales by day"
                subtitle="Revenue in rupees"
                selectedDays={selectedDays}
                onDaysChange={handleDaysChange}
                data={dailySales}
                loading={loading}
                error={error}
                onRetry={handleRetry}
              />
              <div className="analyze-side-column">
                <LowStockWatchlist
                  title="Low-stock watchlist"
                  subtitle="Ask an admin to review these low-stock items."
                  items={lowStockItems}
                  loading={loading}
                  error={error}
                  onRetry={handleRetry}
                />
                <ExpiringSoon
                  title="Expiring soon"
                  caption="Sell these first."
                  batches={expiringBatches}
                  maxItems={MAX_EXPIRING_ITEMS}
                  loading={loading}
                  error={error}
                  onRetry={handleRetry}
                />
              </div>
            </section>

            <section
              className="analyze-orders-section"
              aria-label="Recent supplier orders"
            >
              <RecentSupplierOrders
                title="Recent supplier orders"
                orders={recentSupplierOrders}
                loading={loading}
                error={error}
                onRetry={handleRetry}
              />
            </section>
          </>
        )}
      </section>
    </main>
  );
}

export default Analyze;
