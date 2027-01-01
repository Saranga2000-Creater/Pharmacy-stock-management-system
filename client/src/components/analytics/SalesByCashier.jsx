import './AnalyzeStates.css';
import './SalesByCashier.css';

function formatRupees(amount) {
  return `Rs. ${(Number(amount) || 0).toLocaleString('en-US')}`;
}

function SalesByCashier({
  title = 'Sales by cashier',
  subtitle = 'Share of total revenue for the selected period.',
  cashiers = [],
  loading = false,
  error = '',
  onRetry,
}) {
  const totalRevenue = cashiers.reduce(
    (sum, cashier) => sum + (Number(cashier.revenue) || 0),
    0
  );

  return (
    <article className="cashier-sales-card" aria-busy={loading}>
      <div className="cashier-sales-card__header">
        <h2 className="cashier-sales-card__title">{title}</h2>
        <p className="cashier-sales-card__subtitle">{subtitle}</p>
      </div>

      {loading ? (
        <div
          className="cashier-sales-card__skeleton"
          aria-label="Loading cashier sales"
        >
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="cashier-sales-card__skeleton-row">
              <span className="analyze-skeleton cashier-sales-card__skeleton-name" />
              <span className="analyze-skeleton cashier-sales-card__skeleton-num" />
              <span className="analyze-skeleton cashier-sales-card__skeleton-num" />
              <span className="analyze-skeleton cashier-sales-card__skeleton-bar" />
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
      ) : cashiers.length === 0 ? (
        <p className="analyze-card-empty">No cashier sales for this period.</p>
      ) : (
        <div className="cashier-sales-card__table-wrap">
          <table className="cashier-sales-card__table">
            <thead>
              <tr>
                <th scope="col">Cashier</th>
                <th scope="col" className="is-numeric">
                  Sales
                </th>
                <th scope="col" className="is-numeric">
                  Revenue
                </th>
                <th scope="col" className="cashier-sales-card__share-col">
                  Share of revenue
                </th>
              </tr>
            </thead>
            <tbody>
              {cashiers.map((cashier) => {
                const revenue = Number(cashier.revenue) || 0;
                const share =
                  totalRevenue > 0 ? (revenue / totalRevenue) * 100 : 0;
                const roundedShare = Math.round(share);

                return (
                  <tr key={cashier.id}>
                    <td className="cashier-sales-card__name">
                      {cashier.name}
                    </td>
                    <td className="is-numeric">{cashier.salesCount}</td>
                    <td className="is-numeric cashier-sales-card__revenue">
                      {formatRupees(revenue)}
                    </td>
                    <td className="cashier-sales-card__share-cell">
                      <div className="cashier-sales-card__share">
                        <div
                          className="cashier-sales-card__track"
                          role="progressbar"
                          aria-label={`${cashier.name} share of total revenue`}
                          aria-valuenow={roundedShare}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className="cashier-sales-card__fill"
                            style={{ width: `${Math.min(100, Math.max(0, share))}%` }}
                          />
                        </div>
                        <span className="cashier-sales-card__percent">
                          {roundedShare}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}

export default SalesByCashier;
