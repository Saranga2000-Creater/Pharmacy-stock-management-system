import './LowStockWatchlist.css';

function LowStockWatchlist({
  title = 'Low-stock watchlist',
  subtitle = 'Ask an admin to review these low-stock items.',
  items = [],
}) {
  return (
    <article className="watchlist-card">
      <div className="watchlist-card__header">
        <h2 className="watchlist-card__title">{title}</h2>
        <p className="watchlist-card__subtitle">{subtitle}</p>
      </div>

      {items.length === 0 ? (
        <p className="watchlist-card__empty">No low-stock items right now.</p>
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
