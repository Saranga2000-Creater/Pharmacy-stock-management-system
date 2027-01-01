import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Login from '../pages/auth/Login.jsx';

// Shared fixed-sidebar layout for Admin and Cashier workspaces.
import WorkspaceLayout from '../components/layout/WorkspaceLayout.jsx';

// Admin pages.
import UpdateInventory from '../pages/admin/UpdateInventory.jsx';
import SellingPrices from '../pages/admin/SellingPrices.jsx';
import Settings from '../pages/admin/Settings.jsx';
import AdminAnalyze from '../pages/analytics/AdminAnalyze.jsx';
import AddProducts from '../pages/admin/AddProducts.jsx';
import Supply from '../pages/admin/Supply.jsx';

// Cashier pages.
import Analyze from '../pages/analytics/Analyze.jsx';
import WorkspacePlaceholder from '../components/layout/WorkspacePlaceholder.jsx';

// Main application component.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/logout" element={<Navigate to="/" replace />} />

        {/* Workspace entry points */}
        <Route path="/admin" element={<Navigate to="/admin/add-products" replace />} />
        <Route path="/cashier" element={<Navigate to="/cashier/catalog" replace />} />

        {/* Admin workspace routes */}
        <Route element={<WorkspaceLayout workspace="admin" />}>
          <Route path="/admin/update" element={<UpdateInventory />} />
          <Route path="/admin/add-products" element={<AddProducts />} />
          <Route path="/admin/selling-prices" element={<SellingPrices />} />
          <Route path="/admin/supply" element={<Supply />} />
          <Route path="/admin/settings" element={<Settings />} />
          <Route path="/admin/analyze" element={<AdminAnalyze />} />
        </Route>

        {/* Cashier workspace routes */}
        <Route element={<WorkspaceLayout workspace="cashier" />}>
          <Route
            path="/cashier/catalog"
            element={
              <WorkspacePlaceholder
                title="Catalog"
                description="Browse medicines available to the cashier workspace."
              />
            }
          />
          <Route
            path="/cashier/checkout"
            element={
              <WorkspacePlaceholder
                title="Checkout"
                description="Process customer purchases from the medicine catalog."
              />
            }
          />
          <Route
            path="/cashier/receipts"
            element={
              <WorkspacePlaceholder
                title="Receipts"
                description="Review receipts from completed customer purchases."
              />
            }
          />
          <Route path="/cashier/analyze" element={<Analyze />} />
        </Route>

        {/* Return unknown URLs to the login page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
