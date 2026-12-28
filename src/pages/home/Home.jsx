import { Header } from '../../components/Header';
import { Navbar } from '../../components/Navbar';
import { Greetings } from './Greetings';
import { Cards } from './Cards';
import { transactions } from '../../data/transactions';
import dayjs from 'dayjs';
import { formatCurrency } from '../../../utils/formatCurrency';
import { getLocalDateString } from '../../../utils/getDate';
import './Home.css';

function getCategoryBreakdown(expenses) {
  const totals = expenses.reduce((categories, transaction) => {
    categories.set(
      transaction.category,
      (categories.get(transaction.category) ?? 0) + transaction.amountValue,
    );
    return categories;
  }, new Map());

  const totalExpenses = expenses.reduce((total, transaction) => total + transaction.amountValue, 0);

  return [...totals.entries()]
    .map(([name, amount]) => ({
      name,
      amount,
      share: totalExpenses ? Math.round((amount / totalExpenses) * 100) : 0,
    }))
    .sort((first, second) => second.amount - first.amount);
}

export function Home() {
  const currentDate = dayjs();

  const currentMonthKey = currentDate.format('YYYY-MM');
  const currentMonthTransactions = transactions.filter((transaction) => (
    transaction.date.startsWith(currentMonthKey)
  ));

  const expenses = currentMonthTransactions
    .filter((transaction) => transaction.direction === 'expense');



  const today = getLocalDateString();
  const todaysExpenses = expenses.filter((transaction) => transaction.date === today);
  const categoryBreakdown = getCategoryBreakdown(expenses);

  return (
    <div className="home">
      <Navbar />
      <section className="home-main" aria-label="Financial overview">
        <Header />
        <Greetings />

        <Cards/>

        <section className="dashboard-panels" aria-label="Spending activity">
          <article className="dashboard-card category-card">
            <div className="dashboard-card-heading">
              <div>
                <h2>Category Breakdown</h2>
                <p>Completed expenses by category</p>
              </div>
              <span className="card-heading-icon" aria-hidden="true">%</span>
            </div>
            {categoryBreakdown.length > 0 ? (
              <ul className="category-list">
                {categoryBreakdown.map(({ name, amount, share }) => (
                  <li className="category-item" key={name}>
                    <div className="category-item-heading">
                      <span className="category-name">
                        <span className={`category-dot category-${name.toLowerCase()}`} />
                        {name}
                      </span>
                      <span className="category-total">{formatCurrency(amount)}</span>
                    </div>
                    <div
                      className="category-meter"
                      role="meter"
                      aria-label={`${name} share of expenses`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={share}
                    >
                      <span
                        className={`category-fill category-${name.toLowerCase()}`}
                        style={{ width: `${share}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="dashboard-empty">Your spending categories will appear here.</p>
            )}
          </article>

          <article className="dashboard-card expenses-card">
            <div className="dashboard-card-heading">
              <div>
                <h2>Recent Expenses</h2>
                <p>
                  <time dateTime={today}>
                    {dayjs(today).format('dddd, MMMM D')}
                  </time>
                </p>
              </div>

            </div>
            {todaysExpenses.length > 0 ? (
              <ul className="expense-list">
                {todaysExpenses.map((transaction) => (
                  <li className="expense-item" key={transaction.id}>
                    <span className="expense-item-icon" aria-hidden="true">
                      {transaction.initials}
                    </span>
                    <span className="expense-item-details">
                      <span className="expense-name">{transaction.name}</span>
                      <span className="expense-category">{transaction.category}</span>
                    </span>
                    <span className="expense-amount">
                      − {formatCurrency(transaction.amountValue)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="dashboard-empty">
                No expenses recorded today. Today&apos;s completed expenses will appear here.
              </p>
            )}
          </article>
        </section>
      </section>
    </div>
  );
}
