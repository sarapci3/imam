"use client";

import Link from "next/link";
import { products } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";

export default function FavoritesPage() {
  const { favorites, loading } = useStore();
  const items = products.filter((p) => favorites.includes(p.id));
  return (
    <div className="container py-8 pb-16">
      <div className="breadcrumb"><Link href="/">Ana Sayfa</Link><span>›</span><span>Favorilerim</span></div>
      <h1 className="text-2xl lg:text-3xl font-bold mb-6">Favorilerim</h1>
      {loading ? <div className="text-gray-500 text-sm">Yükleniyor...</div> : items.length ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <div className="empty-state border-custom rounded-custom">
          <div className="text-5xl mb-4">♡</div>
          <h2 className="text-xl font-semibold mb-2">Favori listeniz boş</h2>
          <p className="text-gray-600 text-sm mb-5">Beğendiğiniz ürünlerdeki kalp simgesine dokunarak listenize ekleyin.</p>
          <Link href="/kategori/baklavalar" className="btn btn-primary">Ürünleri Keşfet</Link>
        </div>
      )}
    </div>
  );
}
