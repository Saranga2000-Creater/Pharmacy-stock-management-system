// Temporary mock data for the Admin Analyze page only.
// Do NOT import this file into any Cashier page or component.

const BASE_7_DAY_REVENUE_VS_COST = [
  { day: 'Fri', revenue: 3200, cost: 2100 },
  { day: 'Sat', revenue: 4900, cost: 3200 },
  { day: 'Sun', revenue: 2800, cost: 1850 },
  { day: 'Mon', revenue: 5400, cost: 3550 },
  { day: 'Tue', revenue: 4700, cost: 3100 },
  { day: 'Wed', revenue: 6150, cost: 4000 },
  { day: 'Thu', revenue: 5300, cost: 3500 },
];

function formatShortDate(date) {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  });
}

function buildRevenueVsCostSeries(days) {
  if (days === 7) {
    return BASE_7_DAY_REVENUE_VS_COST;
  }

  const endDate = new Date(2026, 11, 17); // Matches 11-17 Dec 2026 reference data

  return Array.from({ length: days }, (_, index) => {
    const offset = days - 1 - index;
    const date = new Date(endDate);
    date.setDate(endDate.getDate() - offset);

    const base =
      BASE_7_DAY_REVENUE_VS_COST[index % BASE_7_DAY_REVENUE_VS_COST.length];
    const variance = 0.88 + ((index * 7) % 5) * 0.06;
    const revenue = Math.round((base.revenue * variance) / 50) * 50;
    const costRatio = base.cost / base.revenue;
    const cost = Math.round((revenue * costRatio) / 50) * 50;

    return {
      day: formatShortDate(date),
      revenue,
      cost,
    };
  });
}

export const adminRevenueVsCostByDays = {
  7: buildRevenueVsCostSeries(7),
  14: buildRevenueVsCostSeries(14),
  30: buildRevenueVsCostSeries(30),
};

const BASE_META = {
  lowStockItems: 3,
  supplierOrdersAwaiting: 1,
};

export function getAdminRevenueVsCost(days = 7) {
  const safeDays = Number(days);
  return adminRevenueVsCostByDays[safeDays] ?? adminRevenueVsCostByDays[7];
}

export function formatRupees(amount) {
  const numeric = Number(amount) || 0;
  const formatted = Math.abs(numeric).toLocaleString('en-US');
  return numeric < 0 ? `-Rs. ${formatted}` : `Rs. ${formatted}`;
}

export function getAdminAnalyzeStats(days = 7) {
  const safeDays = Number(days);
  const validDays = adminRevenueVsCostByDays[safeDays] ? safeDays : 7;
  const series = adminRevenueVsCostByDays[validDays];
  const revenue = series.reduce((sum, item) => sum + item.revenue, 0);
  const costOfGoods = series.reduce((sum, item) => sum + item.cost, 0);
  const completedSales =
    validDays === 7 ? 46 : Math.round(revenue / 705);
  const profit = revenue - costOfGoods;
  const periodLabel = `Last ${validDays} days`;

  return [
    {
      id: 'sales-revenue',
      label: 'Sales revenue',
      value: formatRupees(revenue),
      subtitle: periodLabel,
    },
    {
      id: 'completed-sales',
      label: 'Completed sales',
      value: String(completedSales),
      subtitle: periodLabel,
    },
    {
      id: 'cost-of-goods',
      label: 'Cost of goods',
      value: formatRupees(costOfGoods),
      subtitle: periodLabel,
    },
    {
      id: 'profit',
      label: 'Profit',
      value: formatRupees(profit),
      subtitle: 'Revenue minus cost',
      tone: profit > 0 ? 'positive' : profit < 0 ? 'negative' : 'default',
    },
    {
      id: 'low-stock-items',
      label: 'Low-stock items',
      value: String(BASE_META.lowStockItems),
      subtitle: 'At or below reorder level',
    },
    {
      id: 'supplier-orders',
      label: 'Supplier orders',
      value: String(BASE_META.supplierOrdersAwaiting),
      subtitle: 'Awaiting delivery',
    },
  ];
}
