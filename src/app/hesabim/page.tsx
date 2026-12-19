"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/StoreProvider";
import { formatPrice } from "@/lib/catalog";

export default function AccountPage() {
  const { user, cart, favorites, loading, logout } = useStore();
  const router = useRouter();
  useEffect(() => { if (!loading && !user) router.push("/uye-girisi-sayfasi?next=/hesabim"); }, [loading, user, router]);

  if (!user) return <div className="container py-20 text-center text-gray-500">Yönlendiriliyorsunuz...</div>;

  return (
    <div className="container py-8 pb-16">
      <div className="breadcrumb"><Link href="/">Ana Sayfa</Link><span>›</span><span>Hesabım</span></div>
      <h1 className="text-2xl lg:text-3xl font-bold mb-6">Hesabım</h1>
      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        <aside className="border-custom rounded-custom p-5 h-fit">
          <div className="w-14 h-14 rounded-full bg-[#ff6100] text-white flex items-center justify-center text-2xl font-bold mb-3">{user.name.charAt(0).toUpperCase()}</div>
          <div className="font-semibold">{user.name}</div>
          <div className="text-xs text-gray-500 mb-5">{user.email}</div>
          <div className="flex flex-col gap-1 text-sm border-t border-gray-100 pt-4">
            <Link href="/uye-siparisleri" className="py-2 hover:text-[#ff6100]">Siparişlerim</Link>
            <Link href="/favorilerim" className="py-2 hover:text-[#ff6100]">Favorilerim</Link>
            <Link href="/sepet" className="py-2 hover:text-[#ff6100]">Sepetim</Link>
            <button onClick={logout} className="py-2 text-left hover:text-[#ff6100]">Çıkış Yap</button>
          </div>
        </aside>
        <div className="flex flex-col gap-5">
          <div className="bg-gradient-to-r from-[#ff6100] to-[#ff944d] text-white rounded-custom p-6">
            <div className="text-sm opacity-90">Merhaba,</div>
            <div className="text-2xl font-bold">{user.name}</div>
            <p className="text-sm mt-2 opacity-90">1887&apos;den gelen lezzet yolculuğumuza hoş geldiniz. Siparişlerinizi buradan takip edebilirsiniz.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link href="/uye-siparisleri" className="border-custom rounded-custom p-5 hover:shadow-md transition-shadow">
              <div className="text-2xl mb-2">📦</div><div className="font-semibold">Siparişlerim</div><div className="text-xs text-gray-500 mt-1">Sipariş geçmişi ve takip</div>
            </Link>
            <Link href="/favorilerim" className="border-custom rounded-custom p-5 hover:shadow-md transition-shadow">
              <div className="text-2xl mb-2">♥</div><div className="font-semibold">{favorites.length} Favori Ürün</div><div className="text-xs text-gray-500 mt-1">Beğendiğiniz lezzetler</div>
            </Link>
            <Link href="/sepet" className="border-custom rounded-custom p-5 hover:shadow-md transition-shadow">
              <div className="text-2xl mb-2">🛒</div><div className="font-semibold">{cart.count} Ürün Sepette</div><div className="text-xs text-gray-500 mt-1">{formatPrice(cart.total)} TL tutarında</div>
            </Link>
          </div>
          <div className="border-custom rounded-custom p-5">
            <h2 className="font-semibold text-lg mb-3">Üyelik Bilgilerim</h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div><div className="text-gray-500 text-xs">Ad Soyad</div><div>{user.name}</div></div>
              <div><div className="text-gray-500 text-xs">E-posta</div><div>{user.email}</div></div>
              <div><div className="text-gray-500 text-xs">Telefon</div><div>{user.phone || "—"}</div></div>
              <div><div className="text-gray-500 text-xs">Üyelik</div><div>Aktif</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
