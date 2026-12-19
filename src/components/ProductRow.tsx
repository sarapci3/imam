"use client";

import type { Product } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";

export default function ProductRow({ products, title, subtitle }: { products: Product[]; title?: string; subtitle?: string }) {
  return (
    <section className="py-8 lg:py-12">
      {(title || subtitle) && (
        <div className="section-head">
          {title && <h2>{title}</h2>}
          {subtitle && <p>{subtitle}</p>}
        </div>
      )}
      <div className="scroller" style={{ gap: 16 }}>
        {products.map((p) => (
          <div key={p.id} style={{ width: "calc(50% - 8px)" }} className="sm:!w-[calc(33.333%-11px)] lg:!w-[calc(25%-12px)]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
