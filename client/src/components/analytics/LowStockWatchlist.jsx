import { Link } from 'react-router-dom';
import './AnalyzeStates.css';
import './LowStockWatchlist.css';

function LowStockWatchlist({
  title = 'Low-stock watchlist',
  subtitle = 'Ask an admin to review these low-stock items.',
  items = [],
  actionLabel = '',
  actionTo = '',
  loading = false,
  error = '',
  onRetry,
}) {
  return (
    <article className="watchlist-card" aria-busy={loading}>
      <div className="watchlist-card__header">
        <div>
          <h2 className="watchlist-card__title">{title}</h2>
          <p className="watchlist-card__subtitle">{subtitle}</p>
        </div>

        {actionLabel && actionTo && (
          <Link className="watchlist-card__action" to={actionTo}>
            {actionLabel}
          </Link>
        )}
      </div>

      {loading ? (
        <ul className="watchlist-card__list" aria-label="Loading low-stock items">
          {[0, 1, 2].map((index) => (
            <li key={index} className="watchlist-card__row">
              <span className="analyze-skeleton watchlist-card__skeleton-name" />
              <span className="analyze-skeleton analyze-skeleton--pill watchlist-card__skeleton-badge" />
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
      ) : items.length === 0 ? (
        <p className="analyze-card-empty">No low-stock items right now.</p>
      ) : (
        <ul className="watchlist-card__list">
          {items.map((item) => (
            <li key={item.id} className="watchlist-card__row">
              <span className="watchlist-card__name">{item.name}</span>
              <span className="watchlist-card__badge">
                {item.quantityLeft} left
              </span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default LowStockWatchlist;
