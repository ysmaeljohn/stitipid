import dayjs from 'dayjs';
import './Greetings.css';

export function Greetings() {
  const now = dayjs();
  const hour = now.hour();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="greeting-container">
      <div>
        <h1 className="greeting">{greeting}, <span>Juan</span>!</h1>
        <p className="hook">Here&apos;s your money at a glance for today.</p>
      </div>
      <span className="greeting-date">
        {now.format('dddd, MMMM D')}
      </span>
    </div>
  )
}