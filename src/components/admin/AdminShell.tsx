"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { adminFetch, getAdminToken, setAdminToken } from "@/lib/admin-api";

type Admin = { id: number; name: string; email: string };

const links = [
  { href: "/admin", label: "Genel Bakış", icon: "▦" },
  { href: "/admin/siparisler", label: "Siparişler", icon: "▤" },
  { href: "/admin/kullanicilar", label: "Kullanıcılar", icon: "◉" },
  { href: "/admin/mesajlar", label: "İletişim Mesajları", icon: "✉" },
  { href: "/admin/ayarlar", label: "Site Ayarları", icon: "⚙" },
];

export default function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const attemptsRef = useRef(0);

  const verify = useCallback(async () => {
    setLoading(true);
    setError("");
    // Pick the token up from the URL (works when cookies and storage are blocked) and keep the URL clean.
    try {
      const url = new URL(window.location.href);
      const urlToken = url.searchParams.get("t");
      if (urlToken) {
        setAdminToken(urlToken);
        url.searchParams.delete("t");
        window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
      }
    } catch { /* ignore malformed URLs */ }

    if (!getAdminToken()) {
      setLoading(false);
      setError("Oturum bulunamadı. Lütfen giriş yapın.");
      return;
    }

    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        const res = await adminFetch("/api/admin/auth/me", { cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.admin) {
          setAdmin(data.admin);
          setLoading(false);
          return;
        }
        if (res.status !== 401 && res.status !== 403) {
          setLoading(false);
          setError(`Sunucu hatası (${res.status}). Lütfen tekrar deneyin.`);
          return;
        }
      } catch {
        if (attempt === 3) {
          setLoading(false);
          setError("Bağlantı kurulamadı. Lütfen tekrar deneyin.");
          return;
        }
      }
      await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
    }
    setLoading(false);
    setError("Oturum doğrulanamadı. Lütfen tekrar giriş yapın.");
  }, []);

  useEffect(() => {
    attemptsRef.current += 1;
    void verify();
  }, [verify, pathname]);

  const logout = async () => {
    await adminFetch("/api/admin/auth/logout", { method: "POST" }).catch(() => null);
    setAdminToken("");
    router.replace("/admin/giris");
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center text-sm text-gray-500">Yönetim paneli yükleniyor...</div>;

  if (!admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6f7f9] p-4">
        <div className="w-full max-w-[420px] rounded-custom border border-gray-200 bg-white p-6 text-center shadow-sm">
          <h1 className="mb-2 text-lg font-bold">Yönetim paneline girilemedi</h1>
          <p className="mb-5 text-sm text-gray-600">{error || "Oturum doğrulanamadı."}</p>
          <div className="flex flex-col gap-2">
            <button className="btn btn-primary w-full" onClick={() => void verify()}>Tekrar Dene</button>
            <button className="btn btn-outline-primary w-full" onClick={() => router.replace("/admin/giris")}>Giriş Sayfasına Dön</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f7f9]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full shrink-0 bg-[#111827] text-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-[240px]">
          <div className="p-5">
            <Link href="/" className="flex items-center gap-3">
              <img src="/images/logo.svg" alt="İmam Çağdaş" className="h-12 w-12 rounded bg-white p-1" />
              <span><span className="block text-sm font-bold">İmam Çağdaş</span><span className="block text-xs text-gray-400">Yönetim Paneli</span></span>
            </Link>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-3 pb-4 lg:flex-col lg:overflow-visible">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={`flex shrink-0 items-center gap-3 rounded-custom px-3 py-2.5 text-sm transition-colors ${pathname === link.href ? "bg-[#ff6100] text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"}`}>
                <span className="w-5 text-center">{link.icon}</span>{link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden border-t border-white/10 p-4 text-xs text-gray-400 lg:block">
            <div className="mb-1 font-semibold text-white">{admin.name}</div>
            <div className="mb-4 break-all">{admin.email}</div>
            <Link href="/" className="mb-2 block hover:text-white">Siteyi Görüntüle</Link>
            <button onClick={logout} className="hover:text-white">Çıkış Yap</button>
          </div>
        </aside>
        <main className="min-w-0 grow p-4 sm:p-6 lg:ml-[240px] lg:p-8">
          <div className="mb-6 flex items-center justify-between gap-4 lg:hidden">
            <span className="font-semibold">{admin.name}</span>
            <button onClick={logout} className="text-sm text-[#ff6100]">Çıkış Yap</button>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
