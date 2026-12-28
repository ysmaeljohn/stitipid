import { useState } from "react";
import { Header } from "../../components/Header";
import { Navbar } from "../../components/Navbar";
import { NewTransaction } from "./NewTransaction";
import { transactions } from "../../data/transactions";
import { formatCurrency } from "../../../utils/formatCurrency";
import { formatTransactionDate } from "../../../utils/formatTransactionDate";
import { exportCSVTransactions } from "../../../utils/csvExport";
import "./Transactions.css";

export function Transactions() {
  const [transactionRows, setTransactionRows] = useState(transactions);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const categories = [...new Set(transactionRows.map((transaction) => transaction.category))].sort();
  const methods = [...new Set(transactionRows.map((transaction) => transaction.method))].sort();

  const filteredTransactions = transactionRows.filter((transaction) => (
    (!selectedDate || transaction.date === selectedDate)
    && (!selectedMethod || transaction.method === selectedMethod)
    && (!selectedCategory || transaction.category === selectedCategory)
  ));
  const hasFilters = selectedDate || selectedMethod || selectedCategory;

  function handleAddTransaction(transaction) {
    setTransactionRows((rows) => [transaction, ...rows]);
    setSelectedDate("");
    setSelectedMethod("");
    setSelectedCategory("");
    setFiltersOpen(false);
  }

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

        <div className="transactions-workspace">
          <NewTransaction
            categories={categories}
            methods={methods}
            onAddTransaction={handleAddTransaction}
          />
          <section className="activity-section" aria-labelledby="activity-title">
            <div className="activity-toolbar">
              <div className="activity-heading">
                <h2 id="activity-title">All Activity</h2>
                <p>Review your income, expenses, and transfers.</p>
              </div>
              <div className="activity-actions">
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
                      <label className="activity-date">
                        Date
                        <input
                          type="date"
                          aria-label="Filter by date"
                          value={selectedDate}
                          onChange={(event) => setSelectedDate(event.target.value)}
                        />
                      </label>
                      <label>
                        Method
                        <select
                          value={selectedMethod}
                          onChange={(event) => setSelectedMethod(event.target.value)}
                        >
                          <option value="">All methods</option>
                          {methods.map((method) => (
                            <option value={method} key={method}>{method}</option>
                          ))}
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
                  onClick={() => exportCSVTransactions(filteredTransactions)}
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
                            {transaction.description && (
                              <span className="recipient-method">{transaction.description}</span>
                            )}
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
              Showing {filteredTransactions.length} of {transactionRows.length} transactions
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
