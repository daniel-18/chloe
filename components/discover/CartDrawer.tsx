"use client";

import { formatPrice } from "@/lib/prices";
import { provinces, shippingFeeCents } from "@/lib/shipping";

import { useRef, useState } from "react";
import { useParams } from "next/navigation";
import type { CartItem } from "@/types/artwork";
import { useDict } from "@/components/DictProvider";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  total: number;
  onRemove: (id: string) => void;
}

const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export function CartDrawer({ open, onClose, items, total, onRemove }: CartDrawerProps) {
  const dict = useDict();
  const { lang } = useParams<{ lang: string }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const attempt = useRef({ cart: "", id: "" });
  const [country, setCountry] = useState("CA");
  const [state, setState] = useState("");
  const fee = state ? shippingFeeCents(items, country, state) / 100 : null;

  async function checkout(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || fee === null) return;
    const shipping = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError(false);
    try {
      const lines = items.map(({ artwork, quantity }) => ({ id: artwork.id, quantity }));
      const cart = JSON.stringify({ lines, shipping });
      if (attempt.current.cart !== cart) {
        attempt.current = { cart, id: crypto.randomUUID() };
      }
      const response = await fetch(`/${lang}/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: lines, shipping, attempt: attempt.current.id }),
      });
      if (!response.ok) throw new Error("Checkout unavailable");
      const { url } = await response.json();
      window.location.assign(url);
    } catch {
      setError(true);
      setBusy(false);
    }
  }

  return (
    <>
      <div className={`dg-overlay${open ? " open" : ""}`} onClick={onClose} aria-hidden="true" />

      <div className={`dg-drawer${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label={dict.cart.title}>

        <div className="dg-drawer-head">
          <h2 className="dg-drawer-title">{dict.cart.title}</h2>
          <button className="dg-drawer-close" onClick={onClose} aria-label={dict.cart.close}><CloseIcon /></button>
        </div>

        <div className="dg-drawer-items">
          {items.length === 0 ? (
            <div className="dg-empty">
              <span className="dg-empty-icon">◻</span>
              <p>{dict.cart.empty}</p>
              <p style={{ fontSize: ".78rem", color: "var(--muted)" }}>{dict.cart.emptyHint}</p>
            </div>
          ) : items.map(({ artwork, quantity }) => (
            <div className="dg-ci" key={artwork.id}>
              <img className="dg-ci-img" src={artwork.img} alt={artwork.title} draggable="false" />
              <div className="dg-ci-info">
                <p className="dg-ci-title">{artwork.title}</p>
                <p className="dg-ci-sub">{artwork.artist} · {artwork.edition === "Original" ? dict.artwork.original : artwork.edition}{quantity > 1 ? ` × ${quantity}` : ""}</p>
                <p className="dg-ci-price">{formatPrice(artwork.price * quantity, lang)}</p>
              </div>
              <button className="dg-ci-remove" onClick={() => onRemove(artwork.id)} aria-label={`${dict.cart.remove} ${artwork.title}`}>
                <CloseIcon />
              </button>
            </div>
          ))}
          {items.length > 0 && (
            <form id="delivery-address" className="dg-shipping" onSubmit={checkout}>
              <h3>{dict.cart.shipping}</h3>
              <label>{dict.cart.country}
                <select name="country" autoComplete="shipping country" value={country} onChange={e => { setCountry(e.target.value); setState(""); }}>
                  <option value="CA">{dict.cart.canada}</option>
                  <option value="US">{dict.cart.unitedStates}</option>
                </select>
              </label>
              <label>{dict.cart.stateRegion}
                {country === "CA" ? (
                  <select required name="state" autoComplete="shipping address-level1" value={state} onChange={e => setState(e.target.value)}>
                    <option value="">—</option>
                    {provinces.map(code => <option key={code}>{code}</option>)}
                  </select>
                ) : (
                  <input required name="state" autoComplete="shipping address-level1" maxLength={200} value={state} onChange={e => setState(e.target.value)} />
                )}
              </label>
              <label>{dict.cart.fullName}<input required name="name" autoComplete="shipping name" maxLength={200} /></label>
              <label>{dict.cart.addr1}<input required name="line1" autoComplete="shipping address-line1" maxLength={200} /></label>
              <label>{dict.cart.addr2} ({dict.cart.optional})<input name="line2" autoComplete="shipping address-line2" maxLength={200} /></label>
              <label>{dict.cart.city}<input required name="city" autoComplete="shipping address-level2" maxLength={200} /></label>
              <label>{dict.cart.zip}
                <input required name="postal_code" autoComplete="shipping postal-code" pattern={country === "CA" ? "[A-Za-z][0-9][A-Za-z] ?[0-9][A-Za-z][0-9]" : "[0-9]{5}(-[0-9]{4})?"} />
              </label>
            </form>
          )}
        </div>

        {items.length > 0 && (
          <div className="dg-drawer-foot">
            <div className="dg-subtotal">
              <span className="dg-subtotal-label">{dict.cart.subtotal}</span>
              <span className="dg-subtotal-value">{formatPrice(total, lang)}</span>
            </div>
            <div className="dg-subtotal">
              <span>{dict.cart.deliveryFee}</span>
              <span>{fee === null ? "—" : formatPrice(fee, lang)}</span>
            </div>
            <div className="dg-subtotal">
              <strong>{dict.cart.total}</strong>
              <strong>{fee === null ? "—" : formatPrice(total + fee, lang)}</strong>
            </div>
            {error && <p role="alert">{dict.cart.checkoutError}</p>}
            <button className="dg-checkout" type="submit" form="delivery-address" disabled={busy}>
              {busy ? dict.cart.redirecting : dict.cart.proceedCheckout}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
