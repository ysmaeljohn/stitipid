import { Navbar } from '../../components/Navbar';
import { Header } from '../../components/Header';
import { Greetings } from './Greetings';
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
        <Header />
        <Greetings />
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