
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

// Imports the existing Admin Dashboard sidebar.
import AdminDashoard from './adminDashoard.jsx';

// Imports the existing Cashier Dashboard sidebar.
import ClientDashoard from './clientDashoard.jsx';

// Imports your new Update Inventory page.
import UpdateInventory from './UpdateInventory.jsx';

// Main application component.
function App() {
  return (
    // Enables navigation between application pages.
    <BrowserRouter>
      <Routes>

        {/* Admin dashboard and its Update Inventory page. */}
        <Route
          path="/admin/update"
          element={
            <>
              <AdminDashoard />
              <UpdateInventory />
            </>
          }
        />

        {/* Redirects the main URL to the Admin Update page. */}
        <Route
          path="/"
          element={<Navigate to="/admin/update" replace />}
        />

        {/* Cashier dashboard placeholder route. */}
        <Route
          path="/cashier/analyze"
          element={<ClientDashoard />}
        />

      </Routes>
    </BrowserRouter>
  );
}

// Makes the App component available to the application.
export default App;
