"use client";

import { formatPrice } from "@/lib/prices";

import type { ArtworkProduct } from "@/types/artwork";
import { useDict } from "@/components/DictProvider";
import { artworkSize } from "@/lib/artworkSize";

interface ArtworkCardProps {
  artwork: ArtworkProduct;
  inCart: boolean;
  onAdd: (artwork: ArtworkProduct) => void;
}

export function ArtworkCard({ artwork, inCart, onAdd }: ArtworkCardProps) {
  const dict = useDict();
  const size = artworkSize(artwork.medium, dict);
  return (
    <div className="dg-card">
      <div className="dg-card-img">
        <img src={artwork.img} alt={artwork.title} draggable="false" />

        {!artwork.inStock && (
          <span className="dg-sold-tag">{dict.artwork.sold}</span>
        )}

        {artwork.inStock && (
          <button
            className={`dg-add-btn${inCart ? " in-cart" : ""}`}
            onClick={() => onAdd(artwork)}
            aria-label={inCart ? dict.artwork.addedToCart : dict.artwork.addToCart.replace("{title}", artwork.title)}
          >
            {inCart ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            )}
          </button>
        )}
      </div>

      <div className="dg-card-body">
        <p className="dg-card-title">{artwork.title}</p>
        <p className="dg-card-artist">{artwork.artist}{size && ` · ${size}`}</p>
        <div className="dg-card-foot">
          <span className="dg-card-price">
            {artwork.inStock ? formatPrice(artwork.price, dict.lang.current.toLowerCase()) : "—"}
          </span>
          <span className="dg-card-edition">{artwork.edition === "Original" ? dict.artwork.original : artwork.edition}</span>
        </div>
      </div>
    </div>
  );
}
