import './Analyze.css';
import StatCard from './StatCard.jsx';
import SalesBarChart from './SalesBarChart.jsx';
import LowStockWatchlist from './LowStockWatchlist.jsx';
import ExpiringSoon from './ExpiringSoon.jsx';
import RecentSupplierOrders from './RecentSupplierOrders.jsx';
import {
  analyzeStats,
  dailySalesData,
  lowStockItems,
  expiringBatches,
  recentSupplierOrders,
} from './analyzeMockData.js';

function Analyze() {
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

          <button type="button" className="analyze-export-button">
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

        <section
          className="analyze-stats-grid"
          aria-label="Performance summary"
        >
          {analyzeStats.map(({ id, label, value, subtitle }) => (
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
            rangeLabel="Last 7 days"
            data={dailySalesData}
          />
          <div className="analyze-side-column">
            <LowStockWatchlist
              title="Low-stock watchlist"
              subtitle="Ask an admin to review these low-stock items."
              items={lowStockItems}
            />
            <ExpiringSoon
              title="Expiring soon"
              caption="Sell these first."
              batches={expiringBatches}
              maxItems={5}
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
          />
        </section>
      </section>
    </main>
  );
}

export default Analyze;

