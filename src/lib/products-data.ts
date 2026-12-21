export type ProductVariant = {
  id: string;
  label: string;
  shortLabel: string;
  price: number;
  inStock: boolean;
};

export type ProductSeed = {
  id: number;
  sourceId: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  categorySlug: string;
  categorySlugs: string[];
  badge: string | null;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  description: string;
  variants: ProductVariant[];
};

// imamcagdas.com product, variant, category membership and VAT-inclusive price data.
export const productSeeds: ProductSeed[] = [
  {
    "id": 1023,
    "sourceId": 23,
    "slug": "yaprak-sobiyet",
    "name": "Hediyelik Nostaljik Mini Metal Kutuda Karışık Baklava",
    "price": 1150,
    "image": "/images/products/23.jpg",
    "categorySlug": "baklava-cesitleri",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Hediyelik Nostaljik Mini Metal Kutuda Karışık Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 1150,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "baklava-cesitleri",
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1027,
    "sourceId": 27,
    "slug": "normal-baklava-27",
    "name": "Normal Baklava",
    "price": 1800,
    "image": "/images/products/27.jpg",
    "categorySlug": "baklava-cesitleri",
    "badge": null,
    "rating": 4,
    "reviewCount": 1,
    "isNew": false,
    "description": "Normal Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "168",
        "label": "500 Gr (14-15 Dilim )",
        "shortLabel": "500 Gr",
        "price": 900,
        "inStock": true
      },
      {
        "id": "169",
        "label": "750 Gr (18-22 Dilim )",
        "shortLabel": "750 Gr",
        "price": 1350,
        "inStock": true
      },
      {
        "id": "170",
        "label": "1 Kg ( 27-30 Dilim )",
        "shortLabel": "1 Kg",
        "price": 1800,
        "inStock": true
      },
      {
        "id": "171",
        "label": "1,5 Kg ( 40-45 Dilim )",
        "shortLabel": "1,5 Kg",
        "price": 2700,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "baklava-cesitleri"
    ]
  },
  {
    "id": 1034,
    "sourceId": 34,
    "slug": "ozel-kare-baklava-1",
    "name": "Özel Kare Baklava",
    "price": 2200,
    "image": "/images/products/34.jpg",
    "categorySlug": "baklava-cesitleri",
    "badge": null,
    "rating": 4,
    "reviewCount": 1,
    "isNew": false,
    "description": "Özel Kare Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "115",
        "label": "0,5 Kg Paket ( 8-10 Dilim )",
        "shortLabel": "0,5 Kg Paket",
        "price": 1100,
        "inStock": true
      },
      {
        "id": "116",
        "label": "0,75 Kg Paket ( 12-14 Dilim )",
        "shortLabel": "0,75 Kg Paket",
        "price": 1650,
        "inStock": true
      },
      {
        "id": "177",
        "label": "1 Kg paket (18-20 Dilim)",
        "shortLabel": "1 Kg paket",
        "price": 2200,
        "inStock": true
      },
      {
        "id": "178",
        "label": "1,5 Kg paket (30-35 Dilim )",
        "shortLabel": "1,5 Kg paket",
        "price": 3300,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "baklava-cesitleri"
    ]
  },
  {
    "id": 1035,
    "sourceId": 35,
    "slug": "cevizli-baklava-1",
    "name": "Cevizli Baklava",
    "price": 1450,
    "image": "/images/products/35.jpg",
    "categorySlug": "baklava-cesitleri",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Cevizli Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "179",
        "label": "500 Gr Paket (14-15 Dilim)",
        "shortLabel": "500 Gr Paket",
        "price": 725,
        "inStock": true
      },
      {
        "id": "180",
        "label": "750 Gr Paket (18-22 Dilim)",
        "shortLabel": "750 Gr Paket",
        "price": 1050,
        "inStock": true
      },
      {
        "id": "181",
        "label": "1 Kg Paket (27-30 Dilim )",
        "shortLabel": "1 Kg Paket",
        "price": 1450,
        "inStock": true
      },
      {
        "id": "182",
        "label": "1,5 Kg Paket (40-45 Dilim )",
        "shortLabel": "1,5 Kg Paket",
        "price": 2175,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "baklava-cesitleri"
    ]
  },
  {
    "id": 1036,
    "sourceId": 36,
    "slug": "fistikli-kuru-baklava",
    "name": "Fıstıklı Kuru Baklava",
    "price": 1800,
    "image": "/images/products/36.jpg",
    "categorySlug": "baklava-cesitleri",
    "badge": null,
    "rating": 4,
    "reviewCount": 2,
    "isNew": false,
    "description": "Fıstıklı Kuru Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "193",
        "label": "500 Gr Paket ( 14-15 Dilim )",
        "shortLabel": "500 Gr Paket",
        "price": 900,
        "inStock": true
      },
      {
        "id": "180",
        "label": "750 Gr Paket (18-22 Dilim)",
        "shortLabel": "750 Gr Paket",
        "price": 1350,
        "inStock": true
      },
      {
        "id": "181",
        "label": "1 Kg Paket (27-30 Dilim )",
        "shortLabel": "1 Kg Paket",
        "price": 1800,
        "inStock": true
      },
      {
        "id": "191",
        "label": "1,5 Kg Paket (42-45 Dilim )",
        "shortLabel": "1,5 Kg Paket",
        "price": 2700,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "baklava-cesitleri"
    ]
  },
  {
    "id": 1047,
    "sourceId": 47,
    "slug": "midye-baklava",
    "name": "Midye Baklava",
    "price": 2400,
    "image": "/images/products/47.jpg",
    "categorySlug": "baklava-cesitleri",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Midye Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "199",
        "label": "500 Gr Paket (10-12 Dilim )",
        "shortLabel": "500 Gr Paket",
        "price": 1200,
        "inStock": true
      },
      {
        "id": "194",
        "label": "750 Gr Paket (14-15 Dilim )",
        "shortLabel": "750 Gr Paket",
        "price": 1800,
        "inStock": true
      },
      {
        "id": "157",
        "label": "1 Kg ( 22-25 Dilim)",
        "shortLabel": "1 Kg",
        "price": 2400,
        "inStock": true
      },
      {
        "id": "197",
        "label": "1,5 Kg Paket (37-40 Dilim )",
        "shortLabel": "1,5 Kg Paket",
        "price": 3600,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "baklava-cesitleri"
    ]
  },
  {
    "id": 1053,
    "sourceId": 53,
    "slug": "karisik-baklava",
    "name": "Karışık Baklava",
    "price": 2250,
    "image": "/images/products/53.jpg",
    "categorySlug": "baklava-cesitleri",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Karışık Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "205",
        "label": "500 Gr Paket",
        "shortLabel": "500 Gr Paket",
        "price": 1125,
        "inStock": true
      },
      {
        "id": "206",
        "label": "750 Gr Paket",
        "shortLabel": "750 Gr Paket",
        "price": 1687,
        "inStock": true
      },
      {
        "id": "207",
        "label": "1 Kg Paket",
        "shortLabel": "1 Kg Paket",
        "price": 2250,
        "inStock": true
      },
      {
        "id": "208",
        "label": "1,5 Kg Paket",
        "shortLabel": "1,5 Kg Paket",
        "price": 3375,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "baklava-cesitleri"
    ]
  },
  {
    "id": 1029,
    "sourceId": 29,
    "slug": "ozel-sobiyet",
    "name": "Özel Şöbiyet",
    "price": 2400,
    "image": "/images/products/29.jpg",
    "categorySlug": "sobiyet",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Özel Şöbiyet, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "200",
        "label": "500 Gr Paket (8-10 Dilim )",
        "shortLabel": "500 Gr Paket",
        "price": 1200,
        "inStock": true
      },
      {
        "id": "201",
        "label": "750 Gr Paket (12-14 Dilim )",
        "shortLabel": "750 Gr Paket",
        "price": 1800,
        "inStock": true
      },
      {
        "id": "202",
        "label": "1 Kg Paket (18-20 Dilim)",
        "shortLabel": "1 Kg Paket",
        "price": 2400,
        "inStock": true
      },
      {
        "id": "203",
        "label": "1,5 Kg Paket (30-35 Dilim )",
        "shortLabel": "1,5 Kg Paket",
        "price": 3600,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "sobiyet"
    ]
  },
  {
    "id": 1039,
    "sourceId": 39,
    "slug": "sobiyet-39",
    "name": "Şöbiyet",
    "price": 2200,
    "image": "/images/products/39.jpg",
    "categorySlug": "sobiyet",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Şöbiyet, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "115",
        "label": "0,5 Kg Paket ( 8-10 Dilim )",
        "shortLabel": "0,5 Kg Paket",
        "price": 1100,
        "inStock": true
      },
      {
        "id": "116",
        "label": "0,75 Kg Paket ( 12-14 Dilim )",
        "shortLabel": "0,75 Kg Paket",
        "price": 1650,
        "inStock": true
      },
      {
        "id": "185",
        "label": "1 Kg Paket (18-20 Dilim )",
        "shortLabel": "1 Kg Paket",
        "price": 2200,
        "inStock": true
      },
      {
        "id": "186",
        "label": "1,5 Kg Paket (30-35 Dilim )",
        "shortLabel": "1,5 Kg Paket",
        "price": 3300,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "sobiyet"
    ]
  },
  {
    "id": 1028,
    "sourceId": 28,
    "slug": "havuc-dilim-baklava",
    "name": "Havuç Dilim Baklava",
    "price": 2100,
    "image": "/images/products/28.jpg",
    "categorySlug": "havuc-dilim",
    "badge": null,
    "rating": 4,
    "reviewCount": 1,
    "isNew": false,
    "description": "Havuç Dilim Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "136",
        "label": "0,5 Kg paket ( 4 Dilim )",
        "shortLabel": "0,5 Kg paket",
        "price": 1050,
        "inStock": true
      },
      {
        "id": "135",
        "label": "0,75 Kg paket ( 6 Dilim )",
        "shortLabel": "0,75 Kg paket",
        "price": 1575,
        "inStock": true
      },
      {
        "id": "183",
        "label": "1 Kg Paket (8-10 Dilim )",
        "shortLabel": "1 Kg Paket",
        "price": 2100,
        "inStock": true
      },
      {
        "id": "184",
        "label": "1,50 Kg Paket (13-14 Dilim )",
        "shortLabel": "1,50 Kg Paket",
        "price": 3150,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "havuc-dilim"
    ]
  },
  {
    "id": 1037,
    "sourceId": 37,
    "slug": "bulbul-yuvasi-1",
    "name": "Bülbül Yuvası",
    "price": 2400,
    "image": "/images/products/37.jpg",
    "categorySlug": "bulbul-yuvasi",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Bülbül Yuvası, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "110",
        "label": "0,5 Kg Paket",
        "shortLabel": "0,5 Kg Paket",
        "price": 1200,
        "inStock": true
      },
      {
        "id": "143",
        "label": "0,75 Kg paket",
        "shortLabel": "0,75 Kg paket",
        "price": 1800,
        "inStock": true
      },
      {
        "id": "111",
        "label": "1 Kg paket",
        "shortLabel": "1 Kg paket",
        "price": 2400,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "bulbul-yuvasi"
    ]
  },
  {
    "id": 1033,
    "sourceId": 33,
    "slug": "fistik-dolama-1",
    "name": "Fıstık Dolama",
    "price": 2500,
    "image": "/images/products/33.jpg",
    "categorySlug": "dolama-ve-ezme",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Fıstık Dolama, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "108",
        "label": "0,5 Kg Paket (14-15 Dilim)",
        "shortLabel": "0,5 Kg Paket",
        "price": 1250,
        "inStock": true
      },
      {
        "id": "189",
        "label": "750 Gr Paket (22-25 Dilim )",
        "shortLabel": "750 Gr Paket",
        "price": 1875,
        "inStock": true
      },
      {
        "id": "187",
        "label": "1 Kg Paket ( 27-30 Dilim )",
        "shortLabel": "1 Kg Paket",
        "price": 2500,
        "inStock": true
      },
      {
        "id": "188",
        "label": "1,5 Kg Paket (42-45 Dilim )",
        "shortLabel": "1,5 Kg Paket",
        "price": 3750,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "dolama-ve-ezme"
    ]
  },
  {
    "id": 1040,
    "sourceId": 40,
    "slug": "jelatinli-fistik-ezmesi",
    "name": "Jelatinli Fıstık Ezmesi",
    "price": 2500,
    "image": "/images/products/40.jpg",
    "categorySlug": "dolama-ve-ezme",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Jelatinli Fıstık Ezmesi, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "38",
        "label": "0,5 Kg Paket (30-32 Dilim)",
        "shortLabel": "0,5 Kg Paket",
        "price": 1250,
        "inStock": true
      },
      {
        "id": "40",
        "label": "1 Kg Paket (58-60Dilim)",
        "shortLabel": "1 Kg Paket",
        "price": 2500,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "dolama-ve-ezme",
      "kuruyemis"
    ]
  },
  {
    "id": 1041,
    "sourceId": 41,
    "slug": "tuzlu-antep-fistigi",
    "name": "Tuzlu Antep Fıstığı",
    "price": 1700,
    "image": "/images/products/41.jpg",
    "categorySlug": "tuzlu-antep-fistigi",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Tuzlu Antep Fıstığı, özenle seçilmiş ürünler ve günlük taze kavurma/paketleme işlemiyle hazırlanır. Seçtiğiniz kilo seçeneğine göre paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "110",
        "label": "0,5 Kg Paket",
        "shortLabel": "0,5 Kg Paket",
        "price": 850,
        "inStock": true
      },
      {
        "id": "111",
        "label": "1 Kg paket",
        "shortLabel": "1 Kg paket",
        "price": 1700,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "tuzlu-antep-fistigi",
      "kuruyemis"
    ]
  },
  {
    "id": 1073,
    "sourceId": 73,
    "slug": "tuzlu-fistik",
    "name": "Silindir Fıstık",
    "price": 1700,
    "image": "/images/products/73.jpg",
    "categorySlug": "tuzlu-antep-fistigi",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "Silindir Fıstık, özenle seçilmiş ürünler ve günlük taze kavurma/paketleme işlemiyle hazırlanır. Seçtiğiniz kilo seçeneğine göre paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "59",
        "label": "1 Kg Paket (27-28 Dilim)",
        "shortLabel": "1 Kg Paket",
        "price": 1700,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "tuzlu-antep-fistigi",
      "kuruyemis"
    ]
  },
  {
    "id": 1071,
    "sourceId": 71,
    "slug": "imamcagdas",
    "name": "Burmalı Kadayıf",
    "price": 2200,
    "image": "/images/products/71.jpg",
    "categorySlug": "burmali-kadayif",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Burmalı Kadayıf, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "200",
        "label": "500 Gr Paket (8-10 Dilim )",
        "shortLabel": "500 Gr Paket",
        "price": 1100,
        "inStock": true
      },
      {
        "id": "194",
        "label": "750 Gr Paket (14-15 Dilim )",
        "shortLabel": "750 Gr Paket",
        "price": 1650,
        "inStock": true
      },
      {
        "id": "202",
        "label": "1 Kg Paket (18-20 Dilim)",
        "shortLabel": "1 Kg Paket",
        "price": 2200,
        "inStock": true
      },
      {
        "id": "196",
        "label": "1,5 Kg Paket (28-30 Dilim )",
        "shortLabel": "1,5 Kg Paket",
        "price": 3300,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "burmali-kadayif"
    ]
  },
  {
    "id": 1015,
    "sourceId": 15,
    "slug": "havuc-dilim-baklava-tepsisi",
    "name": "Havuç Dilim Baklava",
    "price": 1139,
    "image": "/images/products/15.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Havuç Dilim Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "139",
        "label": "2,25 Kg Tepsi (20 Dilim+Tepsi Bedeli Dahildir)",
        "shortLabel": "2,25 Kg Tepsi",
        "price": 4570,
        "inStock": true
      },
      {
        "id": "140",
        "label": "3,20 Kg Tepsi (28+4 Göbek Dilim+Tepsi Bedeli Dahil",
        "shortLabel": "3,20 Kg Tepsi",
        "price": 6800,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1016,
    "sourceId": 16,
    "slug": "bulbul-yuvasi-tepsisi",
    "name": "Bülbül Yuvası",
    "price": 3670,
    "image": "/images/products/16.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Bülbül Yuvası, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "142",
        "label": "1 Kg Tepsi+(Tepsi Bedeli Dahildir)",
        "shortLabel": "1 Kg Tepsi",
        "price": 2755,
        "inStock": true
      },
      {
        "id": "141",
        "label": "2,5 lu Tepsi+(Tepsi Bedeli Dahildir)",
        "shortLabel": "2,5 lu Tepsi",
        "price": 4200,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1017,
    "sourceId": 17,
    "slug": "fistik-dolama-tepsisi",
    "name": "Fıstık Dolama",
    "price": 2500,
    "image": "/images/products/17.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Fıstık Dolama, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "153",
        "label": "2,1 Kg Tepsi ( 65-70 Dilim + Tepsi Bedeli Dahildir.)",
        "shortLabel": "2,1 Kg Tepsi",
        "price": 5370,
        "inStock": true
      },
      {
        "id": "154",
        "label": "2,7 Kg Tepsi (85-90 Dilim + Tepsi Bedeli Dahildir)",
        "shortLabel": "2,7 Kg Tepsi",
        "price": 7050,
        "inStock": true
      },
      {
        "id": "155",
        "label": "3,6 Kg Tepsi ( 110-115 Dilim + Tepsi Bedeli Dahildir.)",
        "shortLabel": "3,6 Kg Tepsi",
        "price": 9850,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1018,
    "sourceId": 18,
    "slug": "ozel-kare-baklava-tepsisi",
    "name": "Özel Kare Baklava",
    "price": 2200,
    "image": "/images/products/18.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Özel Kare Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "162",
        "label": "2,25 Kg (40-45+Tepsi bedeli dahildir )",
        "shortLabel": "2,25 Kg",
        "price": 4857,
        "inStock": true
      },
      {
        "id": "163",
        "label": "3,20 Kg Tepsi (55-60 Dilim+ Tepsi bedeli )",
        "shortLabel": "3,20 Kg Tepsi",
        "price": 7148,
        "inStock": true
      },
      {
        "id": "112",
        "label": "4,20 Kg Tepsi ( 75-80+Tepsi Bedeli Dahildir)",
        "shortLabel": "4,20 Kg Tepsi",
        "price": 9429,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1019,
    "sourceId": 19,
    "slug": "fistikli-kuru-baklava-tepsisi",
    "name": "Fıstıklı Kuru Baklava",
    "price": 3270,
    "image": "/images/products/19.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Fıstıklı Kuru Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "98",
        "label": "2,25 Kg Tepsi (55-60 Dilim+Tepsi Bedeli Dahildir)",
        "shortLabel": "2,25 Kg Tepsi",
        "price": 3915,
        "inStock": true
      },
      {
        "id": "99",
        "label": "3,20 Kg Tepsi (75-80 Dilim+Tepsi Bedeli Dahildir)",
        "shortLabel": "3,20 Kg Tepsi",
        "price": 5802,
        "inStock": true
      },
      {
        "id": "100",
        "label": "4,20 Kg Tepsi (100-110 Dilim+Tepsi Bedeli Dahildir",
        "shortLabel": "4,20 Kg Tepsi",
        "price": 7715,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1021,
    "sourceId": 21,
    "slug": "normal-baklava-tepsisi",
    "name": "Normal Baklava",
    "price": 1500,
    "image": "/images/products/21.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 4,
    "reviewCount": 1,
    "isNew": false,
    "description": "Normal Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "98",
        "label": "2,25 Kg Tepsi (55-60 Dilim+Tepsi Bedeli Dahildir)",
        "shortLabel": "2,25 Kg Tepsi",
        "price": 3915,
        "inStock": true
      },
      {
        "id": "99",
        "label": "3,20 Kg Tepsi (75-80 Dilim+Tepsi Bedeli Dahildir)",
        "shortLabel": "3,20 Kg Tepsi",
        "price": 5802,
        "inStock": true
      },
      {
        "id": "100",
        "label": "4,20 Kg Tepsi (100-110 Dilim+Tepsi Bedeli Dahildir",
        "shortLabel": "4,20 Kg Tepsi",
        "price": 7715,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1022,
    "sourceId": 22,
    "slug": "sobiyet",
    "name": "Şöbiyet",
    "price": 1350,
    "image": "/images/products/22.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 4,
    "reviewCount": 1,
    "isNew": false,
    "description": "Şöbiyet, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "156",
        "label": "2,5 kg Tepsi ( 35-40 Dilim + Tepsi Bedeli Dahildir)",
        "shortLabel": "2,5 kg Tepsi",
        "price": 4680,
        "inStock": true
      },
      {
        "id": "124",
        "label": "2,80 Kg Tepsi ( 50-55+Tepsi Bedeli Dahildir)",
        "shortLabel": "2,80 Kg Tepsi",
        "price": 6505,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1024,
    "sourceId": 24,
    "slug": "fistik-ezmesi",
    "name": "Fıstık Ezmesi",
    "price": 4340,
    "image": "/images/products/24.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Fıstık Ezmesi, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "129",
        "label": "2,30 Kg Tepsi+(Tepsi Bedeli Dahildir)",
        "shortLabel": "2,30 Kg Tepsi",
        "price": 5445,
        "inStock": true
      },
      {
        "id": "130",
        "label": "3,20 Kg Tepsi+(DilimTepsi Bedeli Dahildir)",
        "shortLabel": "3,20 Kg Tepsi",
        "price": 7920,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1025,
    "sourceId": 25,
    "slug": "cevizli-baklava",
    "name": "Cevizli Baklava",
    "price": 2800,
    "image": "/images/products/25.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Cevizli Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "35",
        "label": "2,25 Kg Tepsi (40-48+Tepsi Bedeli Dahildir)",
        "shortLabel": "2,25 Kg Tepsi",
        "price": 3200,
        "inStock": true
      },
      {
        "id": "36",
        "label": "3,20 Kg Tepsi ( 60-65+Tepsi Bedeli Dahildir)",
        "shortLabel": "3,20 Kg Tepsi",
        "price": 4845,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1043,
    "sourceId": 43,
    "slug": "karisik-baklava-tepsisi",
    "name": "Karışık Baklava Tepsisi",
    "price": 4260,
    "image": "/images/products/43.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 4,
    "reviewCount": 3,
    "isNew": false,
    "description": "Karışık Baklava Tepsisi, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "128",
        "label": "2,15 Kg Tepsi+(Tepsi Bedeli Dahildir)",
        "shortLabel": "2,15 Kg Tepsi",
        "price": 5086,
        "inStock": true
      },
      {
        "id": "127",
        "label": "3,15 Kg Tepsi+(Tepsi Bedeli Dahildir)",
        "shortLabel": "3,15 Kg Tepsi",
        "price": 7460,
        "inStock": true
      },
      {
        "id": "126",
        "label": "4,15 Kg Tepsi+(Tepsi Bedeli Dahildir)",
        "shortLabel": "4,15 Kg Tepsi",
        "price": 9500,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1044,
    "sourceId": 44,
    "slug": "ozel-sobiyet44",
    "name": "Özel Şöbiyet",
    "price": 5870,
    "image": "/images/products/44.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Özel Şöbiyet, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "151",
        "label": "2,15 Kg Tepsi ( 35-40 Dilim + Tepsi Bedeli Dahildir)",
        "shortLabel": "2,15 Kg Tepsi",
        "price": 4984,
        "inStock": true
      },
      {
        "id": "152",
        "label": "3,15 Kg Tepsi ( 55-60 Dilim + Tepsi Bedeli Dahildir)",
        "shortLabel": "3,15 Kg Tepsi",
        "price": 7068,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1049,
    "sourceId": 49,
    "slug": "midye-baklava-49",
    "name": "Midye Baklava",
    "price": 5050,
    "image": "/images/products/49.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Midye Baklava, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "150",
        "label": "2,5 kg Tepsi ( 50-55 Dilim +Tepsi Bedeli Dahildir)",
        "shortLabel": "2,5 kg Tepsi",
        "price": 5560,
        "inStock": true
      },
      {
        "id": "149",
        "label": "3.4 KG Tepsi (65-70 Dilim + Tepsi Bedeli Dahildir)",
        "shortLabel": "3.4 KG Tepsi",
        "price": 8100,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1059,
    "sourceId": 59,
    "slug": "imamcagdas-kucuk-boy-yilbasi-ozel-tepsi-baklava",
    "name": "İmamçağdaş Küçük Boy Yılbaşı Özel Tepsi Baklava 2,5 kg",
    "price": 5245,
    "image": "/images/products/59.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "İmamçağdaş Küçük Boy Yılbaşı Özel Tepsi Baklava 2,5 kg, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 5245,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar",
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1063,
    "sourceId": 63,
    "slug": "sevgililer-gunu-karisik-baklava-tepsisi-15kg-seni-seviyorum-yazili",
    "name": "İSİMLİ ÖZEL KARIŞIK",
    "price": 5245,
    "image": "/images/products/63.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "İSİMLİ ÖZEL KARIŞIK, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "77",
        "label": "2,25 kg",
        "shortLabel": "2,25 kg",
        "price": 5245,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar",
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1072,
    "sourceId": 72,
    "slug": "wwwimamcagdas",
    "name": "Burmalı Kadayıf",
    "price": 7280,
    "image": "/images/products/72.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Burmalı Kadayıf, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "160",
        "label": "3 Kg Tepsi ( 50-55 Dilim + Tepsi Bedeli Dahildir.)",
        "shortLabel": "3 Kg Tepsi",
        "price": 7280,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar"
    ]
  },
  {
    "id": 1091,
    "sourceId": 91,
    "slug": "imamcagdas-orta-boy-yilbasi-ozel-tepsi-baklava-orta-boy-tepsi",
    "name": "İmamçağdaş Orta Boy Yılbaşı Özel Tepsi Baklava - 3.2 kg",
    "price": 7215,
    "image": "/images/products/91.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "İmamçağdaş Orta Boy Yılbaşı Özel Tepsi Baklava - 3.2 kg, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 7215,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar",
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1092,
    "sourceId": 92,
    "slug": "imamcagdas-buyuk-boy-yilbasi-ozel-tepsi-baklava",
    "name": "İmamçağdaş Büyük Boy Yılbaşı Özel Tepsi Baklava 4.2 kg",
    "price": 9685,
    "image": "/images/products/92.jpg",
    "categorySlug": "tepsi-baklavalar",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "İmamçağdaş Büyük Boy Yılbaşı Özel Tepsi Baklava 4.2 kg, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 9685,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "tepsi-baklavalar",
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1031,
    "sourceId": 31,
    "slug": "fistikli-kurabiye",
    "name": "Fıstıklı Kurabiye",
    "price": 2250,
    "image": "/images/products/31.jpg",
    "categorySlug": "kurabiyeler",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Fıstıklı Kurabiye, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "110",
        "label": "0,5 Kg Paket",
        "shortLabel": "0,5 Kg Paket",
        "price": 1125,
        "inStock": true
      },
      {
        "id": "111",
        "label": "1 Kg paket",
        "shortLabel": "1 Kg paket",
        "price": 2250,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "kurabiyeler"
    ]
  },
  {
    "id": 1050,
    "sourceId": 50,
    "slug": "sade-kurabiye",
    "name": "Sade Kurabiye",
    "price": 1400,
    "image": "/images/products/50.jpg",
    "categorySlug": "kurabiyeler",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Sade Kurabiye, 1887'den bu yana kuşaktan kuşağa aktarılan ustalıkla, el açması yufka, hakiki Antep fıstığı ve sade yağ kullanılarak günlük olarak üretilir. Seçtiğiniz kilo/tepsi seçeneğine göre özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "110",
        "label": "0,5 Kg Paket",
        "shortLabel": "0,5 Kg Paket",
        "price": 700,
        "inStock": true
      },
      {
        "id": "111",
        "label": "1 Kg paket",
        "shortLabel": "1 Kg paket",
        "price": 1400,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "kurabiyeler"
    ]
  },
  {
    "id": 1032,
    "sourceId": 32,
    "slug": "fistik-ezmesi-32",
    "name": "Fıstık Ezmesi",
    "price": 2500,
    "image": "/images/products/32.jpg",
    "categorySlug": "dolama-ve-ezme",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Fıstık Ezmesi, özenle seçilmiş ürünler ve günlük taze kavurma/paketleme işlemiyle hazırlanır. Seçtiğiniz kilo seçeneğine göre paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "193",
        "label": "500 Gr Paket ( 14-15 Dilim )",
        "shortLabel": "500 Gr Paket",
        "price": 1250,
        "inStock": true
      },
      {
        "id": "192",
        "label": "750 Gr Paket (22-25 Dilim )",
        "shortLabel": "750 Gr Paket",
        "price": 1875,
        "inStock": true
      },
      {
        "id": "190",
        "label": "1 Kg Paket ( 27-30 Dilim )",
        "shortLabel": "1 Kg Paket",
        "price": 2500,
        "inStock": true
      },
      {
        "id": "191",
        "label": "1,5 Kg Paket (42-45 Dilim )",
        "shortLabel": "1,5 Kg Paket",
        "price": 3750,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "dolama-ve-ezme",
      "kuruyemis"
    ]
  },
  {
    "id": 1064,
    "sourceId": 64,
    "slug": "kutnu-kumas-ambalajli-tuzlu-fistik",
    "name": "KUTNU KUMAŞ AMBALAJLI TUZLU FISTIK",
    "price": 2100,
    "image": "/images/products/64.jpg",
    "categorySlug": "tuzlu-antep-fistigi",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "KUTNU KUMAŞ AMBALAJLI TUZLU FISTIK, özenle seçilmiş ürünler ve günlük taze kavurma/paketleme işlemiyle hazırlanır. Seçtiğiniz kilo seçeneğine göre paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "53",
        "label": "1 Kg paket",
        "shortLabel": "1 Kg paket",
        "price": 2100,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "tuzlu-antep-fistigi",
      "kuruyemis"
    ]
  },
  {
    "id": 1076,
    "sourceId": 76,
    "slug": "hediyelik-metal-kutuda-tuzlu-antep-fistigi",
    "name": "Hediyelik Metal Kutuda Tuzlu Antep Fıstığı",
    "price": 1850,
    "image": "/images/products/76.jpg",
    "categorySlug": "kuruyemis",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "Hediyelik Metal Kutuda Tuzlu Antep Fıstığı, özenle seçilmiş ürünler ve günlük taze kavurma/paketleme işlemiyle hazırlanır. Seçtiğiniz kilo seçeneğine göre paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 1850,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "kuruyemis"
    ]
  },
  {
    "id": 1077,
    "sourceId": 77,
    "slug": "hediyelik-metal-kutuda-jalatinli-fistik-ezmesi",
    "name": "Hediyelik Metal Kutuda Jalatinli Fıstık Ezmesi",
    "price": 2650,
    "image": "/images/products/77.jpg",
    "categorySlug": "kuruyemis",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "Hediyelik Metal Kutuda Jalatinli Fıstık Ezmesi, özenle seçilmiş ürünler ve günlük taze kavurma/paketleme işlemiyle hazırlanır. Seçtiğiniz kilo seçeneğine göre paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 2650,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "kuruyemis"
    ]
  },
  {
    "id": 1038,
    "sourceId": 38,
    "slug": "yaprak-sobiyet-1",
    "name": "Metal Kutuda Mutlu Yıllar Yazılı Özel Karışık Baklava",
    "price": 3250,
    "image": "/images/products/38.jpg",
    "categorySlug": "baklava-cesitleri",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Metal Kutuda Mutlu Yıllar Yazılı Özel Karışık Baklava, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 3250,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "baklavalar",
      "baklava-cesitleri",
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1045,
    "sourceId": 45,
    "slug": "benimle-evlenir-misin",
    "name": "Benimle Evlenir Misin?",
    "price": 8400,
    "image": "/images/products/45.jpg",
    "categorySlug": "ozel-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Benimle Evlenir Misin?, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "75",
        "label": "3 Kg Tepsi+(Tepsi Bedeli Dahildir)",
        "shortLabel": "3 Kg Tepsi",
        "price": 7500,
        "inStock": true
      },
      {
        "id": "73",
        "label": "4 Kg Tepsi+(Tepsi Bedeli Dahildir)",
        "shortLabel": "4 Kg Tepsi",
        "price": 8400,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1046,
    "sourceId": 46,
    "slug": "tek-dilim-ozel-kare-baklava-20-adet",
    "name": "Tek Dilim Özel Kare Baklava 20 Adet",
    "price": 2700,
    "image": "/images/products/46.jpg",
    "categorySlug": "ozel-baklavalar",
    "badge": null,
    "rating": 4,
    "reviewCount": 1,
    "isNew": false,
    "description": "Tek Dilim Özel Kare Baklava 20 Adet, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 2700,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1074,
    "sourceId": 74,
    "slug": "hediyelik-metal-kutuda-karisik-baklava",
    "name": "Hediyelik Metal Kutuda Karışık Baklava",
    "price": 2550,
    "image": "/images/products/74.jpg",
    "categorySlug": "ozel-baklavalar",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "Hediyelik Metal Kutuda Karışık Baklava, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 2550,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1075,
    "sourceId": 75,
    "slug": "hediyelik-metal-kutuda-ozel-karisik-baklava",
    "name": "Hediyelik Metal Kutuda Özel Karışık Baklava",
    "price": 2950,
    "image": "/images/products/75.jpg",
    "categorySlug": "ozel-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Hediyelik Metal Kutuda Özel Karışık Baklava, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 2950,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1078,
    "sourceId": 78,
    "slug": "hediyelik-metal-kutuda-kare-ezme",
    "name": "Hediyelik Metal Kutuda Fıstık Ezmesi",
    "price": 3250,
    "image": "/images/products/78.jpg",
    "categorySlug": "ozel-baklavalar",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "Hediyelik Metal Kutuda Fıstık Ezmesi, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 3250,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1080,
    "sourceId": 80,
    "slug": "metal-kutuda-normal-baklava",
    "name": "Metal Kutuda Normal Baklava",
    "price": 2350,
    "image": "/images/products/80.jpg",
    "categorySlug": "ozel-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Metal Kutuda Normal Baklava, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 2350,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1081,
    "sourceId": 81,
    "slug": "metal-kutuda-ozel-kare-baklava",
    "name": "Metal Kutuda Özel Kare Baklava",
    "price": 2850,
    "image": "/images/products/81.jpg",
    "categorySlug": "ozel-baklavalar",
    "badge": null,
    "rating": 5,
    "reviewCount": 0,
    "isNew": false,
    "description": "Metal Kutuda Özel Kare Baklava, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 2850,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1082,
    "sourceId": 82,
    "slug": "hediyelik-nostaljik-metal-kutuda-karisik-baklava",
    "name": "Hediyelik Nostaljik Metal Kutuda Karışık Baklava",
    "price": 1950,
    "image": "/images/products/82.jpg",
    "categorySlug": "ozel-baklavalar",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "Hediyelik Nostaljik Metal Kutuda Karışık Baklava, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 1950,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1089,
    "sourceId": 89,
    "slug": "mini-yilbasi-paketi",
    "name": "Mini Yılbaşı Paketi",
    "price": 4200,
    "image": "/images/products/89.jpg",
    "categorySlug": "ozel-baklavalar",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "Mini Yılbaşı Paketi, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 4200,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1090,
    "sourceId": 90,
    "slug": "ozel-yilbasi-paketi",
    "name": "Özel Yılbaşı Paketi",
    "price": 6000,
    "image": "/images/products/90.jpg",
    "categorySlug": "ozel-baklavalar",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "Özel Yılbaşı Paketi, İmam Çağdaş ustalığının özel hediyelik sunumudur. 1887'den gelen lezzet geleneğiyle hazırlanır, özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 6000,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "ozel-baklavalar"
    ]
  },
  {
    "id": 1083,
    "sourceId": 83,
    "slug": "lahmacun",
    "name": "LAHMACUN",
    "price": 225,
    "image": "/images/products/83.jpg",
    "categorySlug": "yemek",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "LAHMACUN, İmam Çağdaş mutfağından günlük taze hazırlanan yöresel lezzetlerimizdendir. Siparişiniz özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 225,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "yemek"
    ]
  },
  {
    "id": 1084,
    "sourceId": 84,
    "slug": "soganli-lahmacun",
    "name": "SOĞANLI LAHMACUN",
    "price": 300,
    "image": "/images/products/84.jpg",
    "categorySlug": "yemek",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "SOĞANLI LAHMACUN, İmam Çağdaş mutfağından günlük taze hazırlanan yöresel lezzetlerimizdendir. Siparişiniz özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 300,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "yemek"
    ]
  },
  {
    "id": 1085,
    "sourceId": 85,
    "slug": "peynirli-ekmek",
    "name": "PEYNİRLİ PİDE",
    "price": 300,
    "image": "/images/products/85.jpg",
    "categorySlug": "yemek",
    "badge": "Yeni",
    "rating": 5,
    "reviewCount": 0,
    "isNew": true,
    "description": "PEYNİRLİ PİDE, İmam Çağdaş mutfağından günlük taze hazırlanan yöresel lezzetlerimizdendir. Siparişiniz özenle paketlenir ve MTN Kargo ile aynı gün kargoya teslim edilir.",
    "variants": [
      {
        "id": "standard",
        "label": "Standart Paket",
        "shortLabel": "Standart Paket",
        "price": 300,
        "inStock": true
      }
    ],
    "categorySlugs": [
      "yemek"
    ]
  }
];
