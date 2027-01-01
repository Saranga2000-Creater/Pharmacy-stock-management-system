import { useState } from 'react';
import './Login.css';

const WORKSPACE_ROLES = [
  {
    id: 'cashier',
    label: 'Cashier',
    description: 'Sales & checkout',
  },
  {
    id: 'admin',
    label: 'Admin',
    description: 'Stock & settings',
  },
];

function PlusMark({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LockIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="10" rx="2.2" />
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
    </svg>
  );
}

function CartIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9.2" cy="19.5" r="1.4" />
      <circle cx="17.8" cy="19.5" r="1.4" />
      <path d="M3 4h2.2l2.1 10.6a1.8 1.8 0 0 0 1.8 1.4h8.6a1.8 1.8 0 0 0 1.75-1.35L21 8H6.1" />
    </svg>
  );
}

function SlidersIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
      <circle cx="9" cy="6" r="2" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
      <circle cx="10" cy="18" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CheckIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function UserIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8.2" r="3.6" />
      <path d="M5 19.5c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5" />
    </svg>
  );
}

function EyeIcon({ className, hidden }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {hidden ? (
        <>
          <path d="M10.7 5.2A9.9 9.9 0 0 1 12 5c6.2 0 10 7 10 7a16.8 16.8 0 0 1-3.1 4.1" />
          <path d="M6.4 6.5A17 17 0 0 0 2 12s3.8 7 10 7a9.7 9.7 0 0 0 4.3-1" />
          <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
          <path d="M3 3l18 18" />
        </>
      ) : (
        <>
          <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

function ArrowRightIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function Login() {
  const [selectedRole, setSelectedRole] = useState('cashier');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  function handleRoleSelect(roleId) {
    setSelectedRole(roleId);
    setStatusMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!selectedRole) {
      setStatusMessage('Please select Cashier or Admin before signing in.');
      return;
    }

    const roleLabel = selectedRole === 'admin' ? 'Admin' : 'Cashier';
    setStatusMessage(
      `Ready to sign in to the ${roleLabel} workspace. Authentication is not connected yet.`
    );
  }

  return (
    <main className="login-page">
      {/* Left branding panel (47%) */}
      <section className="login-brand-panel" aria-label="PhamCare Pharmacy overview">
        <div className="login-decor login-decor--dots" aria-hidden="true" />
        <div className="login-decor login-decor--ring-lg" aria-hidden="true" />
        <div className="login-decor login-decor--ring-sm" aria-hidden="true" />
        <div className="login-decor login-decor--glow" aria-hidden="true" />

        <div className="login-brand-panel__inner">
          <header className="login-brand">
            <span className="login-brand__icon" aria-hidden="true">
              <PlusMark className="login-brand__plus" />
            </span>
            <span className="login-brand__name">PhamCare Pharmacy</span>
          </header>

          <div className="login-hero">
            <p className="login-hero__eyebrow">PHARMACY OPERATIONS</p>
            <h1 className="login-hero__title">Care starts behind the counter.</h1>

            <div className="login-illustration" aria-hidden="true">
              <div className="login-illustration__outer">
                <div className="login-illustration__inner">
                  <PlusMark className="login-illustration__plus" />
                </div>
              </div>
            </div>
          </div>

          <footer className="login-brand-footer">
            <p className="login-brand-footer__description">
              One workspace for managing pharmacy sales, stock, and supplier orders.
            </p>
            <div className="login-brand-footer__meta">
              <span className="login-brand-footer__divider" aria-hidden="true" />
              <span>PHAMCARE / STAFF WORKSPACE</span>
            </div>
          </footer>
        </div>
      </section>

      {/* Right login card panel (53%) */}
      <section className="login-form-panel" aria-label="Staff sign in">
        <div className="login-card">
          <div className="login-badge">
            <LockIcon className="login-badge__icon" />
            <span>Staff access</span>
          </div>

          <div className="login-card__header">
            <h2 className="login-card__title">Sign in to PhamCare</h2>
            <p className="login-card__subtitle">
              Your staff role determines which workspace you can access.
            </p>
          </div>

          <fieldset className="login-roles">
            <legend className="login-sr-only">Select staff workspace</legend>
            {WORKSPACE_ROLES.map((role) => {
              const isSelected = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  className={`role-card${isSelected ? ' is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => handleRoleSelect(role.id)}
                >
                  <span className="role-card__icon" aria-hidden="true">
                    {role.id === 'cashier' ? (
                      <CartIcon className="role-card__svg" />
                    ) : (
                      <SlidersIcon className="role-card__svg" />
                    )}
                  </span>
                  <span className="role-card__label">{role.label}</span>
                  <span
                    className={`role-card__check${isSelected ? ' is-visible' : ''}`}
                    aria-hidden="true"
                  >
                    <CheckIcon className="role-card__check-svg" />
                  </span>
                </button>
              );
            })}
          </fieldset>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label className="login-field__label" htmlFor="login-username">
                Username
              </label>
              <div className="login-input-wrap">
                <UserIcon className="login-input-wrap__icon" />
                <input
                  id="login-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  placeholder="Enter your username."
                  value={username}
                  onChange={(event) => {
                    setUsername(event.target.value);
                    if (statusMessage) setStatusMessage('');
                  }}
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label className="login-field__label" htmlFor="login-password">
                Password
              </label>
              <div className="login-input-wrap">
                <LockIcon className="login-input-wrap__icon" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password."
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (statusMessage) setStatusMessage('');
                  }}
                  required
                />
                <button
                  type="button"
                  className="login-password-toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  <EyeIcon
                    className="login-password-toggle__icon"
                    hidden={showPassword}
                  />
                </button>
              </div>
            </div>

            <button className="login-submit" type="submit">
              <span>Sign in</span>
              <ArrowRightIcon className="login-submit__icon" />
            </button>

            {statusMessage && (
              <p className="login-status" role="status">
                {statusMessage}
              </p>
            )}
          </form>

          <p className="login-card__footer">
            Need access? Contact your pharmacy administrator.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
