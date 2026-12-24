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
