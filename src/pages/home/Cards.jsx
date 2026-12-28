import { openingBalance, transactions } from '../../data/transactions';
import { savings } from '../../data/savings';
import dayjs from 'dayjs';
import { formatCurrency } from '../../../utils/formatCurrency';
import './Cards.css';

function FlowIcon({ direction }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {direction === 'up' ? (
        <path d="M7 17 17 7M7 7h10v10" />
      ) : direction === 'down' ? (
        <path d="m7 7 10 10M7 17h10V7" />
      ) : direction === 'savings' ? (
        <>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
          <path d="m14.1 9.9 5-5m-1 0h1v1" />
        </>
      ) : (
        <>
          <rect x="3.5" y="6" width="17" height="13" rx="2.5" />
          <path d="M3.5 10h17m-5 5h2" />
        </>
      )}
    </svg>
  );
}

export function Cards({ selectedMonth }) {
  const allCompletedIncome = transactions
    .filter((transaction) => transaction.direction === 'income')
    .reduce((total, transaction) => total + transaction.amountValue, 0);
  const allCompletedExpenses = transactions
    .filter((transaction) => transaction.direction === 'expense')
    .reduce((total, transaction) => total + transaction.amountValue, 0);
  const currentMonthLabel = selectedMonth.format('MMMM YYYY');
  const currentMonthKey = selectedMonth.format('YYYY-MM');
  const currentBalancePeriod = dayjs().format('MMMM YYYY');
  const currentMonthTransactions = transactions.filter((transaction) => (
    transaction.date.startsWith(currentMonthKey)
  ));
  const income = currentMonthTransactions
    .filter((transaction) => transaction.direction === 'income')
    .reduce((total, transaction) => total + transaction.amountValue, 0);
  const expenses = currentMonthTransactions
    .filter((transaction) => transaction.direction === 'expense');
  const expenseTotal = expenses.reduce((total, transaction) => total + transaction.amountValue, 0);
  const balance = openingBalance + allCompletedIncome - allCompletedExpenses;
  const totalSaved = savings.reduce((total, goal) => total + goal.savedAmount, 0);

  const summaryCards = [
    {
      label: 'Balance',
      amount: balance,
      period: `As of ${currentBalancePeriod}`,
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
    {
      label: 'Net Saved',
      amount: totalSaved,
      period: 'Across all goals',
      detail: 'Total saved toward your goals',
      icon: 'savings',
      type: 'saved',
    },
  ];

  return (
    <div className="summary-grid" aria-label="Balance, income, expenses, and net saved">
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
    </div>
  )
}