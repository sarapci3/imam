import Link from "next/link";
import { blogPosts } from "@/lib/catalog";

export const metadata = { title: "Hakkımızda | İmam Çağdaş" };

export default function AboutPage() {
  return (
    <div className="container py-8 pb-16">
      <div className="breadcrumb"><Link href="/">Ana Sayfa</Link><span>›</span><span>Hakkımızda</span></div>
      <div className="grid lg:grid-cols-[340px_1fr] gap-8 items-start">
        <img src="/images/promo-tepsi.jpg" alt="İmam Çağdaş" className="rounded-custom w-full" style={{ height: 420, objectFit: "cover" }} />
        <div>
          <div className="text-xs font-semibold text-[#ff6100] mb-1">1887 Yılından Günümüze</div>
          <h1 className="text-3xl font-bold mb-5">Kuşaktan Kuşağa Geçen, Değişmeyen Lezzet</h1>
          <div className="text-sm leading-8 text-gray-700 flex flex-col gap-4">
            <p>İmam Çağdaş’ın tarihi 1887 yılına uzanır. Halep’ten gelen Hacı Hüseyin Efendi (Çağdaş) kentin 34’üncü esnafı olarak Maarif’te bir dükkan açar. Daha sonra Gaziantep Kalesi’nin yerleşim alanı olarak ihtiyaca cevap vermemesi üzerine çevrede birçok han yapılır ve kentin ilk çarşısı olan Uzun Çarşı kentin merkezi olur.</p>
            <p>Hacı Hüseyin Efendi de 1898 yılında Uzun Çarşı’ya taşınır. Hacı Hüseyin Efendi’den sonra işi devralan ve müesseseye ismini veren İmam Usta, vefat ettiği 1964 yılına kadar lezzet merkezi olma geleneğini sürdürür. İmam Usta’dan sonra da oğlu Talat Çağdaş bayrağı devralır.</p>
            <p>Bugün aynı titizlikle, el açması 0.1 mm kalınlığındaki yufka, hakiki Antep fıstığı ve sade yağ ile üretilen baklavalarımız; odun ateşinde pişirilir, günlük olarak hazırlanır ve Türkiye’nin dört bir yanına aynı gün kargoya verilir.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            {[["1887", "Kuruluş"], ["4. Nesil", "Ustalık"], ["0.1 mm", "Yufka İnceliği"]].map(([a, b]) => (
              <div key={b} className="bg-[#f9fafb] rounded-custom p-5 text-center"><div className="text-2xl font-bold text-[#ff6100]">{a}</div><div className="text-xs text-gray-600 mt-1">{b}</div></div>
            ))}
          </div>
        </div>
      </div>
      <div className="section-head mt-14"><h2>Basında Biz & Lezzet Sırrı</h2><p>Son Blog Yazılarımız</p></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {blogPosts.map((b) => (
          <div key={b.title} className="border-custom rounded-custom overflow-hidden">
            <img src={b.image} alt={b.title} style={{ width: "100%", height: 170, objectFit: "cover" }} />
            <div className="p-4"><div className="text-xs text-gray-500">{b.date}</div><div className="font-semibold text-sm mt-1">{b.title}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}
