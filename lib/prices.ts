export const STORE_CURRENCY = "cad";

export const CATEGORY_PRICES = {
  Illustrations: 2.61,
  "Bande dessinée": 4.29,
  "Pixel Art": 3.50,
} as const;

export function formatPrice(amount: number, language: string) {
  return new Intl.NumberFormat(language === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: STORE_CURRENCY,
    currencyDisplay: "code",
  }).format(amount);
}
