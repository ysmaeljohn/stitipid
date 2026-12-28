import { CategoryBreakdown } from './CategoryBreakdown';
import { RecentExpenses } from './RecentExpenses';
import './DashboardPanels.css';

export function DashboardPanels({ categoryBreakdown, todaysExpenses, today }) {
  return (
    <section className="dashboard-panels" aria-label="Spending activity">
      <CategoryBreakdown categoryBreakdown={categoryBreakdown} />
      <RecentExpenses todaysExpenses={todaysExpenses} today={today} />
    </section>
  )
}