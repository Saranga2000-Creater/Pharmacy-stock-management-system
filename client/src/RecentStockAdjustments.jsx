import { Link } from 'react-router-dom';
import './AnalyzeStates.css';
import './RecentStockAdjustments.css';

function formatChange(change) {
  const numeric = Number(change) || 0;
  if (numeric > 0) return `+${numeric}`;
  return String(numeric);
}

function getChangeClass(change) {
  const numeric = Number(change) || 0;
  if (numeric > 0) return 'is-positive';
  if (numeric < 0) return 'is-negative';
  return 'is-neutral';
}

function RecentStockAdjustments({
  title = 'Recent stock adjustments',
  subtitle = 'Latest manual stock changes and corrections.',
  adjustments = [],
  maxItems = 6,
  actionLabel = 'View inventory',
  actionTo = '/admin/update',
  loading = false,
  error = '',
  onRetry,
}) {
  const visibleAdjustments = adjustments.slice(0, maxItems);

  return (
    <article className="stock-adjustments-card" aria-busy={loading}>
      <div className="stock-adjustments-card__header">
        <div>
          <h2 className="stock-adjustments-card__title">{title}</h2>
          <p className="stock-adjustments-card__subtitle">{subtitle}</p>
        </div>

        {actionLabel && actionTo && (
          <Link className="stock-adjustments-card__action" to={actionTo}>
            {actionLabel}
          </Link>
        )}
      </div>

      {loading ? (
        <div
          className="stock-adjustments-card__skeleton"
          aria-label="Loading recent stock adjustments"
        >
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="stock-adjustments-card__skeleton-row">
              <span className="analyze-skeleton stock-adjustments-card__skeleton-cell" />
              <span className="analyze-skeleton stock-adjustments-card__skeleton-cell" />
              <span className="analyze-skeleton analyze-skeleton--pill stock-adjustments-card__skeleton-pill" />
              <span className="analyze-skeleton stock-adjustments-card__skeleton-cell" />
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
      ) : visibleAdjustments.length === 0 ? (
        <p className="analyze-card-empty">No recent stock adjustments.</p>
      ) : (
        <div className="stock-adjustments-card__table-wrap">
          <table className="stock-adjustments-card__table">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Medicine &amp; SKU</th>
                <th scope="col" className="is-numeric">
                  Change
                </th>
                <th scope="col">Reason</th>
                <th scope="col">Admin</th>
              </tr>
            </thead>
            <tbody>
              {visibleAdjustments.map((adjustment) => (
                <tr key={adjustment.id}>
                  <td className="stock-adjustments-card__date">
                    {adjustment.date}
                  </td>
                  <td>
                    <div className="stock-adjustments-card__medicine-cell">
                      <span className="stock-adjustments-card__medicine">
                        {adjustment.medicineName}
                      </span>
                      <span className="stock-adjustments-card__sku">
                        {adjustment.sku}
                      </span>
                    </div>
                  </td>
                  <td className="is-numeric">
                    <span
                      className={`stock-adjustments-card__change ${getChangeClass(
                        adjustment.change
                      )}`}
                    >
                      {formatChange(adjustment.change)}
                    </span>
                  </td>
                  <td className="stock-adjustments-card__reason">
                    {adjustment.reason}
                  </td>
                  <td className="stock-adjustments-card__admin">
                    {adjustment.adminName}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}

export default RecentStockAdjustments;
