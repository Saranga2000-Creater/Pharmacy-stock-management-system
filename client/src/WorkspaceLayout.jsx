import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './WorkspaceLayout.css';

const ADMIN_NAV_ITEMS = [
  {
    id: 'selling-prices',
    label: 'Selling Prices',
    to: '/admin/selling-prices',
    icon: (
      <path d="M20.59 13.41 11 3.83A2.8 2.8 0 0 0 9 3H4a1 1 0 0 0-1 1v5a2.8 2.8 0 0 0 .83 2l9.58 9.59a2 2 0 0 0 2.83 0l4.35-4.35a2 2 0 0 0 0-2.83Z" />
    ),
  },
  {
    id: 'update',
    label: 'Update',
    to: '/admin/update',
    icon: (
      <>
        <rect x="4" y="4" width="16" height="6" rx="1" />
        <rect x="4" y="14" width="16" height="6" rx="1" />
      </>
    ),
  },
  {
    id: 'settings',
    label: 'Settings',
    to: '/admin/settings',
    icon: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
        <path d="M8 4v4M16 10v4M10 16v4" />
      </>
    ),
  },
  {
    id: 'add-products',
    label: 'Add Products',
    to: '/admin/add-products',
    icon: (
      <>
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m4.5 7.7 7.5 4.2 7.5-4.2M12 12v9M8 5.2l8 4.5" />
      </>
    ),
  },
  {
    id: 'analyze',
    label: 'Analyze',
    to: '/admin/analyze',
    icon: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </>
    ),
  },
];

const CASHIER_NAV_ITEMS = [
  {
    id: 'catalog',
    label: 'Catalog',
    to: '/cashier/catalog',
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </>
    ),
  },
  {
    id: 'checkout',
    label: 'Checkout',
    to: '/cashier/checkout',
    icon: (
      <>
        <circle cx="9" cy="20" r="1" />
        <circle cx="19" cy="20" r="1" />
        <path d="M2 3h2l2.4 12.2a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6L22 7H5" />
      </>
    ),
  },
  {
    id: 'receipts',
    label: 'Receipts',
    to: '/cashier/receipts',
    icon: (
      <>
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
        <path d="M9 8h6M9 12h6" />
      </>
    ),
  },
  {
    id: 'supply',
    label: 'Supply',
    to: '/cashier/supply',
    icon: (
      <>
        <path d="m12 3 9 4.5v9L12 21l-9-4.5v-9L12 3Z" />
        <path d="m3.5 7.7 8.5 4.5 8.5-4.5M12 12.2V21" />
      </>
    ),
  },
  {
    id: 'analyze',
    label: 'Analyze',
    to: '/cashier/analyze',
    icon: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </>
    ),
  },
];

const WORKSPACE_CONFIG = {
  admin: {
    ariaLabel: 'Admin navigation',
    sectionLabel: 'Admin workspace',
    brandTo: '/admin/add-products',
    drawerId: 'admin-sidebar-drawer',
    items: ADMIN_NAV_ITEMS,
  },
  cashier: {
    ariaLabel: 'Cashier navigation',
    sectionLabel: 'Cashier workspace',
    brandTo: '/cashier/catalog',
    drawerId: 'cashier-sidebar-drawer',
    items: CASHIER_NAV_ITEMS,
  },
};

function BrandLink({ to, onClick }) {
  return (
    <NavLink
      className="workspace-sidebar__brand"
      to={to}
      aria-label="PharmaCare home"
      onClick={onClick}
    >
      <span className="workspace-sidebar__brand-mark" aria-hidden="true">
        +
      </span>
      <span className="workspace-sidebar__brand-name">
        PharmaCare
        <span className="workspace-sidebar__brand-caption">PHARMACY</span>
      </span>
    </NavLink>
  );
}

export function WorkspaceSidebar({
  workspace = 'admin',
  isMenuOpen = false,
  onToggleMenu,
  onCloseMenu,
}) {
  const config = WORKSPACE_CONFIG[workspace] ?? WORKSPACE_CONFIG.admin;

  return (
    <>
      {/* Compact mobile/tablet bar with hamburger toggle */}
      <div className="workspace-mobile-bar">
        <BrandLink to={config.brandTo} onClick={onCloseMenu} />

        <button
          type="button"
          className="workspace-sidebar__toggle"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls={config.drawerId}
          onClick={onToggleMenu}
        >
          <svg
            className="workspace-sidebar__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Overlay backdrop on phone and tablet */}
      {isMenuOpen && (
        <button
          type="button"
          className="workspace-sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={onCloseMenu}
        />
      )}

      {/* Fixed/static desktop sidebar and slide-over mobile/tablet drawer */}
      <aside
        id={config.drawerId}
        className={`workspace-sidebar${isMenuOpen ? ' is-open' : ''}`}
        aria-label={config.ariaLabel}
      >
        <div className="workspace-sidebar__header">
          <BrandLink to={config.brandTo} onClick={onCloseMenu} />

          <button
            type="button"
            className="workspace-sidebar__close"
            aria-label="Close navigation menu"
            onClick={onCloseMenu}
          >
            <svg
              className="workspace-sidebar__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="workspace-sidebar__navigation">
          <p className="workspace-sidebar__section-label">
            {config.sectionLabel}
          </p>
          {config.items.map(({ id, label, to, icon }) => (
            <NavLink
              className={({ isActive }) =>
                `workspace-sidebar__link${isActive ? ' is-active' : ''}`
              }
              to={to}
              key={id}
              onClick={onCloseMenu}
            >
              <svg
                className="workspace-sidebar__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {icon}
              </svg>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <NavLink
          className="workspace-sidebar__sign-out"
          to="/logout"
          onClick={onCloseMenu}
        >
          <svg
            className="workspace-sidebar__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 17l5-5-5-5M15 12H3" />
            <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
          </svg>
          <span>Sign out</span>
        </NavLink>
      </aside>
    </>
  );
}

function WorkspaceLayout({ workspace = 'admin' }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  function handleToggleMenu() {
    setIsMenuOpen((previous) => !previous);
  }

  function handleCloseMenu() {
    setIsMenuOpen(false);
  }

  return (
    <div className="workspace-layout">
      <WorkspaceSidebar
        workspace={workspace}
        isMenuOpen={isMenuOpen}
        onToggleMenu={handleToggleMenu}
        onCloseMenu={handleCloseMenu}
      />

      <div className="workspace-layout__content">
        <Outlet />
      </div>
    </div>
  );
}

export default WorkspaceLayout;
