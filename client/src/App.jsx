import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

// Imports the existing Admin Dashboard sidebar.
import AdminDashoard from './adminDashoard.jsx';

// Imports the existing Cashier Dashboard sidebar.
import ClientDashoard from './clientDashoard.jsx';

// Imports the Admin Update Inventory page.
import UpdateInventory from './UpdateInventory.jsx';

// Imports the Admin Selling Prices page.
import SellingPrices from './SellingPrices.jsx';

// Main application component.
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Admin Update Inventory page. */}
        <Route
          path="/admin/update"
          element={
            <>
              <AdminDashoard />
              <UpdateInventory />
            </>
          }
        />

        {/* Admin Selling Prices page. */}
        <Route
          path="/admin/selling-prices"
          element={
            <>
              <AdminDashoard />
              <SellingPrices />
            </>
          }
        />

        {/* Redirects the main URL to Update Inventory. */}
        <Route
          path="/"
          element={<Navigate to="/admin/update" replace />}
        />

        {/* Cashier dashboard placeholder. */}
        <Route
          path="/cashier/analyze"
          element={<ClientDashoard />}
        />

      </Routes>
    </BrowserRouter>
  );
}

// Exports the App component.
export default App;