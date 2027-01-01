
import { useEffect, useState } from 'react';
import './Settings.css';

// Backend API address.
const API_URL = 'http://localhost:8080/api/settings';

function Settings() {
  // Pharmacy information.
  const [pharmacy, setPharmacy] = useState({
    name: 'PharmaCare Pharmacy',
    currency: 'LKR',
    address: 'Colombo, Sri Lanka',
    receiptFooter: 'Thank you for choosing PharmaCare Pharmacy.'
  });

  // Staff account preferences.
  const [staff, setStaff] = useState({
    displayName: 'Pharmacy Admin',
    workspace: 'Admin',
    timeZone: 'Asia/Colombo'
  });

  // Notification preferences.
  const [notifications, setNotifications] = useState({
    lowStock: true,
    supplierUpdates: true
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load saved settings from the backend.
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Could not load settings.');
        }

        const data = await response.json();

        // Display saved pharmacy information.
        setPharmacy({
          name: data.pharmacyName ?? 'PharmaCare Pharmacy',
          currency: data.currency ?? 'LKR',
          address: data.businessAddress ?? 'Colombo, Sri Lanka',
          receiptFooter: data.receiptFooter ?? ''
        });

        // Display saved staff preferences.
        setStaff({
          displayName: data.displayName ?? 'Pharmacy Admin',
          workspace: data.defaultWorkspace ?? 'Admin',
          timeZone: data.timeZone ?? 'Asia/Colombo'
        });

        // Display saved notification preferences.
        setNotifications({
          lowStock: data.lowStockAlerts ?? true,
          supplierUpdates: data.supplierOrderUpdates ?? true
        });

      } catch {
        setMessage('Unable to load settings. Please check the backend server.');
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  // Update pharmacy fields.
  const handlePharmacyChange = (event) => {
    const { name, value } = event.target;

    setPharmacy((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Update staff fields.
  const handleStaffChange = (event) => {
    const { name, value } = event.target;

    setStaff((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Update notification switches.
  const handleNotificationChange = (event) => {
    const { name, checked } = event.target;

    setNotifications((previous) => ({
      ...previous,
      [name]: checked
    }));
  };

  // Save settings through the backend API.
  const handleSave = async (event) => {
    event.preventDefault();

    setSaving(true);
    setMessage('');

    // Prepare data using backend field names.
    const settingsData = {
      pharmacyName: pharmacy.name,
      currency: pharmacy.currency,
      businessAddress: pharmacy.address,
      receiptFooter: pharmacy.receiptFooter,
      displayName: staff.displayName,
      defaultWorkspace: staff.workspace,
      timeZone: staff.timeZone,
      lowStockAlerts: notifications.lowStock,
      supplierOrderUpdates: notifications.supplierUpdates
    };

    try {
      const response = await fetch(API_URL, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(settingsData)
      });

      if (!response.ok) {
        throw new Error('Failed to save settings.');
      }

      setMessage('Settings saved successfully!');

    } catch {
      setMessage('Unable to save settings. Please check the backend server.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="settings-page">

      {/* Top navigation bar */}
      <div className="settings-topbar">
        <div className="settings-topbar-breadcrumb">
          <strong>Operations</strong>
          <span>/</span>
          <span>Settings</span>
        </div>

        <div className="settings-admin-profile">
          <span>A</span>
          Admin
        </div>
      </div>

      {/* Notifications appear at the top centre */}
      {loading && (
        <p className="settings-loading-message">
          Loading settings...
        </p>
      )}

      {message && !loading && (
        <p
          className={
            message.startsWith('Settings saved')
              ? 'settings-success-message'
              : 'settings-error-message'
          }
          role="status"
        >
          <span>
            {message.startsWith('Settings saved') ? '✓' : '!'}
          </span>
          {message}
        </p>
      )}

      {/* Main page heading */}
      <div className="settings-heading">
        <div>
          <span className="settings-eyebrow">ADMINISTRATION</span>
          <h1>Settings</h1>
          <p>
            Manage the pharmacy profile, staff preferences, and inventory alerts.
          </p>
        </div>

        <button
          type="button"
          className="settings-save-button"
          onClick={handleSave}
          disabled={loading || saving}
        >
          {saving ? 'Saving...' : '✓ Save settings'}
        </button>
      </div>

      <form onSubmit={handleSave}>
        <div className="settings-layout">

          {/* Left column */}
          <div className="settings-left-column">

            {/* Pharmacy profile */}
            <section className="settings-card">
              <div className="settings-card-heading">
                <div>
                  <h2>Pharmacy profile</h2>
                  <p>Details shown on receipts and supplier records.</p>
                </div>
              </div>

              <div className="settings-grid">
                <label>
                  Pharmacy name
                  <input
                    type="text"
                    name="name"
                    value={pharmacy.name}
                    onChange={handlePharmacyChange}
                  />
                </label>

                <label>
                  Currency
                  <select
                    name="currency"
                    value={pharmacy.currency}
                    onChange={handlePharmacyChange}
                  >
                    <option value="LKR">LKR · Sri Lankan rupee</option>
                    <option value="USD">USD · US dollar</option>
                  </select>
                </label>

                <label className="settings-full-width">
                  Business address
                  <input
                    type="text"
                    name="address"
                    value={pharmacy.address}
                    onChange={handlePharmacyChange}
                  />
                </label>

                <label className="settings-full-width">
                  Receipt footer
                  <input
                    type="text"
                    name="receiptFooter"
                    value={pharmacy.receiptFooter}
                    onChange={handlePharmacyChange}
                  />
                </label>
              </div>
            </section>

            {/* Notification preferences */}
            <section className="settings-card">
              <div className="settings-card-heading">
                <div>
                  <h2>Notifications</h2>
                  <p>Choose which events appear in the admin workspace.</p>
                </div>
              </div>

              <div className="settings-notification-row">
                <div>
                  <h3>Low-stock alerts</h3>
                  <p>
                    Show a notification when an item reaches its reorder point.
                  </p>
                </div>

                <label className="settings-switch">
                  <input
                    type="checkbox"
                    name="lowStock"
                    checked={notifications.lowStock}
                    onChange={handleNotificationChange}
                  />
                  <span className="settings-switch-slider"></span>
                </label>
              </div>

              <div className="settings-notification-row">
                <div>
                  <h3>Supplier order updates</h3>
                  <p>Show status changes for open purchase orders.</p>
                </div>

                <label className="settings-switch">
                  <input
                    type="checkbox"
                    name="supplierUpdates"
                    checked={notifications.supplierUpdates}
                    onChange={handleNotificationChange}
                  />
                  <span className="settings-switch-slider"></span>
                </label>
              </div>
            </section>
          </div>

          {/* Right column */}
          <section className="settings-card settings-staff-card">
            <div className="settings-card-heading">
              <div>
                <h2>Staff account</h2>
                <p>Preferences for the current staff session.</p>
              </div>
            </div>

            <span className="settings-role-badge">Admin</span>

            <div className="settings-staff-fields">
              <label>
                Display name
                <input
                  type="text"
                  name="displayName"
                  value={staff.displayName}
                  onChange={handleStaffChange}
                />
              </label>

              <label>
                Default workspace
                <select
                  name="workspace"
                  value={staff.workspace}
                  onChange={handleStaffChange}
                >
                  <option value="Admin">Admin</option>
                  <option value="Cashier">Cashier</option>
                </select>
              </label>

              <label>
                Time zone
                <select
                  name="timeZone"
                  value={staff.timeZone}
                  onChange={handleStaffChange}
                >
                  <option value="Asia/Colombo">Colombo · UTC+05:30</option>
                  <option value="UTC">UTC</option>
                </select>
              </label>
            </div>
          </section>
        </div>
      </form>
    </main>
  );
}

export default Settings;
