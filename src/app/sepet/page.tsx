"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/catalog";
import { discountedUnitPrice, HAVALE_DISCOUNT_PERCENT } from "@/lib/pricing";
import { useStore } from "@/components/StoreProvider";

export default function CartPage() {
  const { cart, setQuantity, removeItem, clearCart, loading, syncError, refresh } = useStore();
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    if (cart.items.length) {
      setChecking(false);
      return () => { active = false; };
    }
    void refresh().finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, [refresh]);

  const retry = async () => {
    setChecking(true);
    await refresh();
    setChecking(false);
  };
  const busy = loading || checking;

  return (
    <div className="container pt-6 pb-14">
      {(busy || syncError || cart.items.length === 0) && <h1 className="mb-6 text-2xl font-bold lg:text-3xl">Sepetim</h1>}
      {busy ? (
        <div className="empty-state text-gray-500" role="status">Sepetiniz güvenli şekilde yükleniyor...</div>
      ) : syncError ? (
        <div className="empty-state border-custom rounded-custom" role="alert">
          <div className="text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold mb-2">Sepetiniz yüklenemedi</h2>
          <p className="text-gray-600 text-sm mb-5">{syncError}</p>
          <button onClick={retry} className="btn btn-primary">Tekrar Dene</button>
        </div>
      ) : cart.items.length === 0 ? (
        <div className="empty-state border-custom rounded-custom">
          <div className="text-5xl mb-4">🛒</div>
          <h2 className="text-xl font-semibold mb-2">Sepetinizde ürün bulunmuyor</h2>
          <p className="text-gray-600 text-sm mb-5">1887&apos;den gelen eşsiz lezzetleri keşfetmeye ne dersiniz?</p>
          <Link href="/kategori/baklavalar" className="btn btn-primary">Alışverişe Başla</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_286px] gap-6">
          <div>
            <div className="mb-5 flex items-center justify-between gap-4">
              <h1 className="text-2xl font-bold lg:text-3xl">Sepetim <span className="text-base font-normal text-gray-500">({cart.count} Ürün)</span></h1>
              <button onClick={clearCart} className="flex items-center gap-2 text-xs text-gray-500 hover:text-[#ff6100]">♙ Sepeti Temizle</button>
            </div>
            <div className="border-custom rounded-custom overflow-hidden">
              <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-gray-600">
                <span>▱ Tahmini 1-2 gün içinde kargoda</span>
              </div>
              <div className="divide-y divide-gray-100">
                {cart.items.map((item) => (
                  <div key={item.id} className="grid grid-cols-[72px_minmax(0,1fr)_auto] sm:grid-cols-[84px_minmax(0,1fr)_auto_100px] gap-3 sm:gap-4 p-4 items-center">
                    <Link href={`/urun/${item.slug}`} className="shrink-0 row-span-2 sm:row-span-1">
                      <img src={item.image} alt={item.name} className="h-[72px] w-[72px] sm:h-[84px] sm:w-[84px] object-scale-down border border-gray-200 rounded-custom" />
                    </Link>
                    <div className="min-w-0">
                      <Link href={`/urun/${item.slug}`} className="text-sm font-medium hover:text-[#ff6100] line-clamp-2"><span className="font-normal text-gray-500">İmam Çağdaş </span>{item.name}</Link>
                      <div className="mt-1 inline-block max-w-full break-words rounded bg-[#fff1e8] px-2 py-1 text-[11px] font-semibold text-[#ff6100]">{item.variantLabel}</div>
                      <div className="text-xs text-gray-500 mt-1">{formatPrice(item.price)} TL / seçilen paket</div>
                      <div className="mt-1 flex items-center gap-1.5 text-[11px]">
                        <span className="havale-tag">Havale/EFT %{HAVALE_DISCOUNT_PERCENT}</span>
                        <span className="havale-price">{formatPrice(discountedUnitPrice(item.price))} TL</span>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-xs text-gray-400 hover:text-red-500 mt-1">Kaldır</button>
                    </div>
                    <div className="font-bold text-sm text-right text-[#ff6100] sm:order-4">{formatPrice(item.lineTotal)} TL</div>
                    <div className="col-start-2 flex w-fit items-center border-custom rounded-custom overflow-hidden h-9 sm:col-start-3 sm:order-3">
                      <button className="w-9 h-full" onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label="Adedi azalt">−</button>
                      <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                      <button className="w-9 h-full" onClick={() => setQuantity(item.id, item.quantity + 1)} aria-label="Adedi arttır">+</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Link href="/kategori/baklavalar" className="inline-block mt-5 text-sm text-[#ff6100] hover:underline">← Alışverişe devam et</Link>
          </div>
          <aside className="border-custom rounded-custom p-5 h-fit lg:sticky lg:top-4">
            <h2 className="font-semibold text-lg mb-4">Sipariş Özeti</h2>
            <div className="flex justify-between text-sm mb-2"><span className="text-gray-600">Ürünlerin Toplamı</span><span>{formatPrice(cart.subtotal)} TL</span></div>
            <div className="flex justify-between text-sm mb-2"><span className="text-gray-600">Kargo</span><span>{cart.cargo === 0 ? <span className="text-green-600 font-semibold">Ücretsiz</span> : `${formatPrice(cart.cargo)} TL`}</span></div>
            <div className="mt-2 flex justify-between pt-2 text-lg font-bold"><span>Genel Toplam</span><span className="text-[#ff6100]">{formatPrice(cart.total)} TL</span></div>
            <div className="mt-3 rounded-custom border border-[#d1fae5] bg-[#f0fdf4] p-3 text-xs leading-5">
              <b className="text-[#128c4a]">Havale / EFT İndirimi</b><br />
              Ödeme yöntemi olarak <b>Havale / EFT</b> seçerseniz ürün tutarınız üzerinden <b>%{HAVALE_DISCOUNT_PERCENT} indirim</b> uygulanır. İndirimli toplam: <b className="havale-price">{formatPrice(discountedUnitPrice(cart.subtotal) + cart.cargo)} TL</b>
            </div>
            <button className="btn btn-primary mt-5 w-full" onClick={() => router.push("/odeme")}>Satın Al</button>
          </aside>
        </div>
      )}
    </div>
  );
}
