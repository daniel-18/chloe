import type { CartItem } from "@/types/artwork";

export const provinces = ["AB", "BC", "MB", "NB", "NL", "NS", "NT", "NU", "ON", "PE", "QC", "SK", "YT"];

export function shippingFeeCents(items: CartItem[], country: string, state: string) {
  const quebec = country === "CA" && state === "QC";
  if (items.some(({ artwork }) => artwork.medium === "Illustrations")) {
    return quebec ? 1600 : 2200;
  }
  return quebec ? 261 : 350;
}

export function parseShipping(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const fields = value as Record<string, unknown>;
  function field(key: string) {
    const text = fields[key];
    return typeof text === "string" && text.length <= 200 ? text.trim() : "";
  }
  const name = field("name");
  const line1 = field("line1");
  const city = field("city");
  const country = field("country");
  const state = field("state").toUpperCase();
  const postal_code = field("postal_code").toUpperCase();
  if (!name || !line1 || !city || !state) return null;
  if (country === "CA") {
    if (!provinces.includes(state) || !/^[A-Z]\d[A-Z] ?\d[A-Z]\d$/.test(postal_code)) return null;
  } else if (country !== "US" || !/^\d{5}(-\d{4})?$/.test(postal_code)) {
    return null;
  }
  return { name, address: { line1, line2: field("line2"), city, country, state, postal_code } };
}
