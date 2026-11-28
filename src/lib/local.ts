export function calculateCommission(consumption: number) {
  return Math.round(consumption * 0.1);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(value);
}
