// Temporary mock data for the Cashier Analyze page.
// Replace these values with API responses when analytics endpoints are ready.

export const analyzeStats = [
  {
    id: 'sales-revenue',
    label: 'Sales revenue',
    value: 'Rs. 32,450',
    subtitle: 'Last 7 days',
  },
  {
    id: 'completed-sales',
    label: 'Completed sales',
    value: '46',
    subtitle: 'Last 7 days',
  },
  {
    id: 'low-stock-items',
    label: 'Low-stock items',
    value: '3',
    subtitle: 'At or below reorder level',
  },
  {
    id: 'supplier-orders',
    label: 'Supplier orders',
    value: '1',
    subtitle: 'Awaiting delivery',
  },
];

export const dailySalesData = [
  { day: 'Fri', revenue: 3200 },
  { day: 'Sat', revenue: 4900 },
  { day: 'Sun', revenue: 2800 },
  { day: 'Mon', revenue: 5400 },
  { day: 'Tue', revenue: 4700 },
  { day: 'Wed', revenue: 6150 },
  { day: 'Thu', revenue: 5300 },
];

export const lowStockItems = [
  { id: 'iron-65', name: 'Iron 65 mg', quantityLeft: 4 },
  { id: 'tukol-syrup', name: 'Tukol Cough Syrup', quantityLeft: 5 },
  { id: 'band-aid-antiseptic', name: 'Band-Aid Antiseptic', quantityLeft: 6 },
];

export const recentSupplierOrders = [
  {
    id: 'po-2048',
    orderNumber: '#PO-2048',
    supplier: 'Ceylon Med Supplies',
    status: 'Delivery confirmed',
    amount: 'Rs. 8,500.00',
  },
  {
    id: 'po-2047',
    orderNumber: '#PO-2047',
    supplier: 'Union Health Distribution',
    status: 'Awaiting delivery',
    amount: 'Rs. 12,400.00',
  },
];

export const expiringBatches = [
  {
    id: 'exp-1',
    medicineName: 'Amoxicillin 500 mg',
    batchNumber: 'B-1042',
    daysLeft: -3,
  },
  {
    id: 'exp-2',
    medicineName: 'Cetirizine 10 mg',
    batchNumber: 'B-1089',
    daysLeft: 12,
  },
  {
    id: 'exp-3',
    medicineName: 'Paracetamol 500 mg',
    batchNumber: 'B-1104',
    daysLeft: 26,
  },
  {
    id: 'exp-4',
    medicineName: 'Salbutamol Inhaler',
    batchNumber: 'B-1156',
    daysLeft: 45,
  },
  {
    id: 'exp-5',
    medicineName: 'Omeprazole 20 mg',
    batchNumber: 'B-1198',
    daysLeft: 78,
  },
];
