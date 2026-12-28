import dayjs from "dayjs";

export function formatTransactionDate(date) {
  return dayjs(date).format("MMM D, YYYY");
}