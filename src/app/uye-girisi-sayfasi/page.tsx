"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { clientApiFetch, withSessionToken } from "@/lib/client-api";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { refresh, notify, applySession } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await clientApiFetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || "Giriş yapılamadı."); return; }
      applySession(data.user, data.token);
      await refresh();
      notify(`Hoş geldiniz, ${data.user.name}!`);
      if (data.adminToken && !params.get("next")) {
        // Store owners land in the admin panel when they sign in with their admin account.
        const { setAdminToken } = await import("@/lib/admin-api");
        setAdminToken(data.adminToken);
        router.push(`/admin?t=${encodeURIComponent(data.adminToken)}`);
        return;
      }
      router.push(withSessionToken(params.get("next") || "/hesabim", data.token));
      router.refresh();
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[464px]">
      <h1 className="mb-8 text-center text-[28px] font-bold">ÜYE GİRİŞİ</h1>
      {error && <div className="mb-4 rounded-custom border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</div>}
      <form onSubmit={submit} className="flex flex-col gap-4">
        <input required type="email" autoComplete="email" className="form-control !h-[46px]" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-Posta" aria-label="E-Posta" />
        <div className="relative">
          <input required type={showPassword ? "text" : "password"} autoComplete="current-password" className="form-control !h-[46px] !pr-12" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Şifre" aria-label="Şifre" />
          <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-gray-500" aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}>
            {showPassword ? <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 4.2A10.8 10.8 0 0 1 12 4c5.5 0 10 8 10 8a18 18 0 0 1-2.1 3.1M6.6 6.6C3.7 8.5 2 12 2 12s4.5 8 10 8a10.7 10.7 0 0 0 4.1-.8"/></svg> : <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M2 12s4.5-8 10-8 10 8 10 8-4.5 8-10 8S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>}
          </button>
        </div>
        <button type="button" onClick={() => notify("Şifre sıfırlama için bilgi@imamcagdas.com adresine yazabilirsiniz.")} className="self-start text-sm hover:text-[#ff6100]">Şifremi Unuttum</button>
        <button disabled={busy} className="btn btn-primary mt-2 w-full uppercase">{busy ? "GİRİŞ YAPILIYOR..." : "GİRİŞ YAP"}</button>
      </form>
      <div className="mt-8 text-center text-sm">
        Henüz üye değil misiniz? <Link href="/uye-kayit" className="font-medium text-[#ff6100] hover:underline">Hızlıca üye olun ›</Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return <div className="container py-10 pb-20"><Suspense><LoginForm /></Suspense></div>;
}
