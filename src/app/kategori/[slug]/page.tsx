import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, getCategory, products } from "@/lib/catalog";
import ProductListing from "@/components/ProductListing";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  return { title: c ? `${c.name} | İmam Çağdaş` : "Kategoriler | İmam Çağdaş" };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  return <ProductListing key={c.slug} allProducts={products} categories={categories} title={c.name} description={c.description} initialCategory={c.slug} />;
}
