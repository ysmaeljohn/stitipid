import './Greetings.css';

export function Greetings() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="greeting-container">
      <div>
        <h1 className="greeting">{greeting}, <span>Juan</span>!</h1>
        <p className="hook">Here&apos;s your money at a glance for today.</p>
      </div>
      <span className="greeting-date">
        {new Intl.DateTimeFormat('en', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        }).format(new Date())}
      </span>
    </div>
  )
}