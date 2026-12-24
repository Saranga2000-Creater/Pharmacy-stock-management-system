import './SalesBarChart.css';

const CHART_WIDTH = 680;
const CHART_HEIGHT = 270;
const PADDING = { top: 28, right: 20, bottom: 38, left: 42 };
const PLOT_WIDTH = CHART_WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = CHART_HEIGHT - PADDING.top - PADDING.bottom;
const Y_STEP_COUNT = 4;

function formatBarValue(value) {
  return `${(value / 1000).toFixed(2)}k`;
}

function formatAxisTick(value) {
  if (value === 0) return '0';
  const inThousands = value / 1000;
  return Number.isInteger(inThousands)
    ? `${inThousands}k`
    : `${inThousands.toFixed(1)}k`;
}

function getNiceAxisMax(maxValue) {
  if (maxValue <= 0) return 8000;
  const step = 2000;
  return Math.max(step * Y_STEP_COUNT, Math.ceil(maxValue / step) * step);
}

function SalesBarChart({
  title = 'Sales by day',
  subtitle = 'Revenue in rupees',
  rangeLabel = 'Last 7 days',
  data = [],
  onRangeClick,
}) {
  const maxRevenue = data.reduce(
    (max, item) => Math.max(max, Number(item.revenue) || 0),
    0
  );
  const axisMax = getNiceAxisMax(maxRevenue);
  const yTicks = Array.from(
    { length: Y_STEP_COUNT + 1 },
    (_, index) => (axisMax / Y_STEP_COUNT) * index
  );

  const slotWidth = data.length > 0 ? PLOT_WIDTH / data.length : PLOT_WIDTH;
  const barWidth = Math.min(48, slotWidth * 0.56);

  return (
    <article className="sales-chart-card">
      <div className="sales-chart-card__header">
        <div>
          <h2 className="sales-chart-card__title">{title}</h2>
          <p className="sales-chart-card__subtitle">{subtitle}</p>
        </div>

        <button
          type="button"
          className="sales-chart-card__range-button"
          onClick={onRangeClick}
        >
          <svg
            className="sales-chart-card__calendar-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 10h18" />
          </svg>
          <span>{rangeLabel}</span>
        </button>
      </div>

      {data.length === 0 ? (
        <p className="sales-chart-card__empty">No sales data available.</p>
      ) : (
        <div className="sales-chart-card__chart-wrap">
          <svg
            className="sales-chart-card__svg"
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            role="img"
            aria-label={`${title}: ${data
              .map(
                (item) =>
                  `${item.day} Rs. ${Number(item.revenue).toLocaleString()}`
              )
              .join(', ')}`}
          >
            {/* Horizontal gridlines and y-axis labels */}
            {yTicks.map((tick) => {
              const y = PADDING.top + PLOT_HEIGHT - (tick / axisMax) * PLOT_HEIGHT;

              return (
                <g key={tick}>
                  <line
                    x1={PADDING.left}
                    y1={y}
                    x2={CHART_WIDTH - PADDING.right}
                    y2={y}
                    className={
                      tick === 0
                        ? 'sales-chart-card__baseline'
                        : 'sales-chart-card__gridline'
                    }
                  />
                  <text
                    x={PADDING.left - 12}
                    y={y + 4}
                    textAnchor="end"
                    className="sales-chart-card__axis-label"
                  >
                    {formatAxisTick(tick)}
                  </text>
                </g>
              );
            })}

            {/* Bars, value labels, and x-axis day labels */}
            {data.map((item, index) => {
              const value = Number(item.revenue) || 0;
              const isPeak = value === maxRevenue && maxRevenue > 0;
              const barHeight = Math.max(0, (value / axisMax) * PLOT_HEIGHT);
              const centerX = PADDING.left + slotWidth * index + slotWidth / 2;
              const barX = centerX - barWidth / 2;
              const barY = PADDING.top + PLOT_HEIGHT - barHeight;
              const radius = Math.min(5, barHeight / 2);

              return (
                <g key={item.day} className="sales-chart-card__bar-group">
                  <title>
                    {`${item.day}: Rs. ${value.toLocaleString()}`}
                  </title>
                  <path
                    d={
                      barHeight > 0
                        ? `M ${barX} ${PADDING.top + PLOT_HEIGHT} V ${barY + radius} Q ${barX} ${barY} ${barX + radius} ${barY} H ${barX + barWidth - radius} Q ${barX + barWidth} ${barY} ${barX + barWidth} ${barY + radius} V ${PADDING.top + PLOT_HEIGHT} Z`
                        : ''
                    }
                    className={`sales-chart-card__bar${
                      isPeak ? ' is-peak' : ''
                    }`}
                  />
                  <text
                    x={centerX}
                    y={barY - 9}
                    textAnchor="middle"
                    className={`sales-chart-card__value-label${
                      isPeak ? ' is-peak' : ''
                    }`}
                  >
                    {formatBarValue(value)}
                  </text>
                  <text
                    x={centerX}
                    y={CHART_HEIGHT - 14}
                    textAnchor="middle"
                    className="sales-chart-card__day-label"
                  >
                    {item.day}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </article>
  );
}

export default SalesBarChart;
