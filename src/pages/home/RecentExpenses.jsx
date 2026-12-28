import dayjs from 'dayjs';
import { formatCurrency } from '../../../utils/formatCurrency';

export function RecentExpenses({ todaysExpenses, today }) {
  return (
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
  )
}