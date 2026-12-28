import './Header.css';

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
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
              </svg>
            </label>

            <button className="header-icon-button" type="button" aria-label="Notifications">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 9.5a6 6 0 0 0-12 0c0 7-3 7-3 8.5h18c0-1.5-3-1.5-3-8.5Z" />
                <path d="M9.5 21h5" />
              </svg>
            </button>
          </div>

          <div className="header-user">
            <span className="header-user-name">Juan Dela Cruz</span>
            <div className="header-avatar" aria-label="Juan Dela Cruz profile" />
          </div>
        </div>
      </div>

    </header>
  )
}