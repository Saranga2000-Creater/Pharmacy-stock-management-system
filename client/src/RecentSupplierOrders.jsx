import { useState } from 'react';
import './AnalyzeStates.css';
import './RecentSupplierOrders.css';

const FILTER_OPTIONS = [
  'All',
  'Awaiting delivery',
  'Delivery confirmed',
  'Unpaid',
];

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

function getPaymentClass(paymentStatus) {
  const normalized = (paymentStatus || '').toLowerCase();

  if (normalized === 'paid') {
    return 'is-paid';
  }
  if (normalized === 'unpaid') {
    return 'is-unpaid';
  }
  return 'is-default';
}

function filterOrders(orders, activeFilter) {
  if (activeFilter === 'All') {
    return orders;
  }
  if (activeFilter === 'Unpaid') {
    return orders.filter(
      (order) => (order.paymentStatus || '').toLowerCase() === 'unpaid'
    );
  }
  return orders.filter(
    (order) => (order.status || '').toLowerCase() === activeFilter.toLowerCase()
  );
}

function RecentSupplierOrders({
  title = 'Recent supplier orders',
  orders = [],
  showPaymentStatus = false,
  showFilters = false,
  loading = false,
  error = '',
  onRetry,
}) {
  const [activeFilter, setActiveFilter] = useState('All');
  const visibleOrders = showFilters
    ? filterOrders(orders, activeFilter)
    : orders;

  return (
    <article className="supplier-orders-card" aria-busy={loading}>
      <div className="supplier-orders-card__header">
        <h2 className="supplier-orders-card__title">{title}</h2>
      </div>

      {showFilters && !loading && !error && (
        <div
          className="supplier-orders-card__filters"
          role="group"
          aria-label="Filter supplier orders"
        >
          {FILTER_OPTIONS.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`supplier-orders-card__filter${
                activeFilter === filter ? ' is-active' : ''
              }`}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      )}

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
      ) : visibleOrders.length === 0 ? (
        <p className="analyze-card-empty">
          {showFilters && activeFilter !== 'All'
            ? 'No supplier orders match this filter.'
            : 'No recent supplier orders.'}
        </p>
      ) : (
        <ul className="supplier-orders-card__list">
          {visibleOrders.map((order) => (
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

              <div className="supplier-orders-card__statuses">
                <span
                  className={`supplier-orders-card__status ${getStatusClass(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>

                {showPaymentStatus && order.paymentStatus && (
                  <span
                    className={`supplier-orders-card__status ${getPaymentClass(
                      order.paymentStatus
                    )}`}
                  >
                    {order.paymentStatus}
                  </span>
                )}
              </div>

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
