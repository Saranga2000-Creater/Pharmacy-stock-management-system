function escapeCsvCell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function toCsvRow(cells) {
  return cells.map(escapeCsvCell).join(',');
}

function formatExpiryStatus(daysLeft) {
  if (daysLeft < 0) {
    const overdueDays = Math.abs(daysLeft);
    return `Expired ${overdueDays} ${overdueDays === 1 ? 'day' : 'days'} ago`;
  }
  if (daysLeft === 0) {
    return 'Expires today';
  }
  return `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left`;
}

function getLocalDateStamp(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function buildAnalyzeReportCsv({
  days = 7,
  stats = [],
  dailySales = [],
  lowStockItems = [],
  expiringBatches = [],
  recentSupplierOrders = [],
  maxExpiringItems = 5,
}) {
  const lines = [
    toCsvRow(['Cashier Analyze Report', `Last ${days} days`]),
    '',
    toCsvRow(['Summary']),
    toCsvRow(['Metric', 'Value', 'Subtitle']),
    ...stats.map((stat) => toCsvRow([stat.label, stat.value, stat.subtitle ?? ''])),
    '',
    toCsvRow(['Sales by day']),
    toCsvRow(['Day', 'Revenue (Rs.)']),
    ...dailySales.map((entry) => toCsvRow([entry.day, entry.revenue])),
    '',
    toCsvRow(['Low-stock watchlist']),
    toCsvRow(['Medicine', 'Quantity left']),
    ...lowStockItems.map((item) => toCsvRow([item.name, item.quantityLeft])),
    '',
    toCsvRow(['Expiring soon']),
    toCsvRow(['Medicine', 'Batch number', 'Days left', 'Status']),
    ...expiringBatches
      .slice(0, maxExpiringItems)
      .map((batch) =>
        toCsvRow([
          batch.medicineName,
          batch.batchNumber,
          batch.daysLeft,
          formatExpiryStatus(batch.daysLeft),
        ])
      ),
    '',
    toCsvRow(['Recent supplier orders']),
    toCsvRow(['Order number', 'Supplier', 'Status', 'Amount']),
    ...recentSupplierOrders.map((order) =>
      toCsvRow([order.orderNumber, order.supplier, order.status, order.amount])
    ),
  ];

  return `\uFEFF${lines.join('\r\n')}`;
}

export function downloadAnalyzeReportCsv(report, maxExpiringItems = 5) {
  const csvContent = buildAnalyzeReportCsv({
    ...report,
    maxExpiringItems,
  });
  const fileName = `analyze-report-${getLocalDateStamp()}.csv`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildAdminAnalyzeReportCsv({
  days = 7,
  stats = [],
  revenueVsCost = [],
  salesByCashier = [],
  lowStockItems = [],
  recentSupplierOrders = [],
  expiryBatches = [],
  stockAdjustments = [],
  unpaidInvoices = [],
  maxAdjustments = 6,
}) {
  const totalCashierRevenue = salesByCashier.reduce(
    (sum, cashier) => sum + (Number(cashier.revenue) || 0),
    0
  );

  const sortedExpiryBatches = [...expiryBatches].sort(
    (a, b) => Number(a.daysLeft) - Number(b.daysLeft)
  );

  const lines = [
    toCsvRow(['Admin Analyze Report', `Last ${days} days`]),
    '',
    toCsvRow(['Summary']),
    toCsvRow(['Metric', 'Value', 'Subtitle']),
    ...stats.map((stat) => toCsvRow([stat.label, stat.value, stat.subtitle ?? ''])),
    '',
    toCsvRow(['Revenue vs cost']),
    toCsvRow(['Day', 'Revenue (Rs.)', 'Cost (Rs.)']),
    ...revenueVsCost.map((entry) =>
      toCsvRow([entry.day, entry.revenue, entry.cost])
    ),
    '',
    toCsvRow(['Sales by cashier']),
    toCsvRow(['Cashier', 'Sales', 'Revenue (Rs.)', 'Share (%)']),
    ...salesByCashier.map((cashier) => {
      const revenue = Number(cashier.revenue) || 0;
      const share =
        totalCashierRevenue > 0
          ? Math.round((revenue / totalCashierRevenue) * 100)
          : 0;
      return toCsvRow([cashier.name, cashier.salesCount, revenue, `${share}%`]);
    }),
    '',
    toCsvRow(['Low-stock watchlist']),
    toCsvRow(['Medicine', 'Quantity left']),
    ...lowStockItems.map((item) => toCsvRow([item.name, item.quantityLeft])),
    '',
    toCsvRow(['Recent supplier orders']),
    toCsvRow([
      'Order number',
      'Supplier',
      'Delivery status',
      'Payment status',
      'Amount',
    ]),
    ...recentSupplierOrders.map((order) =>
      toCsvRow([
        order.orderNumber,
        order.supplier,
        order.status,
        order.paymentStatus ?? '',
        order.amount,
      ])
    ),
    '',
    toCsvRow(['Expiry tracker']),
    toCsvRow([
      'Medicine',
      'Batch number',
      'Expiry date',
      'Days left',
      'Status',
      'Received quantity',
      'Supplier unit cost (LKR)',
      'Stock value at risk (LKR)',
    ]),
    ...sortedExpiryBatches.map((batch) => {
      const qty = Number(batch.receivedQuantity) || 0;
      const cost = Number(batch.supplierUnitCost) || 0;
      return toCsvRow([
        batch.medicineName,
        batch.batchNumber,
        batch.expiryDate,
        batch.daysLeft,
        formatExpiryStatus(batch.daysLeft),
        qty,
        cost.toFixed(2),
        (qty * cost).toFixed(2),
      ]);
    }),
    '',
    toCsvRow(['Recent stock adjustments']),
    toCsvRow(['Date', 'Medicine', 'SKU', 'Change', 'Reason', 'Admin']),
    ...stockAdjustments.slice(0, maxAdjustments).map((adjustment) => {
      const change = Number(adjustment.change) || 0;
      const formattedChange = change > 0 ? `+${change}` : String(change);
      return toCsvRow([
        adjustment.date,
        adjustment.medicineName,
        adjustment.sku,
        formattedChange,
        adjustment.reason,
        adjustment.adminName,
      ]);
    }),
    '',
    toCsvRow(['Unpaid supplier invoices']),
    toCsvRow([
      'Invoice number',
      'Supplier',
      'Amount (LKR)',
      'Received date',
      'Days since received',
    ]),
    ...unpaidInvoices.map((invoice) =>
      toCsvRow([
        invoice.invoiceNumber,
        invoice.supplier,
        (Number(invoice.amount) || 0).toFixed(2),
        invoice.receivedDate,
        invoice.daysSinceReceived,
      ])
    ),
  ];

  return `\uFEFF${lines.join('\r\n')}`;
}

export function downloadAdminAnalyzeReportCsv(report, maxAdjustments = 6) {
  const csvContent = buildAdminAnalyzeReportCsv({
    ...report,
    maxAdjustments,
  });
  const fileName = `admin-analyze-report-${getLocalDateStamp()}.csv`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
