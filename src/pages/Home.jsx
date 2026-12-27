import { Navbar } from '../components/Navbar';
import './Home.css';

const categories = [
  { name: 'School', change: '+ 0.5%', share: '30%', fill: '30%', trend: 'positive' },
  { name: 'Family', change: '- 0.6%', share: '70%', fill: '70%', trend: 'negative' },
];

const recentExpenses = [
  { name: 'Spotify Premium', amount: '- ₱ 89' },
  { name: 'Netflix', amount: '- ₱ 279' },
];

export function Home() {
  return (
    <main className="home">
      <Navbar />
      <section className="home-main" aria-label="Financial overview">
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

        <div className="greeting-container">
          <h1 className="greeting">Good morning, <span>username</span>!</h1>
          <p className="hook">Have you received your stipend yet?</p>
        </div>

        <article className="content-card balance-card">
          <h2>Net Worth</h2>
          <p className="balance-amount">₱ 0.00</p>
          <p className="balance-change">
            <span className="balance-change positive">+ ₱ 0.00</span> from last month
          </p>
          <p className="balance-date">
            <time dateTime="2026-12-25">as of December 25, 2026</time>
          </p>
        </article>

        <article className="content-card category-card">
          <h2>Category Breakdown</h2>
          <div className="category-list">
            {categories.map(({ name, share, fill }) => (
              <div
                className="category-meter"
                key={name}
                role="meter"
                aria-label={`${name} share`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Number.parseInt(share, 10)}
              >
                <div className="category-fill" style={{ width: fill }} aria-hidden="true" />
                <span className="category-name">{name}</span>
                <span className="category-share">{share}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="content-card expenses-card">
          <h2>Recent Expenses</h2>
          <ul className="expense-list">
            {recentExpenses.map(({ name, amount }) => (
              <li className="expense-item" key={name}>
                <span>{name}</span>
                <span className="expense-amount">{amount}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  )
}