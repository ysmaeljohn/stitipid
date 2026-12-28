import { useState } from "react";
import dayjs from "dayjs";
import "./NewTransaction.css";

let nextTransactionId = 0;

export function NewTransaction({ categories, methods, onAddTransaction }) {
  const [formData, setFormData] = useState(() => ({
    type: "expense",
    amount: "",
    date: dayjs().format("YYYY-MM-DD"),
    category: "",
    method: "",
    description: "",
  }));
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState(false);

  function handleFormChange(event) {
    const { name, value } = event.target;
    setFormData((currentForm) => ({ ...currentForm, [name]: value }));
    setFormMessage("");
    setFormError(false);
  }

  function selectType(type) {
    setFormData((currentForm) => ({ ...currentForm, type }));
    setFormMessage("");
    setFormError(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const amountValue = Number(formData.amount);
    const description = formData.description.trim();

    if (!Number.isFinite(amountValue) || amountValue <= 0 || !description) {
      setFormError(true);
      setFormMessage(!description ? "Enter a description." : "Enter an amount greater than zero.");
      return;
    }

    if (!formData.date || !formData.category || !formData.method) {
      setFormError(true);
      setFormMessage("Complete all transaction fields.");
      return;
    }

    onAddTransaction({
      id: `manual-${dayjs().valueOf()}-${nextTransactionId++}`,
      date: formData.date,
      name: description,
      description,
      initials: formData.method.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
      method: formData.method,
      category: formData.category,
      type: formData.type,
      amountValue,
      direction: formData.type,
    });

    setFormData({
      type: "expense",
      amount: "",
      date: dayjs().format("YYYY-MM-DD"),
      category: "",
      method: "",
      description: "",
    });
    setFormError(false);
    setFormMessage("Transaction added.");
  }

  return (
    <section className="new-transaction-card" aria-labelledby="new-transaction-title">
      <div className="new-transaction-heading">
        <h2 id="new-transaction-title">New Transaction</h2>
        <p>Record an income or expense.</p>
      </div>
      <form className="transaction-form" onSubmit={handleSubmit}>
        <fieldset className="transaction-type-fieldset">
          <legend>Type</legend>
          <div className="transaction-type-toggle">
            {["expense", "income"].map((type) => (
              <button
                className={`transaction-type-option${formData.type === type ? " is-selected" : ""}`}
                type="button"
                aria-pressed={formData.type === type}
                key={type}
                onClick={() => selectType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="transaction-form-field">
          Amount
          <span className="transaction-amount-input">
            <span aria-hidden="true">₱</span>
            <input
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleFormChange}
              required
            />
          </span>
        </label>

        <label className="transaction-form-field">
          Date
          <input
            name="date"
            type="date"
            value={formData.date}
            onChange={handleFormChange}
            required
          />
        </label>

        <label className="transaction-form-field">
          Category
          <select
            name="category"
            value={formData.category}
            onChange={handleFormChange}
            required
          >
            <option value="" disabled>Select a category</option>
            {categories.map((category) => (
              <option value={category} key={category}>{category}</option>
            ))}
          </select>
        </label>

        <label className="transaction-form-field">
          Payment method
          <select
            name="method"
            value={formData.method}
            onChange={handleFormChange}
            required
          >
            <option value="" disabled>Select a method</option>
            {methods.map((method) => (
              <option value={method} key={method}>{method}</option>
            ))}
          </select>
        </label>

        <label className="transaction-form-field">
          Description
          <textarea
            name="description"
            rows="3"
            placeholder="What was this transaction for?"
            value={formData.description}
            onChange={handleFormChange}
            required
          />
        </label>

        <button className="transaction-submit-button" type="submit">
          Add transaction
        </button>
        <p className={`transaction-form-message${formError ? " is-error" : ""}`} aria-live="polite">
          {formMessage}
        </p>
      </form>
    </section>
  );
}
