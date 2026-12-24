import './StatCard.css';

function StatCard({ label, value, subtitle }) {
  return (
    <article className="stat-card">
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__value">{value}</p>
      {subtitle && <p className="stat-card__subtitle">{subtitle}</p>}
    </article>
  );
}

export default StatCard;
