import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

// Shared fixed-sidebar layout for Admin and Cashier workspaces.
import WorkspaceLayout from './WorkspaceLayout.jsx';

// Admin pages.
import UpdateInventory from './UpdateInventory.jsx';
import SellingPrices from './SellingPrices.jsx';
import Settings from './Settings.jsx';
import AddProducts from './AddProducts.jsx';
import AdminAnalyze from './AdminAnalyze.jsx';

// Cashier pages.
import Analyze from './Analyze.jsx';

// Main application component.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin workspace routes */}
        <Route element={<WorkspaceLayout workspace="admin" />}>
          <Route path="/admin/update" element={<UpdateInventory />} />
          <Route path="/admin/selling-prices" element={<SellingPrices />} />
          <Route path="/admin/settings" element={<Settings />} />
          <Route path="/admin/add-products" element={<AddProducts />} />
          <Route path="/admin/analyze" element={<AdminAnalyze />} />
        </Route>

        {/* Cashier workspace routes */}
        <Route element={<WorkspaceLayout workspace="cashier" />}>
          <Route path="/cashier/analyze" element={<Analyze />} />
        </Route>

        {/* Redirect the home page to Update Inventory */}
        <Route path="/" element={<Navigate to="/admin/update" replace />} />

        {/* Redirect unknown URLs */}
        <Route path="*" element={<Navigate to="/admin/update" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
