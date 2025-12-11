const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

export const compactNumber = new Intl.NumberFormat("en", {
  maximumFractionDigits: 1,
  notation: "compact",
});

export function formatCurrency(value: number, fractionDigits = 0): string {
  if (fractionDigits === 0) {
    return currencyFormatter.format(value);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

export function formatCompact(value: number): string {
  return compactNumber.format(value);
}

export function formatPercent(value: number, fractionDigits = 1): string {
  return `${value.toFixed(fractionDigits)}%`;
}

export function formatDelta(value: number, fractionDigits = 1): string {
  const sign = value > 0 ? "+" : value < 0 ? "" : "";
  return `${sign}${value.toFixed(fractionDigits)}%`;
}

export function getDeltaIntent(value: number, inverted = false): "positive" | "negative" | "neutral" {
  if (value === 0) return "neutral";
  const isPositive = value > 0;
  if (!inverted) {
    return isPositive ? "positive" : "negative";
  }
  return isPositive ? "negative" : "positive";
}

export function classNames(...values: Array<string | undefined | false>) {
  return values.filter(Boolean).join(" ");
}
