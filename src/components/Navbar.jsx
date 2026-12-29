import { Link, useLocation } from 'react-router';
import { iconProps, navigationItems } from '../../utils/svgIcons';
import './Navbar.css'

function HelpIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="16" cy="16" r="12" />
      <path d="M12.5 12a3.6 3.6 0 1 1 6.2 2.5c-1.3 1.2-2.7 1.8-2.7 3.8M16 23h.01" />
    </svg>
  )
}

function ThemeIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="16" cy="16" r="12" />
      <path d="M16 4a12 12 0 0 0 0 24z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Navbar() {
  const { pathname } = useLocation();

  return (
    <aside className="navbar" aria-label="Main sidebar">
      <div className="navbar-brand">
        <img src="/images/StiTipid logo.png" alt="StiTipid logo" />
        <span>StiTipid</span>
      </div>

      <nav className="navbar-links" aria-label="Main navigation">
        {navigationItems.map(({ label, icon, link }) => {
          const active = pathname === link;

          return (
            <Link
              to={link}
              className={`navbar-button${active ? ' is-active' : ''}`}
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              key={label}
            >
              {icon}
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="navbar-footer">
        <button className="navbar-button" type="button" aria-label="Help">
          <HelpIcon />
          <span>Help</span>
        </button>
        <button className="navbar-button" type="button" aria-label="Toggle theme">
          <ThemeIcon />
          <span>Toggle theme</span>
        </button>
      </div>
    </aside>
  )
}
