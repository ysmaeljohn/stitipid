import dayjs from 'dayjs';
import './Greetings.css';

export function Greetings({ selectedMonth, onMonthChange }) {
  const now = dayjs();
  const hour = now.hour();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="greeting-container">
      <div>
        <h1 className="greeting">{greeting}, <span>Juan</span>!</h1>
        <p className="hook">Have you received your stipend yet?</p>
      </div>
      <div className="greeting-month-control" aria-label="Dashboard month">
        <button
          className="month-navigation-button"
          type="button"
          aria-label="Previous month"
          onClick={() => onMonthChange(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m15 18-6-6 6-6M9 12h10" />
          </svg>
        </button>
        <time dateTime={selectedMonth.format('YYYY-MM')}>
          {selectedMonth.format('MMMM YYYY')}
        </time>
        <button
          className="month-navigation-button"
          type="button"
          aria-label="Next month"
          onClick={() => onMonthChange(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 18 6-6-6-6m6 6H5" />
          </svg>
        </button>
      </div>
    </div>
  )
}