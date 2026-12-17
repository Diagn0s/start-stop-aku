import type {
  Brand,
  BlogPost,
  CompanyValue,
  CustomScript,
  Faq,
  Feature,
  HeroSlide,
  NavLink,
  PageSeo,
  Product,
  ProductCategory,
  Service,
  SiteSettings,
  SocialLink,
  StaticPage,
} from "@/lib/types";

const API_URL = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5246";
const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5246";
const REVALIDATE_SECONDS = 60;

export function mediaUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  if (path.startsWith("http")) return path;
  return `${PUBLIC_API_URL}${path}`;
}

async function fetchApi<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export function getProductCategories() {
  return fetchApi<ProductCategory[]>("/api/product-categories", []);
}

export function getProductCategoryBySlug(slug: string) {
  return fetchApi<ProductCategory | null>(`/api/product-categories/${slug}`, null);
}

export function getProducts(categorySlug?: string) {
  const query = categorySlug ? `?category=${encodeURIComponent(categorySlug)}` : "";
  return fetchApi<Product[]>(`/api/products${query}`, []);
}

export function getProductBySlug(categorySlug: string, slug: string) {
  return fetchApi<Product | null>(`/api/products/${categorySlug}/${slug}`, null);
}

export function getBlogPosts(take?: number) {
  const query = take ? `?take=${take}` : "";
  return fetchApi<BlogPost[]>(`/api/blog-posts${query}`, []);
}

export function getBlogPostBySlug(slug: string) {
  return fetchApi<BlogPost | null>(`/api/blog-posts/${slug}`, null);
}

export function getFaqs() {
  return fetchApi<Faq[]>("/api/faqs", []);
}

export function getBrands() {
  return fetchApi<Brand[]>("/api/brands", []);
}

export function getServices(section: "Home" | "ServicesPage") {
  return fetchApi<Service[]>(`/api/services?section=${section}`, []);
}

export function getHeroSlides() {
  return fetchApi<HeroSlide[]>("/api/hero-slides", []);
}

export function getFeatures() {
  return fetchApi<Feature[]>("/api/features", []);
}

export function getCompanyValues() {
  return fetchApi<CompanyValue[]>("/api/company-values", []);
}

export function getNavLinks() {
  return fetchApi<NavLink[]>("/api/nav-links", []);
}

export function getStaticPage(slug: string) {
  return fetchApi<StaticPage | null>(`/api/static-pages/${slug}`, null);
}

export function getSiteSettings() {
  return fetchApi<SiteSettings | null>("/api/site-settings", null);
}

export function getSocialLinks() {
  return fetchApi<SocialLink[]>("/api/social-links", []);
}

export function getCustomScripts() {
  return fetchApi<CustomScript[]>("/api/custom-scripts", []);
}

export function getPageSeo(key: string) {
  return fetchApi<PageSeo | null>(`/api/page-seo/${key}`, null);
}
