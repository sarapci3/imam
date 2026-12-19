"use client";

// Option A: shoppers choose a weight/tray variant in a focused quick-add window.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Product } from "@/lib/catalog";
import { formatPrice, getSingleVariant, getVariant } from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";
import VariantSelector from "@/components/VariantSelector";

export default function QuickAddModal({ product, open, onClose }: { product: Product; open: boolean; onClose: () => void }) {
  const { addToCart } = useStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSelectedId(getSingleVariant(product)?.id ?? null);
    setQuantity(1);
    setError(false);
    setBusy(false);
  }, [open, product]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  const selected = getVariant(product, selectedId);
  const unitPrice = selected?.price ?? product.price;

  const submit = async () => {
    if (!selected) { setError(true); return; }
    setBusy(true);
    const added = await addToCart(product.id, quantity, selected.id);
    setBusy(false);
    if (added) onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[160] flex items-end justify-center sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={`${product.name} seçenekleri`}>
      <button className="absolute inset-0 bg-black/45" onClick={onClose} aria-label="Pencereyi kapat" />
      <div className="relative max-h-[94vh] w-full max-w-[590px] overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-custom sm:p-6">
        <div className="mb-5 flex items-start gap-4 border-b border-gray-100 pb-5">
          <img src={product.image} alt="" className="h-20 w-20 shrink-0 rounded-custom border border-gray-100 object-scale-down" />
          <div className="min-w-0 grow">
            <div className="mb-1 text-[11px] font-semibold text-[#ff6100]">İMAM ÇAĞDAŞ · HIZLI SATIN ALMA</div>
            <h2 className="pr-6 text-base font-bold leading-6">{product.name}</h2>
            <div className="mt-1 text-sm text-gray-500">
              {selected ? <><b className="text-[#ff6100]">{formatPrice(selected.price)} TL</b> · {selected.shortLabel}</> : `${formatPrice(product.price)} TL · Seçimle güncellenir`}
            </div>
          </div>
          <button onClick={onClose} className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xl leading-none hover:bg-gray-200" aria-label="Kapat">×</button>
        </div>

        <VariantSelector product={product} value={selectedId} invalid={error && !selected} onChange={(id) => { setSelectedId(id); setError(false); }} />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex h-11 items-center overflow-hidden rounded-custom border border-gray-200">
            <button className="h-full w-11 text-xl hover:bg-gray-50" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Azalt">−</button>
            <span className="w-10 text-center font-semibold">{quantity}</span>
            <button className="h-full w-11 text-xl hover:bg-gray-50" onClick={() => setQuantity((q) => Math.min(50, q + 1))} aria-label="Arttır">+</button>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500">Seçilen seçenek toplamı</div>
            <div className="text-xl font-bold text-[#ff6100]">{formatPrice(unitPrice * quantity)} TL</div>
          </div>
        </div>
        <button disabled={busy} onClick={submit} className="btn btn-primary mt-5 w-full">
          {busy ? "Sepete ekleniyor..." : selected ? "Seçilen Seçenekle Sepete Ekle" : "Önce KG / Tepsi Seçin"}
        </button>
        <p className="mt-3 text-center text-[11px] text-gray-500">2200 TL üzeri siparişlerde kargo ücretsiz · 15.00'a kadar aynı gün kargo</p>
      </div>
    </div>,
    document.body,
  );
}
