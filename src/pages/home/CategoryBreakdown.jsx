import { formatCurrency } from '../../../utils/formatCurrency';
import './CategoryBreakdown.css';

export function CategoryBreakdown({ categoryBreakdown }) {
  return (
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
  )
}