import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
  const [loginMessage, setLoginMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setLoginMessage('Sign-in authentication is not connected yet. Use a workspace preview below.');
  }

  return (
    <main className="login-page">
      <section className="login-panel" aria-label="PharmaCare sign in">
        <div className="login-panel__intro">
          <Link className="login-brand" to="/" aria-label="PharmaCare home">
            <span className="login-brand__mark" aria-hidden="true">+</span>
            <span>
              PharmaCare
              <small>PHARMACY MANAGEMENT</small>
            </span>
          </Link>

          <div className="login-intro-copy">
            <span className="login-eyebrow">YOUR PHARMACY, IN SYNC</span>
            <h1>Care for your store starts here.</h1>
            <p>Manage inventory and keep every checkout running smoothly.</p>
          </div>

          <div className="login-note">
            <span className="login-note__check" aria-hidden="true">✓</span>
            <span>One clear view of your pharmacy</span>
          </div>
        </div>

        <div className="login-form-panel">
          <div className="login-form-heading">
            <span className="login-eyebrow">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your details to access your workspace.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="you@pharmacy.com"
              required
            />

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
            />

            <button className="login-submit" type="submit">Sign in</button>
          </form>
          {loginMessage && <p className="login-message" role="status">{loginMessage}</p>}

          <div className="login-preview">
            <span className="login-preview__label">DEVELOPMENT PREVIEW</span>
            <p>Choose a workspace to continue without signing in.</p>
            <div className="login-preview__actions">
              <Link className="workspace-choice workspace-choice--cashier" to="/cashier/catalog">
                Cashier workspace
                <span aria-hidden="true">→</span>
              </Link>
              <Link className="workspace-choice workspace-choice--admin" to="/admin/add-products">
                Admin workspace
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <footer className="login-footer">PharmaCare · Pharmacy management system</footer>
    </main>
  );
}

export default Login;
