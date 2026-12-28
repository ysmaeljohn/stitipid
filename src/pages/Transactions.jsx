import { useState } from "react";
import { Header } from "../components/Header";
import { Navbar } from "../components/Navbar";
import { transactions } from "../data/transactions";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatTransactionDate } from "../../utils/formatDate";
import "./Transactions.css";

function exportTransactions(rows) {
  const columns = ["Date occurred", "Method", "Category", "Type", "Amount"];
  const csvValue = (value) => `"${String(value).replaceAll('"', '""')}"`;
  const csv = [
    columns,
    ...rows.map(({ date, method, category, type, amountValue }) => [
      date,
      method,
      category,
      type,
      formatCurrency(amountValue),
    ]),
  ]
    .map((row) => row.map(csvValue).join(","))
    .join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const downloadLink = document.createElement("a");

  downloadLink.href = url;
  downloadLink.download = "transactions.csv";
  downloadLink.click();
  URL.revokeObjectURL(url);
}

export function Transactions() {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const categories = [...new Set(transactions.map((transaction) => transaction.category))].sort();

  const filteredTransactions = transactions.filter((transaction) => (
    (!selectedDate || transaction.date === selectedDate)
    && (!selectedMethod || transaction.method === selectedMethod)
    && (!selectedCategory || transaction.category === selectedCategory)
  ));
  const hasFilters = selectedDate || selectedMethod || selectedCategory;

  function clearFilters() {
    setSelectedDate("");
    setSelectedMethod("");
    setSelectedCategory("");
  }

  return (
    <div className="transactions-page">
      <Navbar />
      <main className="transactions-main">
        <Header />
        <div className="transactions-title">
          <h1>Transactions</h1>
          <h2>All transactions history</h2>
        </div>

        <section className="activity-section" aria-labelledby="activity-title">
          <div className="activity-toolbar">
            <h2 id="activity-title">All Activity</h2>
            <div className="activity-actions">
              <label className="activity-date">
                <span className="sr-only">Filter transactions by date</span>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(event) => setSelectedDate(event.target.value)}
                />
              </label>

              <div className="filter-control">
                <button
                  className={`activity-button filter-button${filtersOpen ? " is-open" : ""}`}
                  type="button"
                  aria-expanded={filtersOpen}
                  aria-controls="transaction-filters"
                  onClick={() => setFiltersOpen((open) => !open)}
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 5h14M5.5 10h9M8 15h4" />
                  </svg>
                  Filter
                  {hasFilters && <span className="filter-indicator" aria-label="Filters active" />}
                </button>
                {filtersOpen && (
                  <div className="filter-popover" id="transaction-filters">
                    <label>
                      Method
                      <select
                        value={selectedMethod}
                        onChange={(event) => setSelectedMethod(event.target.value)}
                      >
                        <option value="">All methods</option>
                        <option value="Apple Pay">Apple Pay</option>
                        <option value="Google Pay">Google Pay</option>
                        <option value="PayPal">PayPal</option>
                        <option value="Amazon Pay">Amazon Pay</option>
                      </select>
                    </label>
                    <label>
                      Category
                      <select
                        value={selectedCategory}
                        onChange={(event) => setSelectedCategory(event.target.value)}
                      >
                        <option value="">All categories</option>
                        {categories.map((category) => (
                          <option value={category} key={category}>{category}</option>
                        ))}
                      </select>
                    </label>
                    {hasFilters && (
                      <button className="clear-filters" type="button" onClick={clearFilters}>
                        Clear filters
                      </button>
                    )}
                  </div>
                )}
              </div>

              <button
                className="activity-button export-button"
                type="button"
                onClick={() => exportTransactions(filteredTransactions)}
              >
                Export CSV
              </button>
            </div>
          </div>

          <div className="activity-table-wrap">
            <table className="activity-table">
              <thead>
                <tr>
                  <th scope="col">Date occurred</th>
                  <th scope="col">Method</th>
                  <th scope="col">Category</th>
                  <th scope="col">Type</th>
                  <th className="amount-heading" scope="col">Amount</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td className="transaction-date">
                      <time dateTime={transaction.date}>
                        {formatTransactionDate(transaction.date)}
                      </time>
                    </td>
                    <td>
                      <div className="transaction-recipient">
                        <span className="method-avatar" aria-hidden="true">
                          {transaction.initials}
                        </span>
                        <span>
                          <span className="recipient-name">{transaction.method}</span>
                        </span>
                      </div>
                    </td>
                    <td className="transaction-category">{transaction.category}</td>
                    <td>
                      <span className={`transaction-type type-${transaction.type}`}>
                        {transaction.type}
                      </span>
                    </td>
                    <td className={`transaction-amount amount-${transaction.type}`}>
                      {transaction.type === "expense" && "− "}
                      {transaction.type === "income" && "+ "}
                      {formatCurrency(transaction.amountValue)}
                    </td>
                  </tr>
                ))}
                {filteredTransactions.length === 0 && (
                  <tr>
                    <td className="empty-activity" colSpan="5">
                      No transactions match these filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="activity-count" aria-live="polite">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </p>
        </section>
      </main>
    </div>
  );
}
