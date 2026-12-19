import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProduct, products } from "@/lib/catalog";
import ProductDetail from "@/components/ProductDetail";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p ? `${p.name} | İmam Çağdaş` : "Ürün | İmam Çağdaş" };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const related = products
    .filter((x) => x.id !== p.id && x.categorySlugs.some((slug) => p.categorySlugs.includes(slug)))
    .slice(0, 8);
  return <ProductDetail key={p.id} product={p} related={related.length ? related : products.slice(0, 8)} />;
}
