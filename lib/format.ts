// Indian number formatting (matches the approved design logic)

/** Abbreviated Indian format: 1.23 Cr / 4.56 L / 1,23,456 */
export function fmt(n: number): string {
  n = Math.round(n);
  if (n >= 10000000) return (n / 10000000).toFixed(2) + " Cr";
  if (n >= 100000) return (n / 100000).toFixed(2) + " L";
  return n.toLocaleString("en-IN");
}

/** Full Indian-grouped integer: 1,23,456 */
export function fmtFull(n: number): string {
  return Math.round(n).toLocaleString("en-IN");
}

/** Standard SIP future value: M × [((1+i)^n − 1)/i] × (1+i) */
export function sipFutureValue(monthly: number, years: number, annualRatePct: number) {
  const i = annualRatePct / 100 / 12;
  const n = years * 12;
  const total = monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  const invested = monthly * n;
  return { total, invested, gain: total - invested };
}
