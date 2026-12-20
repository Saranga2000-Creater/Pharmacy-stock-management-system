
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

// Existing Admin Dashboard sidebar.
import AdminDashoard from './adminDashoard.jsx';

// Existing Cashier Dashboard sidebar.
import ClientDashoard from './clientDashoard.jsx';

// Your completed admin pages.
import UpdateInventory from './UpdateInventory.jsx';
import SellingPrices from './SellingPrices.jsx';
import Settings from './Settings.jsx';

// Main application component.
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Admin Update Inventory page */}
        <Route
          path="/admin/update"
          element={
            <>
              <AdminDashoard />
              <UpdateInventory />
            </>
          }
        />

        {/* Admin Selling Prices page */}
        <Route
          path="/admin/selling-prices"
          element={
            <>
              <AdminDashoard />
              <SellingPrices />
            </>
          }
        />

        {/* Admin Settings page */}
        <Route
          path="/admin/settings"
          element={
            <>
              <AdminDashoard />
              <Settings />
            </>
          }
        />

        {/* Temporary Add Products placeholder.
            Your teammate can add their page here later. */}
        <Route
          path="/admin/add-products"
          element={
            <>
              <AdminDashoard />
              <main style={{ padding: '30px' }}>
                <h1>Add Products</h1>
                <p>This page is under development.</p>
              </main>
            </>
          }
        />

        {/* Redirect the home page to Update Inventory */}
        <Route
          path="/"
          element={<Navigate to="/admin/update" replace />}
        />

        {/* Cashier dashboard */}
        <Route
          path="/cashier/analyze"
          element={<ClientDashoard />}
        />

        {/* Redirect unknown URLs */}
        <Route
          path="*"
          element={<Navigate to="/admin/update" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

// Export the App component.
export default App;
