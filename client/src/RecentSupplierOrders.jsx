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
}) {
  return (
    <article className="supplier-orders-card">
      <div className="supplier-orders-card__header">
        <h2 className="supplier-orders-card__title">{title}</h2>
      </div>

      {orders.length === 0 ? (
        <p className="supplier-orders-card__empty">No recent supplier orders.</p>
      ) : (
        <ul className="supplier-orders-card__list">
          {orders.map((order) => (
            <li key={order.id} className="supplier-orders-card__row">
              <div className="supplier-orders-card__info">
                <span className="supplier-orders-card__number">
                  {order.orderNumber}
                </span>
                <span className="supplier-orders-card__separator" aria-hidden="true">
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
