import { Suspense } from "react";
import { categories, products } from "@/lib/catalog";
import ProductListing from "@/components/ProductListing";

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  return (
    <Suspense>
      <ProductListing allProducts={products} categories={categories} title={q ? `“${q}” için arama sonuçları` : "Tüm Ürünler"} description="İmam Çağdaş ürünlerinde arama sonuçları" query={q} />
    </Suspense>
  );
}
