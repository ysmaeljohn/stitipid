import { formatCurrency } from "./formatCurrency";

export function exportCSVTransactions(rows) {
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