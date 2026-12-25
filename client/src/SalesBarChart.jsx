import { useEffect, useRef, useState } from 'react';
import './AnalyzeStates.css';
import './SalesBarChart.css';

const DEFAULT_WIDTH = 680;
const DEFAULT_HEIGHT = 320;
const Y_STEP_COUNT = 4;
const DEFAULT_RANGE_OPTIONS = [7, 14, 30];
const SKELETON_BAR_HEIGHTS = [42, 68, 36, 76, 62, 88, 72];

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
  selectedDays = 7,
  rangeOptions = DEFAULT_RANGE_OPTIONS,
  onDaysChange,
  data = [],
  loading = false,
  error = '',
  onRetry,
}) {
  const chartWrapRef = useRef(null);
  const [chartSize, setChartSize] = useState({
    width: DEFAULT_WIDTH,
    height: DEFAULT_HEIGHT,
  });

  useEffect(() => {
    const container = chartWrapRef.current;
    if (!container || typeof ResizeObserver === 'undefined') {
      return undefined;
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      const nextWidth = Math.round(entry.contentRect.width);
      const nextHeight = Math.round(entry.contentRect.height);

      if (nextWidth > 0 && nextHeight > 0) {
        setChartSize((previous) =>
          previous.width === nextWidth && previous.height === nextHeight
            ? previous
            : { width: nextWidth, height: nextHeight }
        );
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [loading, error, data.length]);

  const minChartWidth = Math.max(520, data.length * 46);
  const chartWidth = Math.max(minChartWidth, chartSize.width);
  const chartHeight = Math.max(200, chartSize.height);
  const padding = {
    top: 28,
    right: 18,
    bottom: 32,
    left: 42,
  };
  const plotWidth = Math.max(120, chartWidth - padding.left - padding.right);
  const plotHeight = Math.max(100, chartHeight - padding.top - padding.bottom);

  const maxRevenue = data.reduce(
    (max, item) => Math.max(max, Number(item.revenue) || 0),
    0
  );
  const axisMax = getNiceAxisMax(maxRevenue);
  const yTicks = Array.from(
    { length: Y_STEP_COUNT + 1 },
    (_, index) => (axisMax / Y_STEP_COUNT) * index
  );

  const slotWidth = data.length > 0 ? plotWidth / data.length : plotWidth;
  const barWidth = Math.min(58, Math.max(24, slotWidth * 0.54));

  function handleSelectChange(event) {
    if (onDaysChange) {
      onDaysChange(Number(event.target.value));
    }
  }

  return (
    <article className="sales-chart-card" aria-busy={loading}>
      <div className="sales-chart-card__header">
        <div>
          <h2 className="sales-chart-card__title">{title}</h2>
          <p className="sales-chart-card__subtitle">{subtitle}</p>
        </div>

        <label className="sales-chart-card__range-control">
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
          <select
            className="sales-chart-card__range-select"
            aria-label="Select date range"
            value={selectedDays}
            onChange={handleSelectChange}
          >
            {rangeOptions.map((days) => (
              <option key={days} value={days}>
                Last {days} days
              </option>
            ))}
          </select>
          <svg
            className="sales-chart-card__chevron-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </label>
      </div>

      {loading ? (
        <div
          className="sales-chart-card__skeleton"
          aria-label="Loading sales chart"
        >
          {SKELETON_BAR_HEIGHTS.map((height, index) => (
            <div key={index} className="sales-chart-card__skeleton-column">
              <span
                className="analyze-skeleton sales-chart-card__skeleton-bar"
                style={{ height: `${height}%` }}
              />
              <span className="analyze-skeleton sales-chart-card__skeleton-day" />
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
      ) : data.length === 0 ? (
        <p className="analyze-card-empty">
          No sales data available for this period.
        </p>
      ) : (
        <div className="sales-chart-card__chart-wrap">
          <div
            className="sales-chart-card__chart-inner"
            ref={chartWrapRef}
            style={{ minWidth: `${minChartWidth}px` }}
          >
            <svg
              className="sales-chart-card__svg"
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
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
                const y =
                  padding.top + plotHeight - (tick / axisMax) * plotHeight;

                return (
                  <g key={tick}>
                    <line
                      x1={padding.left}
                      y1={y}
                      x2={chartWidth - padding.right}
                      y2={y}
                      className={
                        tick === 0
                          ? 'sales-chart-card__baseline'
                          : 'sales-chart-card__gridline'
                      }
                    />
                    <text
                      x={padding.left - 12}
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
                const barHeight = Math.max(0, (value / axisMax) * plotHeight);
                const centerX =
                  padding.left + slotWidth * index + slotWidth / 2;
                const barX = centerX - barWidth / 2;
                const barY = padding.top + plotHeight - barHeight;
                const radius = Math.min(5, barHeight / 2);

                return (
                  <g key={item.day} className="sales-chart-card__bar-group">
                    <title>
                      {`${item.day}: Rs. ${value.toLocaleString()}`}
                    </title>
                    <path
                      d={
                        barHeight > 0
                          ? `M ${barX} ${padding.top + plotHeight} V ${barY + radius} Q ${barX} ${barY} ${barX + radius} ${barY} H ${barX + barWidth - radius} Q ${barX + barWidth} ${barY} ${barX + barWidth} ${barY + radius} V ${padding.top + plotHeight} Z`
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
                      y={chartHeight - 10}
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
        </div>
      )}
    </article>
  );
}

export default SalesBarChart;
