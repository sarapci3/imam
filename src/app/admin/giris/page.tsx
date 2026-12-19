"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminFetch, setAdminToken } from "@/lib/admin-api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }), credentials: "same-origin" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || "Giriş yapılamadı."); return; }
      if (!data.token) { setError("Sunucudan oturum bilgisi alınamadı. Lütfen tekrar deneyin."); return; }
      setAdminToken(data.token);
      // Verify the session before navigating so a failed login never bounces back silently.
      const verify = await adminFetch("/api/admin/auth/me", { cache: "no-store" });
      const verifyData = await verify.json().catch(() => ({}));
      if (!verify.ok || !verifyData.admin) {
        setError("Oturum doğrulanamadı. Lütfen tekrar deneyin.");
        return;
      }
      // The token also travels in the URL so the panel opens even if cookies/storage are blocked.
      router.replace(`/admin?t=${encodeURIComponent(data.token)}`);
      router.refresh();
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111827] p-4">
      <div className="w-full max-w-[420px] rounded-custom bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-6 text-center">
          <img src="/images/logo.svg" alt="İmam Çağdaş" className="mx-auto mb-3 h-16 w-16" />
          <h1 className="text-xl font-bold">Yönetim Paneli</h1>
          <p className="mt-1 text-sm text-gray-500">Sipariş, müşteri ve site ayarlarını yönetin.</p>
        </div>
        {error && <div className="mb-4 rounded-custom border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</div>}
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div><label className="form-label">Yönetici E-postası</label><input required type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@imamcagdas.com" autoComplete="username" /></div>
          <div><label className="form-label">Şifre</label><input required type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Şifreniz" autoComplete="current-password" /></div>
          <button disabled={busy} className="btn btn-primary w-full">{busy ? "Giriş yapılıyor..." : "Panele Giriş Yap"}</button>
        </form>
      </div>
    </div>
  );
}
