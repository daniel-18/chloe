import { getDictionary } from "@/lib/i18n";
import { STORE_CURRENCY } from "@/lib/prices";
import { parseShipping, shippingFeeCents } from "@/lib/shipping";
import { resolveCart, stripeClient } from "@/lib/checkout";

export async function POST(request: Request, context: RouteContext<"/[lang]/checkout">) {
  const { lang } = await context.params;
  if (lang !== "fr" && lang !== "en") return new Response(null, { status: 404 });
  const body = await request.json().catch(() => null);
  const cart = resolveCart(body?.items);
  const shipping = parseShipping(body?.shipping);
  if (!cart || !shipping || typeof body?.attempt !== "string" || !/^[a-f0-9-]{36}$/i.test(body.attempt)) {
    return new Response(null, { status: 400 });
  }

  const stripe = stripeClient();
  const requestUrl = new URL(request.url);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(requestUrl.hostname);
  const origin = process.env.SITE_URL || (local ? requestUrl.origin : null);
  if (!stripe || !origin) return new Response(null, { status: 503 });

  const discover = new URL(`/${lang}/discover`, origin);
  const cancel = new URL(discover);
  for (const { artwork, quantity } of cart) {
    cancel.searchParams.append("cart", `${artwork.id}:${quantity}`);
  }
  try {
    const dict = await getDictionary(lang);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: lang,
      allowed_payment_method_types: ["card"],
      line_items: [...cart.map(({ artwork, quantity }) => ({
        price_data: {
          currency: STORE_CURRENCY,
          unit_amount: Math.round(artwork.price * 100),
          product_data: { name: artwork.title, metadata: { artwork_id: artwork.id } },
        },
        quantity,
      })), {
        price_data: {
          currency: STORE_CURRENCY,
          unit_amount: shippingFeeCents(cart, shipping.address.country, shipping.address.state),
          product_data: { name: dict.cart.deliveryFee },
        },
        quantity: 1,
      }],
      metadata: { store: "chloe-gallery" },
      payment_intent_data: { shipping, description: cart.map(i => `${i.quantity} × ${i.artwork.title}`).join(", ") },
      billing_address_collection: "required",
      success_url: `${discover.href}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancel.href,
    }, { idempotencyKey: `chloe-${body.attempt}` });
    if (!session.url) return new Response(null, { status: 502 });
    return Response.json({ url: session.url });
  } catch (error) {
    console.error("Stripe Checkout session creation failed", error instanceof Error ? error.name : "unknown");
    return new Response(null, { status: 502 });
  }
}
