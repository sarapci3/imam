"use client";

import { useState } from "react";
import { setAdminToken } from "@/lib/admin-api";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }), credentials: "same-origin" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || "Giriş yapılamadı."); return; }
      if (!data.token) { setError("Oturum anahtarı alınamadı. Lütfen tekrar deneyin."); return; }
      setAdminToken(data.token);
      // A full navigation keeps the signed token in the URL. It is retained there as a
      // fallback when the preview iframe blocks cookies and browser storage.
      window.location.assign(`/admin?t=${encodeURIComponent(data.token)}`);
    } catch {
      setError("Bağlantı hatası.");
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
          <div><label className="form-label">Yönetici E-postası</label><input required type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@imamcagdas.com" /></div>
          <div><label className="form-label">Şifre</label><input required type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Şifreniz" /></div>
          <button disabled={busy} className="btn btn-primary w-full">{busy ? "Giriş yapılıyor..." : "Panele Giriş Yap"}</button>
        </form>
      </div>
    </div>
  );
}
