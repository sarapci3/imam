"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { formatPrice, getSingleVariant } from "@/lib/catalog";
import { discountedUnitPrice, HAVALE_DISCOUNT_PERCENT } from "@/lib/pricing";
import { useStore } from "@/components/StoreProvider";
import QuickAddModal from "@/components/QuickAddModal";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, favorites } = useStore();
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const active = favorites.includes(product.id);
  const singleVariant = getSingleVariant(product);
  const hasChoices = product.variants.length > 1;

  const add = async () => {
    if (singleVariant) await addToCart(product.id, 1, singleVariant.id);
    else setQuickAddOpen(true);
  };

  return (
    <>
      <div className="product-card">
        <div className="product-media">
          <Link href={`/urun/${product.slug}`} title={product.name}>
            <img src={product.image} alt={product.name} loading="lazy" />
          </Link>
          {(product.badge || product.isNew) && <span className="product-badge">{product.badge ?? "Yeni"}</span>}
          {hasChoices && <span className="absolute bottom-2 right-2 z-[2] flex items-center gap-1 rounded bg-white/90 px-1.5 py-1 text-[10px] text-gray-600 shadow-sm" title={`${product.variants.length} kilo/tepsi seçeneği`}><svg width="15" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor"><rect x="0.5" y="0.5" width="8" height="8" rx="2"/><rect x="6.5" y="1.5" width="8" height="8" rx="2" fill="white"/></svg>{product.variants.length}</span>}
          <button className={`fav-btn ${active ? "active" : ""}`} onClick={() => toggleFavorite(product.id)} aria-label="Favorilere Ekle" title="Favorilere Ekle">
            <svg width="15" height="15" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>
          </button>
        </div>
        <div className="product-body">
          <div className="mb-auto">
            <Link href={`/urun/${product.slug}`} className="product-name">{product.name}</Link>
            <div className="product-rating mt-1">
              <span className="stars">{"★".repeat(product.rating)}{"☆".repeat(5 - product.rating)}</span>
              {product.reviewCount > 0 && <span>({product.reviewCount})</span>}
            </div>
          </div>
          <div className="relative">
            <div className="product-price">{formatPrice(product.price)} TL</div>
            <div className="mt-1 flex items-center gap-1.5 text-[11px]">
              <span className="havale-tag">%{HAVALE_DISCOUNT_PERCENT} Havale İndirimi</span>
              <span className="havale-price">{formatPrice(discountedUnitPrice(product.price))} TL</span>
            </div>
            <div className="product-cart-btn mt-2 lg:mt-0">
              <button className="btn btn-outline-primary btn-sm" onClick={add}>Sepete Ekle</button>
            </div>
          </div>
        </div>
      </div>
      <QuickAddModal product={product} open={quickAddOpen} onClose={() => setQuickAddOpen(false)} />
    </>
  );
}
