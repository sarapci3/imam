"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { clientApiFetch } from "@/lib/client-api";

const columns = [
  { title: "Kategoriler", links: [
    ["Baklavalar", "/kategori/baklavalar"], ["Tepsi Baklavalar", "/kategori/tepsi-baklavalar"],
    ["Kurabiyeler", "/kategori/kurabiyeler"], ["Kuruyemiş", "/kategori/kuruyemis"],
    ["Özel Baklavalar", "/kategori/ozel-baklavalar"], ["Hediye Paketleri", "/kategori/ozel-baklavalar"],
  ] },
  { title: "Önemli Bilgiler", links: [
    ["K.V.K.K.", "/hakkimizda"], ["Teslimat Koşulları", "/hakkimizda"], ["Üyelik Sözleşmesi", "/hakkimizda"],
    ["Satış Sözleşmesi", "/hakkimizda"], ["İşlem Rehberi", "/hakkimizda"],
    ["Gizlilik ve Güvenlik", "/hakkimizda"], ["Garanti ve İade Koşulları", "/hakkimizda"],
  ] },
  { title: "Hızlı Erişim", links: [
    ["Anasayfa", "/"], ["İletişim", "/iletisim"], ["Müşteri Hizmetleri", "/iletisim"],
    ["Sepetim", "/sepet"], ["Siparişlerim", "/uye-siparisleri"], ["Hakkımızda", "/hakkimizda"],
  ] },
];

export default function Footer() {
  const { notify, settings } = useStore();
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const [email, setEmail] = useState("");
  const hideNewsletter = ["/sepet", "/odeme", "/uye-girisi-sayfasi", "/uye-kayit", "/siparis-tamamlandi", "/hesabim", "/uye-siparisleri", "/favorilerim"].includes(pathname);
  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await clientApiFetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    if (res.ok) { notify("E-Bülten aboneliğiniz oluşturuldu."); setEmail(""); }
    else notify("Geçerli bir e-posta adresi giriniz.");
  };
  return (
    <footer className="w-full bg-gray-50 text-sm mt-12">
      {!hideNewsletter && <div className="bg-gray-100 py-8 md:py-14">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-4">
              <div className="font-semibold text-lg lg:text-xl mb-1">E-Bülten Aboneliği</div>
              <div className="text-xs lg:text-sm text-gray-600">Kampanya ve yeniliklerden haberdar olmak için e-bültenimize abone olun!</div>
            </div>
            <form onSubmit={subscribe} className="max-w-lg mx-auto relative border-custom rounded-custom overflow-hidden bg-white">
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="E-posta adresinizi giriniz" className="form-control !border-0 !ring-0 !shadow-none !pr-32" />
              <button type="submit" className="absolute inset-y-0 right-0 bg-[#ff6100] text-white px-4 lg:px-6 font-medium">Kayıt Ol</button>
            </form>
          </div>
        </div>
      </div>}
      <div className="py-8 md:py-12 bg-[#f9fafb]">
        <div className="container flex flex-wrap lg:flex-nowrap gap-8">
          {columns.map((col) => (
            <div key={col.title} className="w-full sm:w-1/3 lg:w-auto lg:grow">
              <div className="text-base font-semibold mb-3">{col.title}</div>
              <div className="flex flex-col gap-y-1.5">
                {col.links.map(([label, href]) => <Link key={label} href={href} className="py-0.5 hover:text-[#ff6100] hover:underline">{label}</Link>)}
              </div>
            </div>
          ))}
          <div className="w-full lg:w-[260px]">
            <div className="text-base font-semibold mb-3">Adres &amp; İletişim</div>
            <div className="flex flex-col gap-2 text-gray-700">
              <div><b>Adres</b><br />{settings?.address ?? "Kale Altı Uzun Çarşı No:49"}</div>
              <div><b>Telefon</b><br /><a href={`tel:${(settings?.phone ?? "0342 220 45 45").replace(/\s/g, "")}`} className="hover:text-[#ff6100]">{settings?.phone ?? "0342 220 45 45 - 220 70 80"}</a></div>
              <div><b>E-Posta</b><br /><a href={`mailto:${settings?.email ?? "bilgi@imamcagdas.com"}`} className="hover:text-[#ff6100]">{settings?.email ?? "bilgi@imamcagdas.com"}</a></div>
            </div>
            <div className="flex gap-3 mt-5 text-gray-500 font-semibold text-xs">
              <a href="https://www.facebook.com/imamcagdas1887" target="_blank" rel="noreferrer">Facebook</a><a href="https://twitter.com/imamcagdas1887" target="_blank" rel="noreferrer">Twitter</a><a href="https://www.youtube.com/channel/UCQaFfABiVM25TzjrR9dZiLg" target="_blank" rel="noreferrer">Youtube</a><a href="https://www.instagram.com/imamcagdas1887/?hl=tr" target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} İmam Çağdaş Kebap ve Baklava Tic. A.Ş. · 1887&apos;den beri değişmeyen lezzet
      </div>
    </footer>
  );
}
