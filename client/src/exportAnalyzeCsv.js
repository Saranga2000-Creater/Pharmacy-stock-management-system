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
