import moment from "moment";

export function formateDate(date) {
  return moment(`${date}`).format("DD/MM/YYYY");
}

export function formatAmount(amount) {
  return amount ? new Intl.NumberFormat("en-NG", {}).format(amount) : amount;
}
