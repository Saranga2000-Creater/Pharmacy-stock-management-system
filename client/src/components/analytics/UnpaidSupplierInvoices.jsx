import { useMemo } from 'react';
import './AnalyzeStates.css';
import './UnpaidSupplierInvoices.css';

function formatLkr(amount) {
  return `LKR ${(Number(amount) || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function getAgeBadgeMeta(daysSinceReceived) {
  const days = Number(daysSinceReceived) || 0;
  const label = `${days} ${days === 1 ? 'day' : 'days'}`;

  if (days > 30) {
    return { label, className: 'is-overdue' };
  }
  if (days > 14) {
    return { label, className: 'is-warning' };
  }
  return { label, className: 'is-normal' };
}

function UnpaidSupplierInvoices({
  title = 'Unpaid supplier invoices',
  subtitle = 'Outstanding supplier balances awaiting payment.',
  invoices = [],
  loading = false,
  error = '',
  onRetry,
}) {
  const totalUnpaid = useMemo(() => {
    return invoices.reduce(
      (sum, invoice) => sum + (Number(invoice.amount) || 0),
      0
    );
  }, [invoices]);

  return (
    <article className="unpaid-invoices-card" aria-busy={loading}>
      <div className="unpaid-invoices-card__header">
        <div>
          <h2 className="unpaid-invoices-card__title">{title}</h2>
          <p className="unpaid-invoices-card__subtitle">{subtitle}</p>
        </div>
      </div>

      {!loading && !error && (
        <div className="unpaid-invoices-card__summary">
          <span className="unpaid-invoices-card__summary-label">
            Total unpaid
          </span>
          <strong className="unpaid-invoices-card__summary-value">
            {formatLkr(totalUnpaid)}
          </strong>
          <span className="unpaid-invoices-card__summary-count">
            {invoices.length} {invoices.length === 1 ? 'invoice' : 'invoices'}
          </span>
        </div>
      )}

      {loading ? (
        <div
          className="unpaid-invoices-card__skeleton"
          aria-label="Loading unpaid supplier invoices"
        >
          {[0, 1, 2].map((index) => (
            <div key={index} className="unpaid-invoices-card__skeleton-row">
              <span className="analyze-skeleton unpaid-invoices-card__skeleton-cell" />
              <span className="analyze-skeleton unpaid-invoices-card__skeleton-cell" />
              <span className="analyze-skeleton unpaid-invoices-card__skeleton-cell" />
              <span className="analyze-skeleton analyze-skeleton--pill unpaid-invoices-card__skeleton-badge" />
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
      ) : invoices.length === 0 ? (
        <p className="analyze-card-empty">All invoices are paid</p>
      ) : (
        <div className="unpaid-invoices-card__table-wrap">
          <table className="unpaid-invoices-card__table">
            <thead>
              <tr>
                <th scope="col">Invoice</th>
                <th scope="col">Supplier</th>
                <th scope="col" className="is-numeric">
                  Amount (LKR)
                </th>
                <th scope="col">Received date</th>
                <th scope="col" className="is-numeric">
                  Days since received
                </th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => {
                const { label, className } = getAgeBadgeMeta(
                  invoice.daysSinceReceived
                );

                return (
                  <tr key={invoice.id}>
                    <td className="unpaid-invoices-card__number">
                      {invoice.invoiceNumber}
                    </td>
                    <td className="unpaid-invoices-card__supplier">
                      {invoice.supplier}
                    </td>
                    <td className="is-numeric unpaid-invoices-card__amount">
                      {formatLkr(invoice.amount)}
                    </td>
                    <td className="unpaid-invoices-card__date">
                      {invoice.receivedDate}
                    </td>
                    <td className="is-numeric">
                      <span
                        className={`unpaid-invoices-card__badge ${className}`}
                      >
                        {label}
                      </span>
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

export default UnpaidSupplierInvoices;
