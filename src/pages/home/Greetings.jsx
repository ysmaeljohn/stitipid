import './Greetings.css';

export function Greetings() {
  return (
    <div className="greeting-container">
      <h1 className="greeting">Good morning, <span>username</span>!</h1>
      <p className="hook">Have you received your stipend yet?</p>
    </div>
  )
}