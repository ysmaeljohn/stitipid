import './Header.css'

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 5 5" />
    </svg>
  )
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 9.5a6 6 0 0 0-12 0c0 7-3 7-3 8.5h18c0-1.5-3-1.5-3-8.5Z" />
      <path d="M9.5 21h5" />
    </svg>
  )
}

export function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <div className="header-title">Home</div>

        <div className="header-actions">
          <div className="header-search-notif-container">
            <label className="header-search">
              <span className="sr-only">Search</span>
              <input type="search" placeholder="Search" />
              <SearchIcon />
            </label>

            <button className="header-icon-button" type="button" aria-label="Notifications">
              <BellIcon />
            </button>
          </div>

          <div className="header-user">
            <span className="header-user-name">Juan Dela Cruz</span>
            <div className="header-avatar" aria-label="Juan Dela Cruz profile" />
          </div>

        </div>
      </div>

      <div className="header-greeting">
        <h1>Good morning, <span>username</span>!</h1>
        <p>Have you received your stipend yet?</p>
        <time className="header-date" dateTime="2026-12-25">December 25, 2026</time>
      </div>

      <div className="header-divider" />

      <div className="header-motivation">
        <h2>Today&rsquo;s Motivation</h2>
        <blockquote>&ldquo;Pace matters less than refusing to quit.&rdquo;</blockquote>
      </div>
    </header>
  )
}