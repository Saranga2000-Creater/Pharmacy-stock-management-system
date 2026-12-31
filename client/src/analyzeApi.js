import {
  analyzeStats,
  dailySalesData,
  lowStockItems,
  expiringBatches,
  recentSupplierOrders,
} from './analyzeMockData.js';
import {
  getAdminAnalyzeStats,
  getAdminRevenueVsCost,
  getAdminSalesByCashier,
  adminLowStockItems,
  adminRecentSupplierOrders,
  adminExpiryTrackerBatches,
  adminRecentStockAdjustments,
  adminUnpaidInvoices,
} from './adminAnalyzeMockData.js';

const MOCK_DELAY_MS = 450;

function formatShortDate(date) {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  });
}

function buildDailySalesSeries(days) {
  if (days === 7) {
    return dailySalesData;
  }

  const endDate = new Date(2026, 11, 17); // Matches 11-17 Dec 2026 reference data
  const basePattern = dailySalesData.map((entry) => entry.revenue);

  return Array.from({ length: days }, (_, index) => {
    const offset = days - 1 - index;
    const date = new Date(endDate);
    date.setDate(endDate.getDate() - offset);

    const patternValue = basePattern[index % basePattern.length];
    const variance = 0.88 + ((index * 7) % 5) * 0.06;
    const revenue = Math.round((patternValue * variance) / 50) * 50;

    return {
      day: formatShortDate(date),
      revenue,
    };
  });
}

function buildStats(days, dailySales) {
  if (days === 7) {
    return analyzeStats;
  }

  const totalRevenue = dailySales.reduce((sum, item) => sum + item.revenue, 0);
  const completedSales = Math.round(totalRevenue / 705);

  return [
    {
      id: 'sales-revenue',
      label: 'Sales revenue',
      value: `Rs. ${totalRevenue.toLocaleString('en-US')}`,
      subtitle: `Last ${days} days`,
    },
    {
      id: 'completed-sales',
      label: 'Completed sales',
      value: String(completedSales),
      subtitle: `Last ${days} days`,
    },
    analyzeStats[2],
    analyzeStats[3],
  ];
}

// Fetches cashier analytics report data.
// Replace the mock delay below with:
//   const response = await fetch(`/api/reports/cashier?days=${encodeURIComponent(days)}`);
//   if (!response.ok) {
//     throw new Error('Unable to load cashier analytics report.');
//   }
//   return response.json();
export async function fetchCashierReport(days = 7) {
  const safeDays = [7, 14, 30].includes(Number(days)) ? Number(days) : 7;

  await new Promise((resolve) => {
    setTimeout(resolve, MOCK_DELAY_MS);
  });

  const dailySales = buildDailySalesSeries(safeDays);
  const stats = buildStats(safeDays, dailySales);

  return {
    days: safeDays,
    stats,
    dailySales,
    lowStockItems,
    expiringBatches,
    recentSupplierOrders,
  };
}

// Fetches admin analytics report data.
// Replace the mock delay below with:
//   const response = await fetch(`/api/reports/admin?days=${encodeURIComponent(days)}`);
//   if (!response.ok) {
//     throw new Error('Unable to load admin analytics report.');
//   }
//   return response.json();
export async function fetchAdminReport(days = 7) {
  const safeDays = [7, 14, 30].includes(Number(days)) ? Number(days) : 7;

  await new Promise((resolve) => {
    setTimeout(resolve, MOCK_DELAY_MS);
  });

  return {
    days: safeDays,
    stats: getAdminAnalyzeStats(safeDays),
    revenueVsCost: getAdminRevenueVsCost(safeDays),
    salesByCashier: getAdminSalesByCashier(safeDays),
    lowStockItems: adminLowStockItems,
    recentSupplierOrders: adminRecentSupplierOrders,
    expiryBatches: adminExpiryTrackerBatches,
    stockAdjustments: adminRecentStockAdjustments,
    unpaidInvoices: adminUnpaidInvoices,
  };
}
