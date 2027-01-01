import './ExpiryBadge.css';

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

function ExpiryBadge({ daysLeft }) {
  const { label, className } = getExpiryMeta(daysLeft);

  return <span className={`expiry-badge ${className}`}>{label}</span>;
}

export default ExpiryBadge;
