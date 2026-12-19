"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories } from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";

const defaultAnnouncements = [
  "1887 Yılından Günümüze",
  "Kuşaktan Kuşağa Geçen, Değişmeyen Lezzet",
  "Ücretsiz kargo fırsatı - 2200 TL üzeri siparişlerde!",
  "MTN Kargo İle Saat 15.00 'a Kadar Verilen Siparişler, Aynı Gün Kargo Çıkışı Sağlanmaktadır",
];

const nav = [
  { name: "Baklavalar", href: "/kategori/baklavalar", mega: true },
  { name: "Tepsi Baklavalar", href: "/kategori/tepsi-baklavalar" },
  { name: "Kurabiyeler", href: "/kategori/kurabiyeler" },
  { name: "Kuruyemiş", href: "/kategori/kuruyemis" },
  { name: "Özel Baklavalar", href: "/kategori/ozel-baklavalar" },
  { name: "Lahmacunlar", href: "/kategori/yemek" },
  { name: "Blog", href: "/blog" },
  { name: "İletişim", href: "/iletisim" },
];

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "user") return <svg {...common}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
  if (name === "heart") return <svg {...common}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>;
  if (name === "cart") return <svg {...common}><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>;
  if (name === "search") return <svg {...common}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
  if (name === "phone") return <svg {...common}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1z"/></svg>;
  if (name === "mail") return <svg {...common}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>;
  if (name === "menu") return <svg {...common}><path d="M4 6h16M4 12h16M4 18h16"/></svg>;
  if (name === "close") return <svg {...common}><path d="M18 6 6 18M6 6l12 12"/></svg>;
  if (name === "chevron") return <svg {...common}><path d="m9 18 6-6-6-6"/></svg>;
  if (name === "down") return <svg {...common}><path d="m6 9 6 6 6-6"/></svg>;
  return null;
}

export { Icon };

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, cart, logout, settings } = useStore();
  const announcements = settings?.announcements?.length ? settings.announcements : defaultAnnouncements;
  const [annIdx, setAnnIdx] = useState(0);
  const [q, setQ] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setAnnIdx((i) => (i + 1) % announcements.length), 5000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { setMobileOpen(false); setAcctOpen(false); setMegaOpen(false); }, [pathname]);
  if (pathname.startsWith("/admin")) return null;

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/arama?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <>
      <div className="announcement">
        <div className="container" style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <button onClick={() => setAnnIdx((i) => (i - 1 + announcements.length) % announcements.length)} aria-label="Önceki" className="hidden lg:flex absolute left-4 opacity-80 hover:opacity-100">‹</button>
          <div className="announcement-track">
            {annIdx === 0 && <img src="/images/star.svg" width={24} height={24} alt="1887" style={{ width: 24, height: 24 }} />}
            <span>{announcements[annIdx]}</span>
          </div>
          <button onClick={() => setAnnIdx((i) => (i + 1) % announcements.length)} aria-label="Sonraki" className="hidden lg:flex absolute right-4 opacity-80 hover:opacity-100">›</button>
        </div>
      </div>

      <div className="topbar hidden lg:block">
        <div className="container flex items-center py-3">
          <div className="flex gap-4 w-1/2">
            <Link href="/uye-siparisleri" className="hover:underline">Siparişlerim</Link>
            <Link href="/blog" className="hover:underline">Blog</Link>
            <Link href="/hakkimizda" className="hover:underline">Basında Biz</Link>
            <Link href="/siparis-takip" className="hover:underline">Sipariş Takip</Link>
          </div>
          <div className="w-1/2 flex justify-end">
            <ul className="flex items-center gap-4">
              <li className="border-r pr-4"><a href={`tel:${(settings?.phone ?? "0342 220 45 45").replace(/\s/g, "")}`} className="flex items-center gap-1"><Icon name="phone" size={14} />{settings?.phone ?? "0342 220 45 45 - 220 70 80"}</a></li>
              <li className="border-r pr-4"><a href={`mailto:${settings?.email ?? "bilgi@imamcagdas.com"}`} className="flex items-center gap-1"><Icon name="mail" size={14} />{settings?.email ?? "bilgi@imamcagdas.com"}</a></li>
              <li className="flex items-center gap-1 cursor-pointer"><img src="/images/tr.webp" alt="Türkçe" width={16} height={16} className="rounded-sm" /> <span className="uppercase">tr</span> <Icon name="down" size={12} /></li>
            </ul>
          </div>
        </div>
      </div>

      <header className="main-header">
        <div className="container flex flex-wrap items-center justify-between gap-y-3 py-3 lg:py-4">
          <button className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Menü"><Icon name="menu" size={25} /></button>
          <Link href="/" className="flex-1 sm:flex-none flex justify-center sm:justify-start" aria-label="İmam Çağdaş anasayfa">
            <img src="/images/logo.svg" alt="İmam Çağdaş" className="logo-img" />
          </Link>
          <form onSubmit={submitSearch} className="w-full lg:w-1/3 order-last lg:order-none relative">
            <input value={q} onChange={(e) => setQ(e.target.value)} className="form-control search-input" placeholder="Ürün, Marka veya Kategori Ara" aria-label="Arama" />
            <button type="submit" aria-label="Ara" className="absolute right-0 top-0 h-10 w-11 flex items-center justify-center"><Icon name="search" size={16} /></button>
          </form>
          <div className="flex items-center gap-4 lg:gap-5">
            <Link href="/favorilerim" className="header-icon-btn hidden sm:flex"><Icon name="heart" size={20} /><span className="hidden lg:inline">Favorilerim</span></Link>
            {user ? (
              <div className="relative hidden sm:block">
                <button onClick={() => setAcctOpen((v) => !v)} className="header-icon-btn" aria-label="Hesabım" aria-expanded={acctOpen}><Icon name="user" size={20} /><span className="hidden lg:inline">Hesabım</span></button>
                {acctOpen && (
                  <div className="absolute right-0 top-full mt-3 bg-white border border-gray-200 rounded-custom shadow-lg py-3 px-4 min-w-[180px] z-[1000] text-sm">
                    <div className="font-semibold border-b border-gray-100 pb-2 mb-2">{user.name}</div>
                    {user.role === "admin" && <Link href="/admin" className="block py-1 font-semibold text-[#ff6100] hover:underline">Yönetim Paneli</Link>}
                    <Link href="/hesabim" className="block py-1 hover:text-[#ff6100]">Hesabım</Link>
                    <Link href="/uye-siparisleri" className="block py-1 hover:text-[#ff6100]">Siparişlerim</Link>
                    <button onClick={logout} className="block py-1 hover:text-[#ff6100]">Çıkış Yap</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden lg:flex items-center gap-2 text-xs whitespace-nowrap">
                <Link href="/uye-girisi-sayfasi" className="hover:text-[#ff6100]">Giriş Yap</Link>
                <span className="text-gray-300">|</span>
                <Link href="/uye-kayit" className="hover:text-[#ff6100]">Kayıt Ol</Link>
              </div>
            )}
            <Link href="/sepet" className="header-icon-btn relative">
              <span className="relative"><Icon name="cart" size={22} />{cart.count > 0 && <span className="cart-badge">{cart.count}</span>}</span>
              <span className="hidden lg:inline">Sepetim</span>
            </Link>
          </div>
        </div>

        <div className="nav-bar hidden lg:block" onMouseLeave={() => setMegaOpen(false)}>
          <div className="container">
            <nav className="flex relative">
              {nav.map((item) => (
                <div className="nav-group" key={item.href} onMouseEnter={() => setMegaOpen(Boolean(item.mega))}>
                  <Link href={item.href} className={`nav-link ${pathname === item.href || item.name === "İletişim" ? "active" : ""}`} onFocus={() => item.mega && setMegaOpen(true)}>
                    {item.name}{item.mega && <Icon name="down" size={12} />}
                  </Link>
                </div>
              ))}
            </nav>
          </div>
          {megaOpen && (
            <div className="mega" onMouseEnter={() => setMegaOpen(true)}>
              <div className="container py-6">
                <div className="grid grid-cols-4 gap-x-6 text-xs" style={{ lineHeight: "26px" }}>
                  {categories.filter((c) => c.parentSlug === "baklavalar").map((c) => (
                    <Link key={c.slug} href={`/kategori/${c.slug}`} className="font-medium text-sm hover:text-[#ff6100] transition-colors">{c.name}</Link>
                  ))}
                </div>
                <Link href="/kategori/baklavalar" className="inline-block mt-5 text-[#ff6100] font-semibold underline text-sm">Tümünü Gör</Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-[340px] bg-white overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center font-semibold border-b p-4 text-lg"><span>Menü</span><button onClick={() => setMobileOpen(false)}><Icon name="close" size={20} /></button></div>
            <div className="py-2">
              {nav.map((item) => <Link key={item.href} href={item.href} className="flex items-center justify-between font-semibold px-4 py-3 border-b border-gray-50">{item.name}<Icon name="chevron" size={14} /></Link>)}
              <div className="px-4 py-4 flex flex-col gap-2 text-sm">
                <Link href="/uye-girisi-sayfasi" className="btn btn-outline-primary">Giriş Yap</Link>
                <Link href="/uye-kayit" className="btn btn-primary">Kayıt Ol</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
