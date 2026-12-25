import './AnalyzeStates.css';
import './RecentSupplierOrders.css';

function getStatusClass(status) {
  const normalized = (status || '').toLowerCase();

  if (normalized === 'delivery confirmed') {
    return 'is-confirmed';
  }
  if (normalized === 'awaiting delivery') {
    return 'is-awaiting';
  }
  return 'is-default';
}

function RecentSupplierOrders({
  title = 'Recent supplier orders',
  orders = [],
  loading = false,
  error = '',
  onRetry,
}) {
  return (
    <article className="supplier-orders-card" aria-busy={loading}>
      <div className="supplier-orders-card__header">
        <h2 className="supplier-orders-card__title">{title}</h2>
      </div>

      {loading ? (
        <ul
          className="supplier-orders-card__list"
          aria-label="Loading recent supplier orders"
        >
          {[0, 1].map((index) => (
            <li key={index} className="supplier-orders-card__row">
              <span className="analyze-skeleton supplier-orders-card__skeleton-info" />
              <span className="analyze-skeleton analyze-skeleton--pill supplier-orders-card__skeleton-status" />
              <span className="analyze-skeleton supplier-orders-card__skeleton-amount" />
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
      ) : orders.length === 0 ? (
        <p className="analyze-card-empty">No recent supplier orders.</p>
      ) : (
        <ul className="supplier-orders-card__list">
          {orders.map((order) => (
            <li key={order.id} className="supplier-orders-card__row">
              <div className="supplier-orders-card__info">
                <span className="supplier-orders-card__number">
                  {order.orderNumber}
                </span>
                <span
                  className="supplier-orders-card__separator"
                  aria-hidden="true"
                >
                  ·
                </span>
                <span className="supplier-orders-card__supplier">
                  {order.supplier}
                </span>
              </div>

              <span
                className={`supplier-orders-card__status ${getStatusClass(
                  order.status
                )}`}
              >
                {order.status}
              </span>

              <span className="supplier-orders-card__amount">
                {order.amount}
              </span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default RecentSupplierOrders;
