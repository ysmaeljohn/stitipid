export const iconProps = {
  viewBox: '0 0 32 32',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const navigationItems = [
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
    label: 'Savings Goals',
    link: '/savings',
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
    label: 'Accounts',
    link: '/accounts',
    icon: (
      <svg {...iconProps}>
        <rect x="2.5" y="6" width="27" height="20" rx="3" />
        <path d="M3 12h26M8 18h7" />
      </svg>
    ),
  },
  {
    label: 'Profile',
    link: '/profile',
    icon: (
      <svg {...iconProps}>
        <circle cx="16" cy="10" r="6" />
        <path d="M4.5 27v-3a7 7 0 0 1 7-7h9a7 7 0 0 1 7 7v3z" />
      </svg>
    ),
  }
]