import { Link, useLocation } from 'react-router';
import './Navbar.css'

const iconProps = {
  viewBox: '0 0 32 32',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const navigationItems = [
  {
    label: 'Home',
    link: '/',
    icon: (
      <svg {...iconProps}>
        <path d="M4.5 14.5 16 4.75l11.5 9.75" />
        <path d="M7.5 13v13.5h17V13M12.5 26.5v-8h7v8" />
      </svg>
    ),
  },
  {
    label: 'Transactions',
    link: '/transactions',
    icon: (
      <svg {...iconProps}>
        <path d="M4 11h22m0 0-6-6m6 6-6 6M28 21H6m0 0 6-6m-6 6 6 6" />
      </svg>
    ),
  },
  {
    label: 'Cards',
    link: '/cards',
    icon: (
      <svg {...iconProps}>
        <rect x="2.5" y="6" width="27" height="20" rx="3" />
        <path d="M3 12h26M8 18h7" />
      </svg>
    ),
  },
  {
    label: 'Savings goals',
    link: '/savings-goals',
    icon: (
      <svg {...iconProps}>
        <path d="M23.5 5.5A13 13 0 1 0 28 15" />
        <path d="M19.5 8.5a8.5 8.5 0 1 0 4 7.2" />
        <circle cx="16" cy="16" r="3" />
        <path d="m18.2 13.8 9-9m-5 0h5v5" />
      </svg>
    ),
  },
  {
    label: 'Withdraw',
    link: '/withdraw',
    icon: (
      <svg {...iconProps}>
        <rect x="2.5" y="4.5" width="27" height="16" rx="1" />
        <circle cx="16" cy="12.5" r="2.5" />
        <path d="M16 21v8m-4-4 4 4 4-4" />
      </svg>
    ),
  },
  {
    label: 'Wallet',
    link: '/wallet',
    icon: (
      <svg {...iconProps}>
        <rect x="7" y="4" width="22" height="17" rx="2" />
        <rect x="3" y="11" width="22" height="17" rx="2" />
        <path d="M6 16h16" />
        <circle cx="14" cy="19.5" r="2.5" />
        <path d="M6 13h.01M22 26h.01M26 7h.01" />
      </svg>
    ),
  }, {
    label: 'User',
    link: '/user',
    icon: (
      <svg {...iconProps}>
        <circle cx="16" cy="10" r="6" />
        <path d="M4.5 27v-3a7 7 0 0 1 7-7h9a7 7 0 0 1 7 7v3z" />
      </svg>
    ),
  }
]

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
      <div className="navbar-avatar" aria-hidden="true">
        <img src="/images/StiTipid logo.png" alt="StiTipid logo" />
      </div>

      <nav className="navbar-links" aria-label="Main navigation">
        {navigationItems.map(({ label, icon, link}) => {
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
            </Link>
          );
        })}
      </nav>

      <div className="navbar-footer">
        <button className="navbar-button" type="button" aria-label="Help">
          <HelpIcon />
        </button>
        <button className="navbar-button" type="button" aria-label="Toggle theme">
          <ThemeIcon />
        </button>
      </div>
    </aside>
  )
}
