import { useMemo, useState } from 'react';
import './AnalyzeStates.css';
import './ExpiryTracker.css';
import ExpiryBadge from './ExpiryBadge.jsx';

const RANGE_TABS = [
  { id: 'expired', label: 'Expired' },
  { id: '30', label: '30 days' },
  { id: '60', label: '60 days' },
  { id: '90', label: '90 days' },
];

function formatLkr(amount) {
  return `LKR ${(Number(amount) || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function matchesTab(batch, activeTab) {
  const daysLeft = Number(batch.daysLeft);
  if (activeTab === 'expired') {
    return daysLeft < 0;
  }
  const maxDays = Number(activeTab);
  return daysLeft >= 0 && daysLeft <= maxDays;
}

function ExpiryTracker({
  title = 'Expiry tracker',
  subtitle = 'Monitor expiring batches and supplier stock value at risk.',
  batches = [],
  loading = false,
  error = '',
  onRetry,
}) {
  const [activeTab, setActiveTab] = useState('30');

  const filteredBatches = useMemo(() => {
    return batches
      .filter((batch) => matchesTab(batch, activeTab))
      .sort((a, b) => Number(a.daysLeft) - Number(b.daysLeft));
  }, [batches, activeTab]);

  const totalValueAtRisk = useMemo(() => {
    return filteredBatches.reduce((sum, batch) => {
      const qty = Number(batch.receivedQuantity) || 0;
      const cost = Number(batch.supplierUnitCost) || 0;
      return sum + qty * cost;
    }, 0);
  }, [filteredBatches]);

  return (
    <article className="expiry-tracker-card" aria-busy={loading}>
      <div className="expiry-tracker-card__header">
        <div>
          <h2 className="expiry-tracker-card__title">{title}</h2>
          <p className="expiry-tracker-card__subtitle">{subtitle}</p>
        </div>

        <div
          className="expiry-tracker-card__tabs"
          role="tablist"
          aria-label="Filter batches by expiry range"
        >
          {RANGE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`expiry-tracker-card__tab${
                activeTab === tab.id ? ' is-active' : ''
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {!loading && !error && (
        <div className="expiry-tracker-card__summary">
          <span className="expiry-tracker-card__summary-label">
            Total value at risk
          </span>
          <strong className="expiry-tracker-card__summary-value">
            {formatLkr(totalValueAtRisk)}
          </strong>
          <span className="expiry-tracker-card__summary-count">
            {filteredBatches.length}{' '}
            {filteredBatches.length === 1 ? 'batch' : 'batches'}
          </span>
        </div>
      )}

      {loading ? (
        <div
          className="expiry-tracker-card__skeleton"
          aria-label="Loading expiry tracker"
        >
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="expiry-tracker-card__skeleton-row">
              <span className="analyze-skeleton expiry-tracker-card__skeleton-cell" />
              <span className="analyze-skeleton expiry-tracker-card__skeleton-cell" />
              <span className="analyze-skeleton analyze-skeleton--pill expiry-tracker-card__skeleton-badge" />
              <span className="analyze-skeleton expiry-tracker-card__skeleton-cell" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="analyze-card-error" role="alert">
          <p className="analyze-card-error__message">{error}</p>
          {onRetry && (
            <button
              type="button"
              className="analyze-card-retry-button"
              onClick={onRetry}
            >
              Retry
            </button>
          )}
        </div>
      ) : filteredBatches.length === 0 ? (
        <p className="analyze-card-empty">
          No batches found for this expiry range.
        </p>
      ) : (
        <div className="expiry-tracker-card__table-wrap">
          <table className="expiry-tracker-card__table">
            <thead>
              <tr>
                <th scope="col">Medicine</th>
                <th scope="col">Batch number</th>
                <th scope="col">Expiry date</th>
                <th scope="col">Days left</th>
                <th scope="col" className="is-numeric">
                  Received qty
                </th>
                <th scope="col" className="is-numeric">
                  Unit cost (LKR)
                </th>
                <th scope="col" className="is-numeric">
                  Value at risk
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredBatches.map((batch) => {
                const qty = Number(batch.receivedQuantity) || 0;
                const unitCost = Number(batch.supplierUnitCost) || 0;
                const valueAtRisk = qty * unitCost;

                return (
                  <tr key={batch.id}>
                    <td className="expiry-tracker-card__medicine">
                      {batch.medicineName}
                    </td>
                    <td className="expiry-tracker-card__batch">
                      {batch.batchNumber}
                    </td>
                    <td className="expiry-tracker-card__date">
                      {batch.expiryDate}
                    </td>
                    <td>
                      <ExpiryBadge daysLeft={batch.daysLeft} />
                    </td>
                    <td className="is-numeric">{qty}</td>
                    <td className="is-numeric">{formatLkr(unitCost)}</td>
                    <td className="is-numeric expiry-tracker-card__risk">
                      {formatLkr(valueAtRisk)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}

export default ExpiryTracker;
