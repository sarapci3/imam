"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/catalog";
import { categories, formatPrice, getSingleVariant, getVariant } from "@/lib/catalog";
import { discountedUnitPrice, HAVALE_DISCOUNT_PERCENT } from "@/lib/pricing";
import { useStore } from "@/components/StoreProvider";
import ProductRow from "@/components/ProductRow";
import VariantSelector from "@/components/VariantSelector";
import { getDeliveryDateRange, type DeliveryDateRange } from "@/lib/delivery-date";

export default function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { addToCart, toggleFavorite, favorites, notify } = useStore();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(getSingleVariant(product)?.id ?? null);
  const [selectionError, setSelectionError] = useState(false);
  const cat = categories.find((c) => c.slug === product.categorySlug);
  const selected = getVariant(product, selectedId);
  const hasChoices = product.variants.length > 1;
  const hasVariantSelector = hasChoices || product.variants[0]?.id !== "standard";
  const unitPrice = selected?.price ?? product.price;
  const favorite = favorites.includes(product.id);
  const [deliveryRange, setDeliveryRange] = useState<DeliveryDateRange | null>(null);

  useEffect(() => {
    const updateDeliveryRange = () => setDeliveryRange(getDeliveryDateRange());
    updateDeliveryRange();
    // Also refreshes if the product page remains open across midnight.
    const timer = window.setInterval(updateDeliveryRange, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const validateSelection = () => {
    if (selected) return true;
    setSelectionError(true);
    notify("Lütfen sepete eklemeden önce kilo veya tepsi seçeneğini seçiniz.");
    return false;
  };

  const add = async () => {
    if (!validateSelection() || !selected) return;
    await addToCart(product.id, qty, selected.id);
  };

  return (
    <div className="container pb-12">
      <div className="breadcrumb">
        <Link href="/">Ana Sayfa</Link><span>›</span>
        <Link href={`/kategori/${product.categorySlug}`}>{cat?.name ?? "Ürünler"}</Link><span>›</span>
        <span>{product.name}</span>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[1.42fr_1fr]">
        <div className="relative flex min-h-[420px] items-center justify-center rounded-custom border-custom bg-white p-8 lg:min-h-[560px] lg:p-14">
          <button
            className={`absolute right-4 top-4 z-[2] flex h-10 w-10 items-center justify-center rounded-full bg-[#f9fafb] shadow-sm ${favorite ? "text-[#ff6100]" : "text-black"}`}
            onClick={() => toggleFavorite(product.id)}
            aria-label="Favoriye Ekle"
            title="Favoriye Ekle"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill={favorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>
          </button>
          <img src={product.image} alt={product.name} className="max-h-[560px] w-full object-contain" />
        </div>

        <div className="rounded-custom border-custom bg-white p-5">
          <div className="text-xs text-gray-600">İmam Çağdaş</div>
          <h1 className="mt-2 text-2xl font-bold leading-8">{product.name}</h1>
          <div className="mt-2 flex items-center justify-between gap-3 text-xs">
            <span>Ürün Kodu: T{product.sourceId}</span>
            <span className="flex items-center gap-1"><span className="stars">{"★".repeat(product.rating)}{"☆".repeat(5 - product.rating)}</span><span className="text-gray-500">({product.reviewCount})</span></span>
          </div>
          <div className="my-5 text-[28px] font-bold leading-none text-black">{formatPrice(unitPrice)} TL</div>
          <div className="-mt-2 mb-6 flex flex-wrap items-center gap-2">
            <span className="havale-tag">Havale / EFT ile %{HAVALE_DISCOUNT_PERCENT} indirim</span>
            <span className="text-sm"><span className="havale-old">{formatPrice(unitPrice)} TL</span> <span className="havale-price text-base">{formatPrice(discountedUnitPrice(unitPrice))} TL</span></span>
          </div>
          <Link href={`/kategori/${product.categorySlug}`} className="mb-6 inline-block text-xs font-semibold hover:text-[#ff6100]">Daha Fazla {cat?.name ?? "Ürün"}</Link>

          {hasVariantSelector && <VariantSelector compact product={product} value={selectedId} invalid={selectionError && !selected} onChange={(id) => { setSelectedId(id); setSelectionError(false); }} />}

          <div className="mt-6">
            <div className="mb-2 text-xs">{hasVariantSelector ? "Kg" : "Adet"}</div>
            <div className="flex flex-wrap gap-3">
              <div className="flex h-11 items-center overflow-hidden rounded-custom border-custom">
                <button className="h-full w-10 text-lg hover:bg-gray-50" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Azalt">−</button>
                <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                <button className="h-full w-10 text-lg hover:bg-gray-50" onClick={() => setQty((q) => Math.min(50, q + 1))} aria-label="Arttır">+</button>
              </div>
              <button className="btn btn-primary h-11 min-w-[180px] grow" onClick={add}>Sepete Ekle</button>
            </div>
          </div>
          <div className="mt-4 text-xs">Tahmini <b className="text-[#ff6100]">{deliveryRange ? `${deliveryRange.from} - ${deliveryRange.to}` : "Bugün - Yarın"}</b> tarihinde kargoda</div>
          <div className="mt-5 border-t border-gray-100 pt-4 text-xs leading-6 text-gray-600">
            <div>✓ 2200 TL üzeri siparişlerde ücretsiz kargo fırsatı</div>
            <div>✓ Saat 15.00&apos;a kadar verilen siparişlerde aynı gün kargo çıkışı</div>
            <div>✓ Seçilen kilo/tepsi seçeneğine göre günlük taze üretim ve özenli paketleme</div>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-custom border-custom p-5 lg:p-7">
        <div className="mb-5 flex gap-6 overflow-x-auto border-b border-gray-200">
          {["Ürün Özellikleri", "Aynı Gün Kargo", `Yorumlar (${product.reviewCount})`, "Ödeme Seçenekleri", "İade Koşulları"].map((label, index) => (
            <button key={label} className={`tab-btn shrink-0 ${tab === index ? "active" : ""}`} onClick={() => setTab(index)}>{label}</button>
          ))}
        </div>
        {tab === 0 && <div className="text-sm leading-7 text-gray-700"><p>{product.description}</p><p className="mt-3">Tedarikçi ürün kodu: {product.sourceId} · Kategori: {cat?.name}</p></div>}
        {tab === 1 && <p className="text-sm leading-7 text-gray-700">MTN Kargo ile saat 15.00&apos;a kadar onaylanan siparişler aynı gün kargoya verilir. İstanbul, Ankara ve İzmir için ertesi gün teslimat seçenekleri bulunmaktadır. Siparişinizi “Siparişlerim” sayfasından takip edebilirsiniz.</p>}
        {tab === 2 && <p className="text-sm leading-7 text-gray-700">{product.reviewCount ? `${product.reviewCount} müşteri değerlendirmesi · Ortalama ${product.rating}/5` : "Bu ürün için henüz değerlendirme yapılmadı."}</p>}
        {tab === 3 && <p className="text-sm leading-7 text-gray-700">Kredi kartı, havale/EFT ve WhatsApp ile sipariş seçenekleri sunulmaktadır. Ödeme adımında sipariş ve kargo toplamı açıkça gösterilir.</p>}
        {tab === 4 && <p className="text-sm leading-7 text-gray-700">Taze gıda ürünlerinde iade ve değişim koşulları için lütfen müşteri hizmetlerimizle iletişime geçin: 0534 686 70 29.</p>}
      </div>

      <ProductRow products={related} title="Benzer Ürünler" subtitle="Sizin için seçtiklerimiz" />
    </div>
  );
}
