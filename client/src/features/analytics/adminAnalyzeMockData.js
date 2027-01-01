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

export const adminLowStockItems = [
  { id: 'iron-65', name: 'Iron 65 mg', quantityLeft: 4 },
  { id: 'tukol-syrup', name: 'Tukol Cough Syrup', quantityLeft: 5 },
  { id: 'band-aid-antiseptic', name: 'Band-Aid Antiseptic', quantityLeft: 6 },
];

export const adminRecentSupplierOrders = [
  {
    id: 'po-2048',
    orderNumber: '#PO-2048',
    supplier: 'Ceylon Med Supplies',
    status: 'Delivery confirmed',
    paymentStatus: 'Paid',
    amount: 'Rs. 8,500.00',
  },
  {
    id: 'po-2047',
    orderNumber: '#PO-2047',
    supplier: 'Union Health Distribution',
    status: 'Awaiting delivery',
    paymentStatus: 'Unpaid',
    amount: 'Rs. 12,400.00',
  },
  {
    id: 'po-2046',
    orderNumber: '#PO-2046',
    supplier: 'Lanka Pharma Traders',
    status: 'Delivery confirmed',
    paymentStatus: 'Unpaid',
    amount: 'Rs. 6,250.00',
  },
  {
    id: 'po-2045',
    orderNumber: '#PO-2045',
    supplier: 'Metro Surgical Co.',
    status: 'Awaiting delivery',
    paymentStatus: 'Paid',
    amount: 'Rs. 4,900.00',
  },
];

export const adminExpiryTrackerBatches = [
  {
    id: 'exp-batch-1',
    medicineName: 'Amoxicillin 500 mg',
    batchNumber: 'B-1042',
    expiryDate: '2026-12-23',
    daysLeft: -3,
    receivedQuantity: 40,
    supplierUnitCost: 85,
  },
  {
    id: 'exp-batch-2',
    medicineName: 'Azithromycin 250 mg',
    batchNumber: 'B-1029',
    expiryDate: '2026-12-19',
    daysLeft: -7,
    receivedQuantity: 18,
    supplierUnitCost: 140,
  },
  {
    id: 'exp-batch-3',
    medicineName: 'Cetirizine 10 mg',
    batchNumber: 'B-1089',
    expiryDate: '2027-01-07',
    daysLeft: 12,
    receivedQuantity: 60,
    supplierUnitCost: 22,
  },
  {
    id: 'exp-batch-4',
    medicineName: 'Paracetamol 500 mg',
    batchNumber: 'B-1104',
    expiryDate: '2027-01-21',
    daysLeft: 26,
    receivedQuantity: 120,
    supplierUnitCost: 12,
  },
  {
    id: 'exp-batch-5',
    medicineName: 'Salbutamol Inhaler',
    batchNumber: 'B-1156',
    expiryDate: '2027-02-09',
    daysLeft: 45,
    receivedQuantity: 15,
    supplierUnitCost: 420,
  },
  {
    id: 'exp-batch-6',
    medicineName: 'Ibuprofen 400 mg',
    batchNumber: 'B-1171',
    expiryDate: '2027-02-22',
    daysLeft: 58,
    receivedQuantity: 80,
    supplierUnitCost: 18,
  },
  {
    id: 'exp-batch-7',
    medicineName: 'Omeprazole 20 mg',
    batchNumber: 'B-1198',
    expiryDate: '2027-03-14',
    daysLeft: 78,
    receivedQuantity: 50,
    supplierUnitCost: 45,
  },
];

export const adminRecentStockAdjustments = [
  {
    id: 'adj-1',
    date: '2026-12-26',
    medicineName: 'Paracetamol 500 mg',
    sku: 'MED-PAR-500',
    change: -12,
    reason: 'Physical count correction',
    adminName: 'Amaya Perera',
  },
  {
    id: 'adj-2',
    date: '2026-12-25',
    medicineName: 'Amoxicillin 500 mg',
    sku: 'MED-AMX-500',
    change: 25,
    reason: 'Supplier delivery recount',
    adminName: 'Ravindu Silva',
  },
  {
    id: 'adj-3',
    date: '2026-12-24',
    medicineName: 'Tukol Cough Syrup',
    sku: 'MED-TUK-100',
    change: -3,
    reason: 'Damaged packaging write-off',
    adminName: 'Amaya Perera',
  },
  {
    id: 'adj-4',
    date: '2026-12-23',
    medicineName: 'Cetirizine 10 mg',
    sku: 'MED-CET-010',
    change: 15,
    reason: 'Returned unopened stock',
    adminName: 'Nuwan Fernando',
  },
  {
    id: 'adj-5',
    date: '2026-12-22',
    medicineName: 'Iron 65 mg',
    sku: 'MED-IRN-065',
    change: -8,
    reason: 'Expired batch removal',
    adminName: 'Ravindu Silva',
  },
  {
    id: 'adj-6',
    date: '2026-12-21',
    medicineName: 'Band-Aid Antiseptic',
    sku: 'SUP-BND-020',
    change: 10,
    reason: 'Physical count correction',
    adminName: 'Amaya Perera',
  },
];

export const adminUnpaidInvoices = [
  {
    id: 'inv-1042',
    invoiceNumber: 'INV-2026-1042',
    supplier: 'Lanka Pharma Traders',
    amount: 18750,
    receivedDate: '2026-11-18',
    daysSinceReceived: 38,
  },
  {
    id: 'inv-1049',
    invoiceNumber: 'INV-2026-1049',
    supplier: 'Union Health Distribution',
    amount: 12400,
    receivedDate: '2026-12-06',
    daysSinceReceived: 20,
  },
  {
    id: 'inv-1054',
    invoiceNumber: 'INV-2026-1054',
    supplier: 'Ceylon Med Supplies',
    amount: 6250,
    receivedDate: '2026-12-19',
    daysSinceReceived: 7,
  },
];

const BASE_7_DAY_CASHIER_SALES = [
  { id: 'nimali-perera', name: 'Nimali Perera', salesCount: 16, revenue: 11650 },
  { id: 'kasun-silva', name: 'Kasun Silva', salesCount: 12, revenue: 8400 },
  { id: 'dilani-fernando', name: 'Dilani Fernando', salesCount: 10, revenue: 6950 },
  { id: 'tharindu-jayasinghe', name: 'Tharindu Jayasinghe', salesCount: 8, revenue: 5450 },
];

export function getAdminSalesByCashier(days = 7) {
  const safeDays = Number(days);
  const validDays = adminRevenueVsCostByDays[safeDays] ? safeDays : 7;

  if (validDays === 7) {
    return BASE_7_DAY_CASHIER_SALES;
  }

  const series = adminRevenueVsCostByDays[validDays];
  const targetRevenue = series.reduce((sum, item) => sum + item.revenue, 0);
  const targetSales = Math.round(targetRevenue / 705);
  const baseRevenueTotal = BASE_7_DAY_CASHIER_SALES.reduce(
    (sum, item) => sum + item.revenue,
    0
  );
  const baseSalesTotal = BASE_7_DAY_CASHIER_SALES.reduce(
    (sum, item) => sum + item.salesCount,
    0
  );

  let remainingRevenue = targetRevenue;
  let remainingSales = targetSales;

  return BASE_7_DAY_CASHIER_SALES.map((cashier, index) => {
    const isLast = index === BASE_7_DAY_CASHIER_SALES.length - 1;
    const revenue = isLast
      ? remainingRevenue
      : Math.round(
          ((cashier.revenue / baseRevenueTotal) * targetRevenue) / 50
        ) * 50;
    const salesCount = isLast
      ? remainingSales
      : Math.round((cashier.salesCount / baseSalesTotal) * targetSales);

    remainingRevenue -= revenue;
    remainingSales -= salesCount;

    return {
      ...cashier,
      salesCount,
      revenue,
    };
  });
}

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
