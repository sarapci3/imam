import { NextResponse } from "next/server";
import { categories, products } from "@/lib/catalog";
import { ensureSeeded } from "@/lib/server";

export async function GET(request: Request) {
  await ensureSeeded();
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().toLocaleLowerCase("tr");
  const category = searchParams.get("category") ?? "";
  const sort = searchParams.get("sort") ?? "default";
  let list = products.filter((p) =>
    (!category || p.categorySlugs.includes(category)) &&
    (!q || p.name.toLocaleLowerCase("tr").includes(q) || p.slug.includes(q))
  );
  if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "tr"));
  return NextResponse.json({ products: list, categories, total: list.length });
}
