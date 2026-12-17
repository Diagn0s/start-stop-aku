import type { MetadataRoute } from "next";
import { getProductCategories, getProducts, getBlogPosts } from "@/lib/api";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://startstopaku.com.tr";

const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "urunler", priority: 0.9 },
  { path: "hizmetler", priority: 0.8 },
  { path: "kurumsal", priority: 0.7 },
  { path: "kurumsal/markalar", priority: 0.6 },
  { path: "blog", priority: 0.7 },
  { path: "iletisim", priority: 0.6 },
  { path: "gizlilik", priority: 0.3 },
  { path: "kvkk", priority: 0.3 },
  { path: "sartlar", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, posts] = await Promise.all([
    getProductCategories(),
    getProducts(),
    getBlogPosts(),
  ]);

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ path, priority }) => ({
    url: path ? `${BASE_URL}/${path}` : BASE_URL,
    lastModified: now,
    changeFrequency: "weekly",
    priority,
  }));

  const categoryEntries: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${BASE_URL}/urunler/${category.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${BASE_URL}/urunler/${product.categorySlug}/${product.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...categoryEntries, ...productEntries, ...blogEntries];
}
