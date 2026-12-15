import "server-only";
import Stripe from "stripe";
import { ARTWORK_CATALOG } from "@/data/artworks";
import type { CartItem } from "@/types/artwork";

export function stripeClient() {
  const key = process.env.STRIPE_SECRET_KEY;
  return key ? new Stripe(key) : null;
}

export function resolveCart(lines: unknown): CartItem[] | null {
  if (!Array.isArray(lines) || !lines.length || lines.length > ARTWORK_CATALOG.length) return null;
  const items: CartItem[] = [];
  const seen = new Set<string>();
  for (const line of lines) {
    const artwork = ARTWORK_CATALOG.find(item => item.id === line?.id);
    if (!artwork?.inStock || seen.has(artwork.id)) return null;
    if (!Number.isSafeInteger(line.quantity) || line.quantity < 1 || line.quantity > 999) return null;
    seen.add(artwork.id);
    items.push({ artwork, quantity: line.quantity });
  }
  return items;
}

export async function verifyPayment(id: string) {
  if (!/^cs_(test_|live_)?[a-zA-Z0-9]{1,240}$/.test(id)) return false;
  try {
    const session = await stripeClient()?.checkout.sessions.retrieve(id);
    return session?.metadata?.store === "chloe-gallery" && session.payment_status === "paid";
  } catch {
    return false;
  }
}
