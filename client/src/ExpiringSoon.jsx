import './ExpiringSoon.css';

function getExpiryMeta(daysLeft) {
  if (daysLeft < 0) {
    const overdueDays = Math.abs(daysLeft);
    return {
      label: `Expired ${overdueDays} ${overdueDays === 1 ? 'day' : 'days'} ago`,
      className: 'is-expired',
    };
  }

  if (daysLeft === 0) {
    return {
      label: 'Expires today',
      className: 'is-urgent',
    };
  }

  if (daysLeft <= 30) {
    return {
      label: `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left`,
      className: 'is-urgent',
    };
  }

  if (daysLeft <= 60) {
    return {
      label: `${daysLeft} days left`,
      className: 'is-warning',
    };
  }

  return {
    label: `${daysLeft} days left`,
    className: 'is-upcoming',
  };
}

function ExpiringSoon({
  title = 'Expiring soon',
  caption = 'Sell these first.',
  batches = [],
  maxItems = 5,
}) {
  const visibleBatches = batches.slice(0, maxItems);

  return (
    <article className="expiring-card">
      <div className="expiring-card__header">
        <h2 className="expiring-card__title">{title}</h2>
        <p className="expiring-card__subtitle">{caption}</p>
      </div>

      {visibleBatches.length === 0 ? (
        <p className="expiring-card__empty">No batches expiring soon.</p>
      ) : (
        <ul className="expiring-card__list">
          {visibleBatches.map((batch) => {
            const { label, className } = getExpiryMeta(batch.daysLeft);

            return (
              <li key={batch.id} className="expiring-card__row">
                <div className="expiring-card__info">
                  <span className="expiring-card__name">
                    {batch.medicineName}
                  </span>
                  <span className="expiring-card__batch">
                    Batch {batch.batchNumber}
                  </span>
                </div>

                <span className={`expiring-card__badge ${className}`}>
                  {label}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
}

export default ExpiringSoon;
