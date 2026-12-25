import { NavLink } from 'react-router-dom'
import './adminDashoard.css'

const navigationItems = [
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
]

function AdminDashoard() {
  return (
    <aside className="admin-sidebar" aria-label="Admin navigation">
      <NavLink
        className="admin-sidebar__brand"
        to="/admin/add-products"
        aria-label="PharmaCare home"
      >
        <span className="admin-sidebar__brand-mark" aria-hidden="true">
          +
        </span>
        <span className="admin-sidebar__brand-name">
          PharmaCare
          <span className="admin-sidebar__brand-caption">PHARMACY</span>
        </span>
      </NavLink>

      <nav className="admin-sidebar__navigation">
        <p className="admin-sidebar__section-label">Admin workspace</p>
        {navigationItems.map(({ id, label, to, icon }) => (
          <NavLink
            className={({ isActive }) =>
              `admin-sidebar__link${isActive ? ' is-active' : ''}`
            }
            to={to}
            key={id}
          >
            <svg
              className="admin-sidebar__icon"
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

      <NavLink className="admin-sidebar__sign-out" to="/logout">
        <svg
          className="admin-sidebar__icon"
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
  )
}

export default AdminDashoard
