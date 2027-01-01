import './AnalyzeStates.css';
import './ExpiringSoon.css';
import ExpiryBadge from './ExpiryBadge.jsx';

function ExpiringSoon({
  title = 'Expiring soon',
  caption = 'Sell these first.',
  batches = [],
  maxItems = 5,
  loading = false,
  error = '',
  onRetry,
}) {
  const visibleBatches = batches.slice(0, maxItems);

  return (
    <article className="expiring-card" aria-busy={loading}>
      <div className="expiring-card__header">
        <h2 className="expiring-card__title">{title}</h2>
        <p className="expiring-card__subtitle">{caption}</p>
      </div>

      {loading ? (
        <ul className="expiring-card__list" aria-label="Loading expiring batches">
          {[0, 1, 2, 3, 4].map((index) => (
            <li key={index} className="expiring-card__row">
              <div className="expiring-card__info expiring-card__skeleton-info">
                <span className="analyze-skeleton expiring-card__skeleton-name" />
                <span className="analyze-skeleton expiring-card__skeleton-batch" />
              </div>
              <span className="analyze-skeleton analyze-skeleton--pill expiring-card__skeleton-badge" />
            </li>
          ))}
        </ul>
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
      ) : visibleBatches.length === 0 ? (
        <p className="analyze-card-empty">No batches expiring soon</p>
      ) : (
        <ul className="expiring-card__list">
          {visibleBatches.map((batch) => (
            <li key={batch.id} className="expiring-card__row">
              <div className="expiring-card__info">
                <span className="expiring-card__name">
                  {batch.medicineName}
                </span>
                <span className="expiring-card__batch">
                  Batch {batch.batchNumber}
                </span>
              </div>

              <ExpiryBadge daysLeft={batch.daysLeft} />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default ExpiringSoon;
