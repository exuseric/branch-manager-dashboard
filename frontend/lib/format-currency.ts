export default function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-us", {
    style: "currency",
    currency: "KES",
    currencySign: "accounting",
    minimumFractionDigits: 0,
  }).format(amount);
}
