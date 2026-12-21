"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { blogPosts, featuredCategories, heroSlides, products, stories } from "@/lib/catalog";
import ProductRow from "@/components/ProductRow";
import ProductCard from "@/components/ProductCard";

const values = [
  { icon: "icon-ates.svg", title: "ATEŞ", sub: "Odun Ateşinde Pişirilir" },
  { icon: "icon-dogal.svg", title: "DOĞAL", sub: "Katkı Maddesi İçermez" },
  { icon: "icon-elisi.svg", title: "EL İŞİ", sub: "Ustalarımız Tarafından Açılır" },
  { icon: "icon-incelik.svg", title: "İNCELİK", sub: "0.1 mm Kalınlığında Yufka ile Yapılmıştır" },
  { icon: "icon-taze.svg", title: "TAZE", sub: "Günlük Üretim, Aynı Gün Kargo" },
  { icon: "icon-yoresel.svg", title: "YÖRESEL", sub: "Gaziantep'in Yerel Lezzeti" },
];

const promos = [
  { image: "promo-tepsi.jpg", title: "TEPSİ BAKLAVALAR", sub: "Her Dilimde Ustalık Saklı", href: "/kategori/tepsi-baklavalar", className: "tall" },
  { image: "promo-havuc.jpg", title: "HAVUÇ DİLİM", sub: "Kat Kat Emek, Dilim Dilim Lezzet", href: "/kategori/havuc-dilim", className: "wide" },
  { image: "promo-kurabiye.jpg", title: "KURABİYELER", sub: "Günlük taze üretim", href: "/kategori/kurabiyeler", className: "" },
  { image: "promo-ozelkare.jpg", title: "ÖZEL KARE BAKLAVA", sub: "Her Dilimde Ustalık Saklı.", href: "/kategori/baklavalar", className: "" },
  { image: "promo-dolama.jpg", title: "FISTIK DOLAMA", sub: "Antep Fıstığı ile lezzet patlaması", href: "/kategori/dolama-ve-ezme", className: "" },
];

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const featured = [
    "normal-baklava-27", "fistikli-kuru-baklava", "ozel-kare-baklava-1", "cevizli-baklava-1",
    "havuc-dilim-baklava", "sobiyet-39", "fistik-dolama-1", "ozel-sobiyet",
    "midye-baklava", "karisik-baklava", "fistikli-kurabiye", "mini-yilbasi-paketi",
  ].flatMap((slug) => {
    const product = products.find((p) => p.slug === slug);
    return product ? [product] : [];
  });
  const tabProducts = [
    products.filter((p) => p.isNew).slice(0, 8),
    products.filter((p) => p.categorySlug === "ozel-baklavalar").slice(0, 8),
    [...products].sort((a, b) => b.rating - a.rating).slice(0, 8),
  ][tab];

  return (
    <>
      <div className="container mb-8 lg:mb-16" style={{ paddingTop: 16 }}>
        <div className="hero-wrap">
          {heroSlides.map((s, i) => (
            <Link key={s.image} href={s.href} style={{ display: i === slide ? "block" : "none" }}>
              <img src={s.image} alt="İmam Çağdaş" className="hero-slide" />
            </Link>
          ))}
          <button className="hero-nav hidden lg:flex" style={{ left: 16 }} onClick={() => setSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)} aria-label="Önceki">‹</button>
          <button className="hero-nav hidden lg:flex" style={{ right: 16 }} onClick={() => setSlide((s) => (s + 1) % heroSlides.length)} aria-label="Sonraki">›</button>
          <div className="hero-dots">
            {heroSlides.map((s, i) => <button key={s.image} className={`hero-dot ${i === slide ? "active" : ""}`} onClick={() => setSlide(i)} aria-label={`Slayt ${i + 1}`} />)}
          </div>
        </div>
      </div>

      <div className="container mb-8 lg:mb-16">
        <div className="scroller">
          {stories.map((s) => (
            <Link href={`/urun/${s.slug}`} className="story-item" key={s.name}>
              <img src={s.image} alt={s.name} loading="lazy" />
              <p>{s.name}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="container py-8 lg:py-10">
        <div className="section-head">
          <h2>Öne Çıkan Kategoriler</h2>
          <p>Tüm kategorilerden öne çıkanlarını inceleyebilirsiniz</p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-9 gap-4 lg:gap-6">
          {featuredCategories.map((c) => (
            <Link href={`/kategori/${c.slug}`} className="cat-card" key={c.name}>
              <div className="cat-circle"><img src={c.image} alt={c.name} loading="lazy" /></div>
              <span>{c.name}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="container">
        <ProductRow products={featured} title="Sizin İçin Seçtiklerimiz" subtitle="En çok tercih edilen ürünlerimiz" />
      </div>

      <div className="container py-8 lg:py-12">
        <div className="promo-grid">
          {promos.map((p) => (
            <Link href={p.href} key={p.title} className={`promo ${p.className}`}>
              <img src={`/images/${p.image}`} alt={p.title} loading="lazy" />
              <div className="promo-text"><b>{p.title}</b><span>{p.sub}</span></div>
            </Link>
          ))}
        </div>
      </div>

      <div className="container py-8 lg:py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {values.map((v) => (
            <div key={v.title} className="flex items-center gap-3">
              <img src={`/images/${v.icon}`} alt={v.title} className="value-icon" />
              <div className="flex flex-col gap-0.5 text-center sm:text-left">
                <div className="font-medium text-sm lg:text-base">{v.title}</div>
                <div className="text-gray-600 text-xs">{v.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container py-8 lg:py-12">
        <div className="about-box grid lg:grid-cols-[220px_1fr] gap-8 items-center">
          <div className="flex justify-center"><img src="/images/cagdaslogo.png" alt="İmam Çağdaş 1887" style={{ maxWidth: 180 }} /></div>
          <div>
            <div className="text-xs font-semibold text-[#ff6100] mb-1">Hakkımızda</div>
            <h2 className="text-2xl lg:text-3xl font-bold mb-4">1887 Yılından Günümüze</h2>
            <p className="text-sm leading-7 text-gray-700">
              İmam Çağdaş’ın tarihi 1887 yılına uzanır. Halep’ten gelen Hacı Hüseyin Efendi (Çağdaş) kentin 34’üncü esnafı olarak Maarif’te bir dükkan açar. Daha sonra Gaziantep Kalesi’nin yerleşim alanı olarak ihtiyaca cevap vermemesi üzerine çevrede birçok han yapılır ve kentin ilk çarşısı olan Uzun Çarşı kentin merkezi olur. Hacı Hüseyin Efendi’de 1898 yılında Uzun Çarşı’ya taşınır. Hacı Hüseyin Efendi’den sonra işi devralan ve müesseseye ismini veren İmam Usta, vefat ettiği 1964 yılına kadar lezzet merkezi olma geleneğini sürdürür. İmam Usta’dan sonra da oğlu Talat Çağdaş bayrağı devralır.
            </p>
            <Link href="/hakkimizda" className="btn btn-outline-primary mt-5">Detay İncele</Link>
          </div>
        </div>
      </div>

      <div className="container py-8 lg:py-12">
        <div className="flex gap-6 border-b border-gray-200 mb-6 overflow-x-auto">
          {["Yeni Ürünler", "Size Özel", "Çok Görüntülenenler"].map((t, i) => (
            <button key={t} className={`tab-btn ${tab === i ? "active" : ""}`} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {tabProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      <div className="container py-8 lg:py-12">
        <div className="section-head"><h2>Son Blog Yazılarımız</h2></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {blogPosts.map((b) => (
            <Link href="/blog" key={b.title} className="border-custom rounded-custom overflow-hidden flex flex-col hover:shadow-md transition-shadow">
              <img src={b.image} alt={b.title} style={{ width: "100%", height: 180, objectFit: "cover" }} loading="lazy" />
              <div className="p-4 flex flex-col grow">
                <div className="text-xs text-gray-500 mb-2">{b.date} · {b.cat}</div>
                <div className="font-semibold text-sm mb-2 line-clamp-2">{b.title}</div>
                <p className="text-xs text-gray-600 line-clamp-2 grow">{b.excerpt}</p>
                <span className="text-[#ff6100] text-xs font-semibold mt-3">Devamını Oku →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
