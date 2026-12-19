"use client";

import type { Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/catalog";

export default function VariantSelector({ product, value, onChange, invalid = false, compact = false }: {
  product: Product;
  value: string | null;
  onChange: (variantId: string) => void;
  invalid?: boolean;
  compact?: boolean;
}) {
  const isTray = product.categorySlug === "tepsi-baklavalar";
  const multiple = product.variants.length > 1;
  const title = isTray ? "Tepsi Bilgisi" : "KG Bilgisi";
  const selected = product.variants.find((variant) => variant.id === value);

  if (compact) {
    return (
      <div>
        {multiple && !value && <div className={`mb-2 text-xs ${invalid ? "font-semibold text-red-600" : "text-gray-400"}`}>Lütfen ürün seçeneklerini seçiniz</div>}
        <div className="mb-3 text-xs font-semibold">
          {title}: <span className="font-normal">{selected?.label ?? ""}</span>
        </div>
        <div className="flex flex-wrap gap-3" role="radiogroup" aria-label={title}>
          {product.variants.map((variant) => {
            const active = value === variant.id;
            return (
              <button
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={variant.label}
                title={variant.label}
                key={variant.id}
                disabled={!variant.inStock}
                onClick={() => onChange(variant.id)}
                className={`relative h-[72px] w-[70px] overflow-hidden rounded-custom border-2 bg-white p-0.5 transition-colors ${active ? "border-[#ff6100]" : "border-gray-200 hover:border-[#ff6100]/50"} ${!variant.inStock ? "opacity-40" : ""}`}
              >
                <img src={`/images/variants/${variant.id}.jpg`} alt={variant.label} className="h-full w-full object-contain" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-custom border p-4 transition-colors ${invalid ? "border-red-400 bg-red-50/40" : "border-gray-200 bg-[#fafafa]"}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-semibold">{isTray ? "Tepsi / KG Seçenekleri" : multiple ? "KG Seçenekleri" : "Paket Bilgisi"}</div>
        {multiple && <span className="text-[11px] text-gray-500">Sepete eklemeden önce seçin</span>}
      </div>
      {multiple && !value && <div className={`mb-3 text-xs ${invalid ? "font-semibold text-red-600" : "text-gray-500"}`}>Lütfen ürün seçeneklerini seçiniz</div>}
      <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={title}>
        {product.variants.map((variant) => {
          const active = value === variant.id;
          const detail = variant.label.includes("(") ? variant.label.slice(variant.label.indexOf("(")).trim() : "";
          return (
            <button
              type="button"
              role="radio"
              aria-checked={active}
              key={variant.id}
              disabled={!variant.inStock}
              onClick={() => onChange(variant.id)}
              className={`flex items-start gap-2.5 rounded-custom border bg-white p-3 text-left transition-all ${active ? "border-[#ff6100] ring-2 ring-[#ff6100]/10" : "border-gray-200 hover:border-[#ff6100]/60"} ${!variant.inStock ? "cursor-not-allowed opacity-45" : ""}`}
            >
              <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${active ? "border-[#ff6100]" : "border-gray-300"}`}>
                {active && <span className="h-2 w-2 rounded-full bg-[#ff6100]" />}
              </span>
              <span className="min-w-0 grow">
                <span className="block text-sm font-semibold">{variant.shortLabel}</span>
                {detail && <span className="mt-0.5 block text-[11px] leading-4 text-gray-500">{detail}</span>}
                {!variant.inStock && <span className="mt-1 block text-[11px] text-red-500">Stokta yok</span>}
              </span>
              <span className="shrink-0 text-sm font-bold text-[#ff6100]">{formatPrice(variant.price)} TL</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
