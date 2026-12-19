"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Category, Product } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";

const SORT_OPTIONS = [
  { value: "default", label: "Önerilen" },
  { value: "price-asc", label: "Artan Fiyat" },
  { value: "price-desc", label: "Azalan Fiyat" },
  { value: "name", label: "Ürün Adı (A-Z)" },
  { value: "rating", label: "En Çok Beğenilen" },
] as const;

type SortValue = (typeof SORT_OPTIONS)[number]["value"];
type MenuKey = "category" | "sort";

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z" />
    </svg>
  );
}

function CategoryIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor" className="shrink-0">
      <path fillRule="evenodd" d="M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor" className="shrink-0">
      <path fillRule="evenodd" d="M11.5 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L11 2.707V14.5a.5.5 0 0 0 .5.5m-7-14a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L4 13.293V1.5a.5.5 0 0 1 .5-.5" />
    </svg>
  );
}

const itemBase = "flex w-full items-center justify-between gap-3 py-2.5 pr-4 text-left text-sm transition-colors";
const itemActive = "bg-[#fff7f2] font-semibold text-[#ff6100]";
const itemPassive = "text-gray-700 hover:bg-gray-50";

export default function ProductListing({ allProducts, categories, title, description, initialCategory = "", query = "" }: {
  allProducts: Product[];
  categories: Category[];
  title: string;
  description: string;
  initialCategory?: string;
  query?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState<SortValue>("default");
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const toolbarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (!openMenu) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!toolbarRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMenu]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const product of allProducts) {
      for (const slug of product.categorySlugs) counts.set(slug, (counts.get(slug) ?? 0) + 1);
    }
    return counts;
  }, [allProducts]);

  const list = useMemo(() => {
    const q = query.toLocaleLowerCase("tr");
    let result = allProducts.filter((p) =>
      (!category || p.categorySlugs.includes(category)) &&
      (!q || p.name.toLocaleLowerCase("tr").includes(q) || p.slug.includes(q))
    );
    if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name, "tr"));
    if (sort === "rating") result = [...result].sort((a, b) => b.reviewCount - a.reviewCount);
    return result;
  }, [allProducts, category, query, sort]);

  const activeSort = SORT_OPTIONS.find((option) => option.value === sort) ?? SORT_OPTIONS[0];
  const activeCategory = categories.find((item) => item.slug === category);
  const activeParent = activeCategory?.parentSlug ? categories.find((item) => item.slug === activeCategory.parentSlug) : undefined;
  const onCategoryPage = pathname.startsWith("/kategori/");
  const topLevel = categories.filter((item) => !item.parentSlug);

  const chooseCategory = (slug: string) => {
    setOpenMenu(null);
    if (onCategoryPage) {
      if (slug === category) return;
      setCategory(slug);
      router.push(slug ? `/kategori/${slug}` : "/arama");
      return;
    }
    setCategory(slug);
  };

  const bucketClass = (active: boolean) =>
    `inline-flex h-10 items-center gap-2 rounded-custom border bg-white px-3 text-sm font-medium transition-colors ${
      active ? "border-[#ff6100] text-[#ff6100]" : "border-[#e5e7eb] text-[#111827] hover:border-[#ff6100]"
    }`;

  const renderItem = (item: Category, child = false) => {
    const active = category === item.slug;
    const count = categoryCounts.get(item.slug) ?? 0;
    return (
      <button
        key={item.slug}
        type="button"
        role="menuitemradio"
        aria-checked={active}
        onClick={() => chooseCategory(item.slug)}
        className={`${itemBase} ${child ? "pl-8 text-[13px]" : "pl-4"} ${active ? itemActive : itemPassive}`}
      >
        <span className="flex min-w-0 items-center gap-2">
          {child && <span aria-hidden="true" className="text-[10px] text-gray-300">└</span>}
          <span className="truncate">{item.name}</span>
        </span>
        <span className="shrink-0 text-xs text-gray-400">{count}</span>
      </button>
    );
  };

  return (
    <div className="container pb-12">
      <nav className="breadcrumb" style={{ padding: "10px 0 12px" }}>
        <Link href="/">Ana Sayfa</Link><span>›</span>
        {activeParent && (
          <>
            <Link href={`/kategori/${activeParent.slug}`}>{activeParent.name}</Link><span>›</span>
          </>
        )}
        <span>{title}</span>
      </nav>
      <h1 className="sr-only">{title}</h1>
      <p className="sr-only">{description}</p>

      <div
        ref={toolbarRef}
        className="sticky top-0 z-40 -mx-4 mb-4 flex items-center justify-between gap-2 border-y border-gray-100 bg-white px-4 py-2 sm:mx-0 sm:rounded-custom sm:border sm:border-gray-200 sm:px-3"
      >
        <div className="flex min-w-0 items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((current) => (current === "category" ? null : "category"))}
              aria-haspopup="menu"
              aria-expanded={openMenu === "category"}
              className={bucketClass(openMenu === "category" || !!activeCategory)}
            >
              <CategoryIcon />
              <span>Kategoriler</span>
              {activeCategory && <span className="hidden max-w-[150px] truncate text-xs font-normal text-gray-500 sm:inline">· {activeCategory.name}</span>}
              <ChevronIcon open={openMenu === "category"} />
            </button>
            {openMenu === "category" && (
              <div
                role="menu"
                aria-label="Kategoriler"
                className="absolute left-0 top-full z-50 mt-2 w-[288px] max-w-[calc(100vw-32px)] overflow-hidden rounded-custom border border-[#e5e7eb] bg-white shadow-xl"
              >
                <div className="max-h-[380px] overflow-y-auto py-1.5">
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={!category}
                    onClick={() => chooseCategory("")}
                    className={`${itemBase} pl-4 ${!category ? itemActive : itemPassive}`}
                  >
                    <span>Tüm Ürünler</span>
                    <span className="shrink-0 text-xs text-gray-400">{allProducts.length}</span>
                  </button>
                  {topLevel.map((item) => {
                    const children = categories.filter((child) => child.parentSlug === item.slug);
                    return (
                      <div key={item.slug}>
                        {renderItem(item)}
                        {children.length > 0 && (
                          <div className="ml-4 border-l border-gray-100">{children.map((child) => renderItem(child, true))}</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((current) => (current === "sort" ? null : "sort"))}
              aria-haspopup="menu"
              aria-expanded={openMenu === "sort"}
              className={bucketClass(openMenu === "sort" || sort !== "default")}
            >
              <SortIcon />
              <span className="truncate">{sort === "default" ? "Sırala" : activeSort.label}</span>
              <ChevronIcon open={openMenu === "sort"} />
            </button>
            {openMenu === "sort" && (
              <div
                role="menu"
                aria-label="Sıralama"
                className="absolute left-0 top-full z-50 mt-2 w-[224px] max-w-[calc(100vw-32px)] overflow-hidden rounded-custom border border-[#e5e7eb] bg-white py-1.5 shadow-xl"
              >
                {SORT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={sort === option.value}
                    onClick={() => { setSort(option.value); setOpenMenu(null); }}
                    className={`${itemBase} pl-4 ${sort === option.value ? itemActive : itemPassive}`}
                  >
                    <span>{option.label}</span>
                    {sort === option.value && <span aria-hidden="true" className="shrink-0">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="hidden shrink-0 text-sm text-gray-600 sm:block">Toplam <b>{list.length}</b> ürün</div>
      </div>

      {list.length ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="empty-state border-custom rounded-custom">
          <div className="mb-3 text-4xl">🔎</div>
          <h2 className="text-lg font-semibold">Ürün bulunamadı</h2>
          <p className="text-sm text-gray-600">Arama kriterlerinizi değiştirerek tekrar deneyin.</p>
          <button onClick={() => { setCategory(""); setSort("default"); }} className="btn btn-outline-primary mt-4">Filtreleri Temizle</button>
        </div>
      )}
    </div>
  );
}
