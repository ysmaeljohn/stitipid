import { Header } from "../components/Header";
import { Navbar } from "../components/Navbar";
import "./Transactions.css";

export function Transactions() {
  return (
    <div className="transactions-page">
      <Navbar />
      <main className="transactions-main">
        <Header />
        <h1>Transactions</h1>
      </main>
    </div>
  )
}
    