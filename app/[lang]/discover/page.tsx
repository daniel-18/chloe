import { DiscoverClient } from "@/components/discover/DiscoverClient";
import { resolveCart, verifyPayment } from "@/lib/checkout";
import "../../gallery.css";
import "../../discover/discover.css";

export default async function DiscoverPage({
  searchParams,
}: {
  searchParams: Promise<{ medium?: string | string[]; cart?: string | string[]; session_id?: string }>;
}) {
  const { medium, cart, session_id } = await searchParams;
  const entries = Array.isArray(cart) ? cart : cart ? [cart] : [];
  const restored = resolveCart(entries.map(entry => {
    const [id, quantity] = entry.split(":");
    return { id, quantity: Number(quantity) };
  }));

  return (
    <DiscoverClient
      restoredCart={restored ?? []}
      paymentStatus={typeof session_id === "string" ? (await verifyPayment(session_id) ? "paid" : "unconfirmed") : undefined}
      initialMedium={Array.isArray(medium) ? medium[0] : medium}
    />
  );
}
