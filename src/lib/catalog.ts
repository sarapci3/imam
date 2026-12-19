import { productSeeds, type ProductSeed, type ProductVariant } from "@/lib/products-data";

export type Category = {
  slug: string;
  name: string;
  image: string;
  description: string;
  parentSlug?: string;
};

export type Product = ProductSeed;
export type { ProductVariant };

const img = (n: string) => `/images/${n}`;

// imamcagdas.com ile aynı kategori ağacı: "Baklavalar" ana kategorisi alt kategorilerini kapsar.
export const categories: Category[] = [
  { slug: "baklavalar", name: "Baklavalar", image: img("cat-baklava.jpg"), description: "Gaziantep'in eşsiz fıstığıyla, el açması yufkadan ustalıkla hazırlanan baklava çeşitleri." },
  { slug: "baklava-cesitleri", name: "Baklavalar", image: img("cat-baklava.jpg"), description: "Normal, kuru, özel kare, cevizli, karışık ve midye baklava çeşitleri.", parentSlug: "baklavalar" },
  { slug: "sobiyet", name: "Şöbiyet Çeşitleri", image: img("cat-sobiyet.jpg"), description: "Kaymaklı, fıstıklı şöbiyet çeşitleri.", parentSlug: "baklavalar" },
  { slug: "havuc-dilim", name: "Havuç Dilimi", image: img("cat-havuc.jpg"), description: "Kat kat emek, dilim dilim lezzet.", parentSlug: "baklavalar" },
  { slug: "bulbul-yuvasi", name: "Bülbül Yuvası", image: img("story-bulbul.jpg"), description: "İncecik yufka ve bol fıstıkla bülbül yuvası.", parentSlug: "baklavalar" },
  { slug: "dolama-ve-ezme", name: "Dolama ve Ezme", image: img("cat-dolama.jpg"), description: "Antep fıstığı ile lezzet patlaması.", parentSlug: "baklavalar" },
  { slug: "tuzlu-antep-fistigi", name: "Tuzlu Antep Fıstığı", image: img("prd19.jpg"), description: "Taze kavrulmuş tuzlu Antep fıstığı.", parentSlug: "baklavalar" },
  { slug: "burmali-kadayif", name: "Burmalı Kadayıf", image: img("cat-baklava.jpg"), description: "Çıtır çıtır burmalı kadayıf.", parentSlug: "baklavalar" },
  { slug: "tepsi-baklavalar", name: "Tepsi Baklavalar", image: img("cat-tepsi.jpg"), description: "Sofralarınıza yakışan, taptaze tepsi baklavalar." },
  { slug: "kurabiyeler", name: "Kurabiyeler", image: img("cat-kurabiye.jpg"), description: "Günlük taze üretim, geleneksel kurabiyeler." },
  { slug: "kuruyemis", name: "Kuruyemiş", image: img("cat-kuruyemis.jpg"), description: "Özenle seçilmiş Antep fıstığı ve kuruyemiş çeşitleri." },
  { slug: "ozel-baklavalar", name: "Özel Baklavalar", image: img("story-metalkutu.jpg"), description: "Hediyelik metal kutular ve özel tasarım baklavalar." },
  { slug: "yemek", name: "Lahmacunlar", image: img("prd11.jpg"), description: "İmam Çağdaş mutfağından yöresel lezzetler." },
];

export const topCategories = categories.filter((c) => !c.parentSlug);
export const childCategories = (parentSlug: string) => categories.filter((c) => c.parentSlug === parentSlug);

function slugHash(value: string) {
  let hash = 2166136261;
  for (const char of value) {
    hash ^= char.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

const reviewCountById = new Map<number, number>();
const usedReviewCounts = new Set<number>();
const landmarks = [1000, 1500, 2000];
[...productSeeds].sort((a, b) => a.id - b.id).forEach((product, index) => {
  let value = index < landmarks.length ? landmarks[index] : 1000 + (slugHash(product.slug) % 1001);
  while (usedReviewCounts.has(value)) value = 1000 + ((value - 1000 + 1) % 1001);
  usedReviewCounts.add(value);
  reviewCountById.set(product.id, value);
});

// Stable pseudo-random review counts: different for every product, identical on every render.
export const products: Product[] = productSeeds.map((product) => ({
  ...product,
  reviewCount: reviewCountById.get(product.id) ?? 1000,
}));

// Keep previously shared/bookmarked URLs working after syncing real site slugs.
const aliases: Record<string, string> = {
  "normal-baklava": "normal-baklava-27",
  "cevizli-baklava": "cevizli-baklava-1",
  "ozel-kare-baklava": "ozel-kare-baklava-1",
  "bulbul-yuvasi": "bulbul-yuvasi-1",
  "cevizli-baklava-tepsi": "cevizli-baklava",
  "normal-baklava-tepsi": "normal-baklava-tepsisi",
  "bulbul-yuvasi-tepsi": "bulbul-yuvasi-tepsisi",
  "havuc-dilim-tepsi": "havuc-dilim-baklava-tepsisi",
  "midye-baklava-tepsi": "midye-baklava-49",
  "ozel-kare-baklava-tepsi": "ozel-kare-baklava-tepsisi",
  "fistik-dolama-tepsi": "fistik-dolama-tepsisi",
  "sobiyet-tepsi": "sobiyet",
  "fistik-ezmesi-tepsi": "fistik-ezmesi",
  "burmali-kadayif": "wwwimamcagdas",
  "imamcagdas-yilbasi-ozel-tepsi": "imamcagdas-kucuk-boy-yilbasi-ozel-tepsi-baklava",
  "hediyelik-nostaljik-mini-metal-kutu": "yaprak-sobiyet",
  "hediyelik-nostaljik-metal-kutu": "hediyelik-nostaljik-metal-kutuda-karisik-baklava",
  "hediyelik-metal-kutuda-fistik-ezmesi": "hediyelik-metal-kutuda-kare-ezme",
  "metal-kutuda-mutlu-yillar": "yaprak-sobiyet-1",
  "isimli-ozel-karisik": "sevgililer-gunu-karisik-baklava-tepsisi-15kg-seni-seviyorum-yazili",
};

export const getProduct = (slug: string) => {
  const direct = products.find((p) => p.slug === slug);
  if (direct) return direct;
  const normalized = aliases[slug];
  return normalized ? products.find((p) => p.slug === normalized) : undefined;
};
export const getProductById = (id: number) => products.find((p) => p.id === id);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getVariant = (product: Product, variantId?: string | null) =>
  product.variants.find((v) => v.id === variantId);
export const getSingleVariant = (product: Product) =>
  product.variants.length === 1 ? product.variants[0] : undefined;

export const FREE_CARGO_LIMIT = 2200;
export const CARGO_FEE = 0;

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

// Estimated delivery window: the day the customer visits the site and the next day.
// Updates automatically every day (weekday or weekend does not matter).
export function deliveryDateRange() {
  const fmt = (d: Date) => d.toLocaleDateString("tr-TR", { day: "2-digit", month: "2-digit", year: "numeric" });
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return { start: fmt(now), end: fmt(tomorrow), label: `${fmt(now)} - ${fmt(tomorrow)}` };
}

export const stories = [
  { name: "Bülbül Yuvası", image: img("story-bulbul.jpg"), slug: "bulbul-yuvasi-1" },
  { name: "Cevizli Baklava", image: img("story-cevizli.jpg"), slug: "cevizli-baklava-1" },
  { name: "Fıstık Dolama", image: img("story-dolama.jpg"), slug: "fistik-dolama-1" },
  { name: "Fıstıklı Kurabiye", image: img("story-kurabiye.jpg"), slug: "fistikli-kurabiye" },
  { name: "Havuç Dilimi", image: img("story-havuc.jpg"), slug: "havuc-dilim-baklava" },
  { name: "Karışık Baklava", image: img("story-karisik.jpg"), slug: "karisik-baklava" },
  { name: "Karışık Metal Kutu", image: img("story-metalkutu.jpg"), slug: "metal-kutuda-ozel-kare-baklava" },
  { name: "Karışık Tepsi", image: img("story-tepsi.jpg"), slug: "karisik-baklava-tepsisi" },
  { name: "Fıstıklı Kuru Baklava", image: img("story-kuru.jpg"), slug: "fistikli-kuru-baklava" },
  { name: "Normal Baklava", image: img("story-normal.jpg"), slug: "normal-baklava-27" },
  { name: "Özel Kare Tepsi", image: img("story-ozelkare.jpg"), slug: "ozel-kare-baklava-tepsisi" },
  { name: "Havuç Dilim Tepsi", image: img("story-havuctepsi.jpg"), slug: "havuc-dilim-baklava-tepsisi" },
];

export const featuredCategories = [
  { name: "Fıstık Dolama", image: img("cat-dolama.jpg"), slug: "dolama-ve-ezme" },
  { name: "Kurabiyeler", image: img("cat-kurabiye.jpg"), slug: "kurabiyeler" },
  { name: "Özel Baklavalar", image: img("cat-tepsi.jpg"), slug: "ozel-baklavalar" },
  { name: "Şöbiyet", image: img("cat-sobiyet.jpg"), slug: "sobiyet" },
  { name: "Baklava", image: img("cat-baklava.jpg"), slug: "baklavalar" },
  { name: "Kuruyemişler", image: img("cat-kuruyemis.jpg"), slug: "kuruyemis" },
  { name: "Midye Baklava", image: img("cat-midye.jpg"), slug: "baklavalar" },
  { name: "Havuç Dilim", image: img("cat-havuc.jpg"), slug: "havuc-dilim" },
  { name: "Tepsi Baklavalar", image: img("cat-tepsi.jpg"), slug: "tepsi-baklavalar" },
];

export const heroSlides = [
  { image: img("banner1.jpg"), href: "/kategori/ozel-baklavalar" },
  { image: img("banner5.jpg"), href: "/kategori/tepsi-baklavalar" },
  { image: img("banner6.jpg"), href: "/kategori/baklavalar" },
  { image: img("banner2.jpg"), href: "/kategori/havuc-dilim" },
  { image: img("banner3.jpg"), href: "/kategori/dolama-ve-ezme" },
  { image: img("banner4.jpg"), href: "/kategori/kurabiyeler" },
];

export const blogPosts = [
  { date: "12.08.2025", title: "Yapay Zeka Gözüyle İmam Çağdaş", cat: "Lezzet Sırrı", image: img("blog1.jpg"), excerpt: "Yapay zekaya imam çağdaş ve lezzetleri ile ilgili bir blog yazısı yazar mısın dedik işte yazdıkları. Resmini de çizdirdik. Ne bir eksik ne bir fazla." },
  { date: "05.03.2025", title: "İmam Çağdaş Baklavalarının Sağlığa Katkıları ve Eşsiz Lezzeti", cat: "Lezzet Sırrı", image: img("blog2.jpg"), excerpt: "Türk mutfağının en özel tatlılarından biri olan baklava, tarih boyunca lezzeti ve besleyici içeriğiyle sofralarımızın vazgeçilmezi olmuştur." },
  { date: "11.05.2017", title: "İyi Baklavanın Sesi", cat: "Lezzet Sırrı", image: img("blog3.jpg"), excerpt: "Peki ya iyi baklavanın sesi farklı mıdır?" },
  { date: "11.05.2017", title: "Farklı Lezzetin Sırları", cat: "Lezzet Sırrı", image: img("blog4.png"), excerpt: "İmam Çağdaş'ı 132 yıl ayakta tutan ve onları efsaneleştiren, sundukları farklı lezzet." },
];
