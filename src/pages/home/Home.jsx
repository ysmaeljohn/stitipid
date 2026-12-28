import { useState } from 'react';
import { Header } from '../../components/Header';
import { Navbar } from '../../components/Navbar';
import { Greetings } from './Greetings';
import { Cards } from './Cards';
import { DashboardPanels } from './DashboardPanels';
import { transactions } from '../../data/transactions';
import dayjs from 'dayjs';
import { getLocalDateString } from '../../../utils/getDate';
import './Home.css';

function getCategoryBreakdown(expenses) {
  // total for each category
  const totals = expenses.reduce((categories, transaction) => {
    categories.set(
      transaction.category,
      (categories.get(transaction.category) ?? 0) + transaction.amountValue,
    );
    return categories;
  }, new Map());

  // total expenses for the month
  const totalExpenses = expenses.reduce((total, transaction) => total + transaction.amountValue, 0);

  // converts Map into an array of objects with name, amount, and share properties, sorted by amount descending
  return [...totals.entries()]
    .map(([name, amount]) => ({
      name,
      amount,
      share: totalExpenses ? Math.round((amount / totalExpenses) * 100) : 0,
    }))
    .sort((first, second) => second.amount - first.amount);
}

export function Home() {
  const [selectedMonth, setSelectedMonth] = useState(() => dayjs().startOf('month'));
  const selectedMonthKey = selectedMonth.format('YYYY-MM');
  const currentMonthTransactions = transactions.filter((transaction) => (
    transaction.date.startsWith(selectedMonthKey)
  ));

  const expenses = currentMonthTransactions
    .filter((transaction) => transaction.direction === 'expense');

  const today = getLocalDateString();
  const todaysExpenses = transactions.filter((transaction) => (
    transaction.date === today && transaction.direction === 'expense'
  ));
  const categoryBreakdown = getCategoryBreakdown(expenses);

  function changeMonth(monthOffset) {
    setSelectedMonth((month) => month.add(monthOffset, 'month'));
  }

  return (
    <div className="home">
      <Navbar />
      <section className="home-main" aria-label="Financial overview">
        <Header />
        <Greetings selectedMonth={selectedMonth} onMonthChange={changeMonth} />

        <Cards selectedMonth={selectedMonth} />

        <DashboardPanels categoryBreakdown={categoryBreakdown} todaysExpenses={todaysExpenses} today={today} />
      </section>
    </div>
  );
}
