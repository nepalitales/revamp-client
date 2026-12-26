import type { Metadata } from "next";
import { MenuPageView } from "@/components/menu/MenuPageView";
import { siteConfig } from "@/config/site";
import type { CategoryWithProducts } from "@/lib/api";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Menu | Authentic Nepali Momo & Shaphaley",
  description:
    "Explore authentic Nepali momo and crispy shaphaley crafted fresh daily in Thane. Browse Veg and Non-Veg steamed, pan-fried kothey, deep-fried, and soup jhol momo.",
  openGraph: {
    title: `Menu - ${siteConfig.name}`,
    description:
      "Handcrafted momo, artisanal chilli oil, and traditional Nepali recipes from the Indo-Bhutan border.",
    url: `${siteConfig.url}/menu`,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `Menu - ${siteConfig.name}`,
      },
    ],
  },
  alternates: {
    canonical: `${siteConfig.url}/menu`,
  },
};

async function fetchInitialMenu(): Promise<CategoryWithProducts[] | undefined> {
  const backendOrigin = (process.env.API_URL || "http://localhost:8787")
    .replace(/\/api\/client\/?$/i, "")
    .replace(/\/+$/, "");
  const apiBase = `${backendOrigin}/api/client`;
  try {
    const res = await fetch(`${apiBase}/categories`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return undefined;
    const data = (await res.json()) as { categories?: CategoryWithProducts[] };
    return Array.isArray(data.categories) ? data.categories : undefined;
  } catch {
    return undefined;
  }
}

export default async function MenuPage() {
  const initialCategories = await fetchInitialMenu();
  return <MenuPageView initialCategories={initialCategories} />;
}
