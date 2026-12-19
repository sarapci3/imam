import Link from "next/link";
import { blogPosts } from "@/lib/catalog";

export const metadata = { title: "Blog | İmam Çağdaş" };

export default function BlogPage() {
  return (
    <div className="container py-8 pb-16">
      <div className="breadcrumb"><Link href="/">Ana Sayfa</Link><span>›</span><span>Blog</span></div>
      <div className="section-head"><h2>Blog</h2><p>Lezzet sırrı, Gaziantep ve İmam Çağdaş&apos;tan hikayeler</p></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {blogPosts.map((b) => (
          <article key={b.title} className="border-custom rounded-custom overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <img src={b.image} alt={b.title} style={{ width: "100%", height: 190, objectFit: "cover" }} />
            <div className="p-4 flex flex-col grow">
              <div className="text-xs text-gray-500">{b.date} · {b.cat}</div>
              <h3 className="font-semibold text-sm mt-2 mb-2">{b.title}</h3>
              <p className="text-xs text-gray-600 line-clamp-2 grow">{b.excerpt}</p>
              <span className="text-[#ff6100] text-xs font-semibold mt-4">Devamını Oku →</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
