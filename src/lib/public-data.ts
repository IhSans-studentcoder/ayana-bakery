import { isAppsScriptConfigured, listRecords } from "./apps-script";
import type { NewsRecord, ProductRecord } from "./types";
import { toBoolean } from "./validation";

export const FALLBACK_PRODUCTS: ProductRecord[] = [
  {
    id: "starter-1",
    name: "Milk Bun Lembut Cokelat",
    slug: "milk-bun-lembut-cokelat",
    category: "Roti Lembut & Milk Bun",
    price: 12000,
    description:
      "Roti susu empuk dengan isian krim cokelat lumer, cocok untuk bekal sekolah dan camilan sore.",
    image_path: "/images/hero-showcase.png",
    is_available: true,
    created_at: "",
    updated_at: "",
  },
  {
    id: "starter-2",
    name: "Croissant Butter Klasik",
    slug: "croissant-butter-klasik",
    category: "Croissant & Pastry",
    price: 15000,
    description:
      "Croissant renyah berlapis mentega yang dipanggang hangat setiap pagi.",
    image_path: "/images/specialty-pastry.png",
    is_available: true,
    created_at: "",
    updated_at: "",
  },
  {
    id: "starter-3",
    name: "Bolen Pisang Keju Cokelat",
    slug: "bolen-pisang-keju-cokelat",
    category: "Bolen & Kue Rumahan",
    price: 35000,
    description:
      "Bolen pisang raja manis gurih isi cokelat dan keju (isi 6 pcs per box).",
    image_path: "/images/about-baker.png",
    is_available: true,
    created_at: "",
    updated_at: "",
  },
  {
    id: "starter-4",
    name: "Roti Sobek Manis Mix",
    slug: "roti-sobek-manis-mix",
    category: "Roti Harian & Bekal",
    price: 18000,
    description:
      "Roti sobek lembut aneka rasa cokelat, keju, dan srikaya—favorit untuk keluarga dan titip jual kantin.",
    image_path: "/images/cafe-interior.png",
    is_available: true,
    created_at: "",
    updated_at: "",
  },
];

export async function getPublicAvailableProducts(): Promise<ProductRecord[]> {
  if (!isAppsScriptConfigured()) {
    return FALLBACK_PRODUCTS;
  }

  try {
    const records = await listRecords<ProductRecord>("Products");
    const available = records.filter((item) => toBoolean(item.is_available));
    return available.length > 0 ? available : FALLBACK_PRODUCTS;
  } catch {
    return FALLBACK_PRODUCTS;
  }
}

export async function getPublishedNewsBySlug(
  slug: string
): Promise<NewsRecord | null> {
  if (!isAppsScriptConfigured()) return null;
  try {
    const records = await listRecords<NewsRecord>("News");
    return (
      records.find(
        (item) => item.slug === slug && item.status === "published"
      ) || null
    );
  } catch {
    return null;
  }
}
