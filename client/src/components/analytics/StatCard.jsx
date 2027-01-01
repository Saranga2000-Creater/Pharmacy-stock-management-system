import './AnalyzeStates.css';
import './StatCard.css';

function StatCard({
  label,
  value,
  subtitle,
  tone = 'default',
  loading = false,
  error = '',
  onRetry,
}) {
  if (loading) {
    return (
      <article className="stat-card" aria-busy="true" aria-label="Loading metric">
        <span className="analyze-skeleton stat-card__skeleton-label" />
        <span className="analyze-skeleton stat-card__skeleton-value" />
        <span className="analyze-skeleton stat-card__skeleton-subtitle" />
      </article>
    );
  }

  if (error) {
    return (
      <article className="stat-card stat-card--state">
        {label && <p className="stat-card__label">{label}</p>}
        <div className="analyze-card-error stat-card__error" role="alert">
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
      </article>
    );
  }

  const isEmpty = value === null || value === undefined || value === '';

  return (
    <article className="stat-card">
      <p className="stat-card__label">{label}</p>
      {isEmpty ? (
        <p className="stat-card__empty">No data</p>
      ) : (
        <p
          className={`stat-card__value${
            tone === 'positive'
              ? ' stat-card__value--positive'
              : tone === 'negative'
                ? ' stat-card__value--negative'
                : ''
          }`}
        >
          {value}
        </p>
      )}
      {subtitle && <p className="stat-card__subtitle">{subtitle}</p>}
    </article>
  );
}

export default StatCard;
