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

        <DashboardPanels categoryBreakdown={categoryBreakdown} todaysExpenses={todaysExpenses} today={today} />
      </section>
    </div>
  );
}
