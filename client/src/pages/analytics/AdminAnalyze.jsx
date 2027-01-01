import { useEffect, useState } from 'react';
import '../../components/analytics/AnalyzeStates.css';
import './Analyze.css';
import '../../components/analytics/SalesBarChart.css';
import './AdminAnalyze.css';
import StatCard from '../../components/analytics/StatCard.jsx';
import SalesBarChart from '../../components/analytics/SalesBarChart.jsx';
import SalesByCashier from '../../components/analytics/SalesByCashier.jsx';
import LowStockWatchlist from '../../components/analytics/LowStockWatchlist.jsx';
import RecentSupplierOrders from '../../components/analytics/RecentSupplierOrders.jsx';
import ExpiryTracker from '../../components/analytics/ExpiryTracker.jsx';
import RecentStockAdjustments from '../../components/analytics/RecentStockAdjustments.jsx';
import UnpaidSupplierInvoices from '../../components/analytics/UnpaidSupplierInvoices.jsx';
import { fetchAdminReport } from '../../features/analytics/analyzeApi.js';
import { downloadAdminAnalyzeReportCsv } from '../../features/analytics/exportAnalyzeCsv.js';

const RANGE_OPTIONS = [7, 14, 30];
const SKELETON_STAT_IDS = [
  'stat-1',
  'stat-2',
  'stat-3',
  'stat-4',
  'stat-5',
  'stat-6',
];
const MAX_ADJUSTMENTS = 6;

function AdminAnalyze() {
  const [selectedDays, setSelectedDays] = useState(7);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadReport() {
      try {
        const data = await fetchAdminReport(selectedDays);
        if (isActive) {
          setReport(data);
          setError('');
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || 'Unable to load admin analytics data.');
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

  function handleDaysChange(event) {
    setSelectedDays(Number(event.target.value));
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
    downloadAdminAnalyzeReportCsv(report, MAX_ADJUSTMENTS);
  }

  const stats = report?.stats ?? [];
  const revenueVsCost = report?.revenueVsCost ?? [];
  const salesByCashier = report?.salesByCashier ?? [];
  const lowStockItems = report?.lowStockItems ?? [];
  const recentSupplierOrders = report?.recentSupplierOrders ?? [];
  const expiryBatches = report?.expiryBatches ?? [];
  const stockAdjustments = report?.stockAdjustments ?? [];
  const unpaidInvoices = report?.unpaidInvoices ?? [];

  const isReportEmpty =
    !loading &&
    !error &&
    report !== null &&
    stats.length === 0 &&
    revenueVsCost.length === 0 &&
    salesByCashier.length === 0 &&
    lowStockItems.length === 0 &&
    recentSupplierOrders.length === 0 &&
    expiryBatches.length === 0 &&
    stockAdjustments.length === 0 &&
    unpaidInvoices.length === 0;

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
        </div>

        {error && (
          <div
            className="analyze-page-banner analyze-page-banner--error"
            role="alert"
          >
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
          <section
            className="analyze-page-empty"
            aria-label="No admin analytics data"
          >
            <h2>No analytics data yet</h2>
            <p>
              Sales, profitability, inventory alerts, and supplier activity will
              appear here once records are available for the last {selectedDays}{' '}
              days.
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
              className="admin-analyze-stats-grid"
              aria-label="Admin performance summary"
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
                    : stats.map(({ id, label, value, subtitle, tone }) => (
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
                data={revenueVsCost}
                primaryKey="revenue"
                primaryLabel="Revenue"
                secondaryKey="cost"
                secondaryLabel="Cost"
                showRangeSelect={false}
                loading={loading}
                error={error}
                onRetry={handleRetry}
              />
            </section>

            <section
              className="admin-analyze-paired-grid"
              aria-label="Cashier performance and low-stock watchlist"
            >
              <SalesByCashier
                title="Sales by cashier"
                cashiers={salesByCashier}
                loading={loading}
                error={error}
                onRetry={handleRetry}
              />

              <LowStockWatchlist
                title="Low-stock watchlist"
                subtitle="Items at or below their reorder level."
                items={lowStockItems}
                actionLabel="Review inventory"
                actionTo="/admin/update"
                loading={loading}
                error={error}
                onRetry={handleRetry}
              />
            </section>

            <section
              className="admin-analyze-section"
              aria-label="Expiry tracker"
            >
              <ExpiryTracker
                title="Expiry tracker"
                batches={expiryBatches}
                loading={loading}
                error={error}
                onRetry={handleRetry}
              />
            </section>

            <section
              className="admin-analyze-section"
              aria-label="Recent supplier orders"
            >
              <RecentSupplierOrders
                title="Recent supplier orders"
                orders={recentSupplierOrders}
                showPaymentStatus
                showFilters
                loading={loading}
                error={error}
                onRetry={handleRetry}
              />
            </section>

            <section
              className="admin-analyze-section"
              aria-label="Unpaid supplier invoices"
            >
              <UnpaidSupplierInvoices
                title="Unpaid supplier invoices"
                invoices={unpaidInvoices}
                loading={loading}
                error={error}
                onRetry={handleRetry}
              />
            </section>

            <section
              className="admin-analyze-section"
              aria-label="Recent stock adjustments"
            >
              <RecentStockAdjustments
                title="Recent stock adjustments"
                adjustments={stockAdjustments}
                maxItems={MAX_ADJUSTMENTS}
                actionLabel="View inventory"
                actionTo="/admin/update"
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

export default AdminAnalyze;
