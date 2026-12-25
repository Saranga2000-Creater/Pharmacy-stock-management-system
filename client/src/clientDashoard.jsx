import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './clientDashoard.css'

const navigationItems = [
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
]

function ClientDashoard() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function handleToggleMenu() {
    setIsMenuOpen((previous) => !previous)
  }

  function handleCloseMenu() {
    setIsMenuOpen(false)
  }

  return (
    <aside
      className={`cashier-sidebar${isMenuOpen ? ' is-open' : ''}`}
      aria-label="Cashier navigation"
    >
      <div className="cashier-sidebar__top">
        <NavLink
          className="cashier-sidebar__brand"
          to="/cashier/catalog"
          aria-label="PharmaCare home"
          onClick={handleCloseMenu}
        >
          <span className="cashier-sidebar__brand-mark" aria-hidden="true">
            +
          </span>
          <span className="cashier-sidebar__brand-name">
            PharmaCare
            <span className="cashier-sidebar__brand-caption">PHARMACY</span>
          </span>
        </NavLink>

        <button
          type="button"
          className="cashier-sidebar__toggle"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="cashier-sidebar-menu"
          onClick={handleToggleMenu}
        >
          <svg
            className="cashier-sidebar__icon"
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

      <div id="cashier-sidebar-menu" className="cashier-sidebar__menu">
        <nav className="cashier-sidebar__navigation">
          <p className="cashier-sidebar__section-label">Cashier workspace</p>
          {navigationItems.map(({ id, label, to, icon }) => (
            <NavLink
              className={({ isActive }) =>
                `cashier-sidebar__link${isActive ? ' is-active' : ''}`
              }
              to={to}
              key={id}
              onClick={handleCloseMenu}
            >
              <svg
                className="cashier-sidebar__icon"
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
          className="cashier-sidebar__sign-out"
          to="/logout"
          onClick={handleCloseMenu}
        >
          <svg
            className="cashier-sidebar__icon"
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
      </div>
    </aside>
  )
}

export default ClientDashoard
