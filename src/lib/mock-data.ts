export const metrics = {
  totalProducts: 14205,
  pendingApprovals: 34,
  successfulAutomations: 12450,
  failedAutomations: 12,
  allocateRequests: 15,
  supplyRequests: 10,
  receiveRequests: 9,
  automationSuccessRate: 99.9,
  totalSKUs: 8540,
  stockAccuracy: 99.8,
  processedOrders: 15420,
  dailyAutomationRuns: 850,
};

export const automationSuccessData = [
  { name: 'Mon', success: 4000, failed: 2 },
  { name: 'Tue', success: 3000, failed: 1 },
  { name: 'Wed', success: 2000, failed: 5 },
  { name: 'Thu', success: 2780, failed: 3 },
  { name: 'Fri', success: 1890, failed: 0 },
  { name: 'Sat', success: 2390, failed: 1 },
  { name: 'Sun', success: 3490, failed: 0 },
];

export const inventory = [
  { id: '1', sku: 'SKU-1001', name: 'Logitech G Pro X Superlight', location: 'Zone A - Rack 12', available: 150, reserved: 20, status: 'In Stock' },
  { id: '2', sku: 'SKU-1002', name: 'Corsair Vengeance 32GB DDR5', location: 'Zone B - Rack 05', available: 45, reserved: 10, status: 'Low Stock' },
  { id: '3', sku: 'SKU-1003', name: 'Samsung 990 PRO 2TB NVMe', location: 'Zone A - Rack 08', available: 320, reserved: 150, status: 'In Stock' },
  { id: '4', sku: 'SKU-1004', name: 'Keychron Q1 Pro Mechanical Keyboard', location: 'Zone C - Rack 01', available: 0, reserved: 5, status: 'Out of Stock' },
  { id: '5', sku: 'SKU-1005', name: 'Dell UltraSharp 27" 4K Monitor', location: 'Zone D - Rack 14', available: 12, reserved: 2, status: 'Low Stock' },
  { id: '6', sku: 'SKU-1006', name: 'ErgoChair Pro+', location: 'Zone E - Rack 03', available: 50, reserved: 0, status: 'In Stock' },
  { id: '7', sku: 'SKU-1007', name: 'Anker 737 Power Bank', location: 'Zone B - Rack 11', available: 210, reserved: 50, status: 'In Stock' },
];

export const requests = [
  { id: 'REQ-5021', type: 'Allocate', requestedBy: 'John Doe', date: '2026-05-31', status: 'Pending' },
  { id: 'REQ-5022', type: 'Supply', requestedBy: 'Jane Smith', date: '2026-05-31', status: 'Pending' },
  { id: 'REQ-5023', type: 'Receive', requestedBy: 'Alice Johnson', date: '2026-05-30', status: 'Approved' },
  { id: 'REQ-5024', type: 'Allocate', requestedBy: 'Bob Brown', date: '2026-05-30', status: 'Rejected' },
  { id: 'REQ-5025', type: 'Supply', requestedBy: 'Charlie Davis', date: '2026-05-29', status: 'Pending' },
];

export const jobs = [
  { id: 'JOB-901', name: 'Nightly Sync', status: 'Success', progress: 100, logs: 'Completed successfully in 45s.' },
  { id: 'JOB-902', name: 'Inventory Allocation', status: 'Running', progress: 65, logs: 'Allocating items for REQ-5021...' },
  { id: 'JOB-903', name: 'Data Backup', status: 'Failed', progress: 30, logs: 'Error: Connection timeout to backup server.' },
  { id: 'JOB-904', name: 'Stock Reconciliation', status: 'Pending', progress: 0, logs: 'Waiting for available workers...' },
  { id: 'JOB-905', name: 'Generate Weekly Reports', status: 'Success', progress: 100, logs: 'Report sent to admin@waresync.com.' },
];

export const activityLogs = [
  { id: '1', user: 'System', action: 'Automation Job JOB-901 completed', time: '10 mins ago', type: 'system' },
  { id: '2', user: 'Jane Smith', action: 'Created Supply Request REQ-5022', time: '30 mins ago', type: 'user' },
  { id: '3', user: 'John Doe', action: 'Created Allocate Request REQ-5021', time: '1 hour ago', type: 'user' },
  { id: '4', user: 'Admin', action: 'Approved Receive Request REQ-5023', time: '2 hours ago', type: 'user' },
  { id: '5', user: 'System', action: 'Alert: Zone C Rack 01 Out of Stock', time: '3 hours ago', type: 'alert' },
];

export const users = [
  { id: '1', name: 'Admin User', email: 'admin@waresync.com', role: 'Admin', status: 'Active' },
  { id: '2', name: 'John Doe', email: 'john@waresync.com', role: 'Operator', status: 'Active' },
  { id: '3', name: 'Jane Smith', email: 'jane@waresync.com', role: 'Supervisor', status: 'Active' },
  { id: '4', name: 'Alice Johnson', email: 'alice@waresync.com', role: 'Operator', status: 'Inactive' },
];
