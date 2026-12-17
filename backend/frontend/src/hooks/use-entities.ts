import { createCrudHooks } from "@/hooks/use-crud";
import type {
  Brand,
  CompanyValue,
  ContactMessage,
  CustomScript,
  Faq,
  Feature,
  HeroSlide,
  NavLink,
  Product,
  ProductCategory,
  Service,
  SocialLink,
} from "@/lib/types";
import type { BlogPost, MediaAsset, StaticPage } from "@/lib/types";

export const productCategoryHooks = createCrudHooks<ProductCategory, unknown>(
  "product-categories",
  "/api/product-categories",
  "?all=true"
);
export const productHooks = createCrudHooks<Product, unknown>("products", "/api/products", "?all=true");
export const blogPostHooks = createCrudHooks<BlogPost, unknown>("blog-posts", "/api/blog-posts", "?all=true");
export const faqHooks = createCrudHooks<Faq, unknown>("faqs", "/api/faqs", "?all=true");
export const brandHooks = createCrudHooks<Brand, unknown>("brands", "/api/brands", "?all=true");
export const serviceHooks = createCrudHooks<Service, unknown>("services", "/api/services", "?all=true");
export const heroSlideHooks = createCrudHooks<HeroSlide, unknown>("hero-slides", "/api/hero-slides", "?all=true");
export const featureHooks = createCrudHooks<Feature, unknown>("features", "/api/features", "?all=true");
export const companyValueHooks = createCrudHooks<CompanyValue, unknown>(
  "company-values",
  "/api/company-values",
  "?all=true"
);
export const navLinkHooks = createCrudHooks<NavLink, unknown>("nav-links", "/api/nav-links", "?all=true");
export const socialLinkHooks = createCrudHooks<SocialLink, unknown>("social-links", "/api/social-links", "?all=true");
export const customScriptHooks = createCrudHooks<CustomScript, unknown>("custom-scripts", "/api/custom-scripts", "?all=true");
export const mediaAssetHooks = createCrudHooks<MediaAsset, unknown>("media", "/api/media");
export const contactMessageHooks = createCrudHooks<ContactMessage, unknown>("contact-messages", "/api/contact-messages");
export const staticPageHooks = createCrudHooks<StaticPage, unknown>("static-pages", "/api/static-pages");
