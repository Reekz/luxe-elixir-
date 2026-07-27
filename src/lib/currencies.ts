export type CurrencyCode = "GBP" | "USD" | "EUR" | "ZAR";

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  name: string;
  flag: string;
}

export const currencies: Currency[] = [
  { code: "GBP", symbol: "£", name: "British Pound", flag: "🇬🇧" },
  { code: "USD", symbol: "$", name: "US Dollar", flag: "🇺🇸" },
  { code: "EUR", symbol: "€", name: "Euro", flag: "🇪🇺" },
  { code: "ZAR", symbol: "R", name: "South African Rand", flag: "🇿🇦" },
];

// Approximate rates relative to GBP (for display purposes)
// In production, fetch live rates from an API
export const exchangeRates: Record<CurrencyCode, number> = {
  GBP: 1,
  USD: 1.27,
  EUR: 1.17,
  ZAR: 23.85,
};

export function convertPrice(priceInGBP: number, targetCurrency: CurrencyCode): number {
  return priceInGBP * exchangeRates[targetCurrency];
}

export function formatPrice(amount: number, currency: CurrencyCode): string {
  const curr = currencies.find((c) => c.code === currency);
  if (!curr) return `${amount.toFixed(2)}`;

  return `${curr.symbol}${amount.toFixed(2)}`;
}

export function formatPriceWithCurrency(priceInGBP: number, targetCurrency: CurrencyCode): string {
  const converted = convertPrice(priceInGBP, targetCurrency);
  return formatPrice(converted, targetCurrency);
}
