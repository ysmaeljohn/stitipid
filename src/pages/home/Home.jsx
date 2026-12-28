import { Header } from '../../components/Header';
import { Navbar } from '../../components/Navbar';
import { openingBalance, transactions } from '../../data/transactions';
import { Greetings } from './Greetings';
import './Home.css';

const currencyFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  minimumFractionDigits: 2,
});

function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}

function FlowIcon({ direction }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {direction === 'up' ? (
        <path d="M7 17 17 7M7 7h10v10" />
      ) : direction === 'down' ? (
        <path d="m7 7 10 10M7 17h10V7" />
      ) : (
        <>
          <rect x="3.5" y="6" width="17" height="13" rx="2.5" />
          <path d="M3.5 10h17m-5 5h2" />
        </>
      )}
    </svg>
  );
}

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
  const currentDate = new Date();
  const currentMonthLabel = new Intl.DateTimeFormat('en', {
    month: 'long',
    year: 'numeric',
  }).format(currentDate);
  const currentMonthKey = `${currentDate.getFullYear()}-${String(
    currentDate.getMonth() + 1,
  ).padStart(2, '0')}`;
  const currentMonthTransactions = transactions.filter((transaction) => (
    transaction.date.startsWith(currentMonthKey)
  ));
  const income = currentMonthTransactions
    .filter((transaction) => transaction.direction === 'income')
    .reduce((total, transaction) => total + transaction.amountValue, 0);
  const expenses = currentMonthTransactions
    .filter((transaction) => transaction.direction === 'expense');
  const expenseTotal = expenses.reduce((total, transaction) => total + transaction.amountValue, 0);
  const allCompletedIncome = transactions
    .filter((transaction) => transaction.direction === 'income')
    .reduce((total, transaction) => total + transaction.amountValue, 0);
  const allCompletedExpenses = transactions
    .filter((transaction) => transaction.direction === 'expense')
    .reduce((total, transaction) => total + transaction.amountValue, 0);
  const balance = openingBalance + allCompletedIncome - allCompletedExpenses;
  const today = getLocalDateString(new Date());
  const todaysExpenses = expenses.filter((transaction) => transaction.date === today);
  const categoryBreakdown = getCategoryBreakdown(expenses);
  const summaryCards = [
    {
      label: 'Balance',
      amount: balance,
      period: `As of ${currentMonthLabel}`,
      detail: 'Available balance',
      icon: 'balance',
      type: 'balance',
    },
    {
      label: 'Income',
      amount: income,
      period: currentMonthLabel,
      detail: 'Completed incoming transactions',
      icon: 'up',
      type: 'income',
    },
    {
      label: 'Expenses',
      amount: expenseTotal,
      period: currentMonthLabel,
      detail: 'Completed outgoing transactions',
      icon: 'down',
      type: 'expenses',
    },
  ];

  return (
    <main className="home">
      <Navbar />
      <section className="home-main" aria-label="Financial overview">
        <Header />
        <Greetings />

        <section className="summary-grid" aria-label="Balance, income, and expenses">
          {summaryCards.map(({ label, amount, period, detail, icon, type }) => (
            <article className={`summary-card summary-${type}`} key={label}>
              <div className="summary-card-top">
                <div>
                  <h2>{label}</h2>
                  <p className="summary-period">{period}</p>
                </div>
                <span className="summary-icon">
                  <FlowIcon direction={icon} />
                </span>
              </div>
              <p className="summary-amount">{formatCurrency(amount)}</p>
              <p className="summary-detail">{detail}</p>
            </article>
          ))}
        </section>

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
                    {new Intl.DateTimeFormat('en', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    }).format(new Date(`${today}T00:00:00`))}
                  </time>
                </p>
              </div>
              <span className="card-heading-icon expense-heading-icon" aria-hidden="true">
                <FlowIcon direction="down" />
              </span>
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
    </main>
  );
}
