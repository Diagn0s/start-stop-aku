export interface AdminUser {
  id: number;
  email: string;
  fullName: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt: string;
  user: AdminUser;
}

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  gradient: string;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  metaTitle: string | null;
  metaDescription: string | null;
  features: string[];
  parentCategoryId: number | null;
  parentCategoryName: string | null;
}

export interface Product {
  id: number;
  productCategoryId: number;
  categorySlug: string;
  name: string;
  slug: string;
  brand: string;
  capacity: string;
  cca: string | null;
  imageUrl: string | null;
  textColor: string | null;
  isPopular: boolean;
  description: string;
  sortOrder: number;
  isActive: boolean;
  metaTitle: string | null;
  metaDescription: string | null;
  features: string[];
  benefits: string[];
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  contentHtml: string;
  coverImageUrl: string | null;
  gradient: string;
  tag: string;
  author: string;
  readMinutes: number;
  publishedAt: string;
  isPublished: boolean;
  metaTitle: string | null;
  metaDescription: string | null;
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
  sortOrder: number;
  isActive: boolean;
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
  description: string;
  tag: string;
  logoUrl: string | null;
  gradient: string;
  showInMarquee: boolean;
  showOnBrandsPage: boolean;
  sortOrder: number;
  isActive: boolean;
}

export type ServiceSection = "Home" | "ServicesPage";

export interface Service {
  id: number;
  section: ServiceSection;
  icon: string;
  title: string;
  description: string;
  gradient: string;
  sortOrder: number;
  isActive: boolean;
}

export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  imageUrl: string;
  sortOrder: number;
  isActive: boolean;
}

export interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
  gradient: string;
  glowColor: string;
  sortOrder: number;
  isActive: boolean;
}

export interface CompanyValue {
  id: number;
  icon: string;
  title: string;
  description: string;
  sortOrder: number;
  isActive: boolean;
}

export interface NavLink {
  id: number;
  label: string;
  href: string;
  parentId: number | null;
  sortOrder: number;
  showInNavbar: boolean;
  showInFooter: boolean;
  footerGroup: string | null;
  isActive: boolean;
  categoryMode: boolean;
}

export interface StaticPage {
  id: number;
  slug: string;
  title: string;
  contentHtml: string;
  metaTitle: string | null;
  metaDescription: string | null;
  updatedAt: string;
}

export interface PageSeo {
  id: number;
  pageKey: string;
  label: string;
  path: string;
  metaTitle: string | null;
  metaDescription: string | null;
}

export interface SiteSettings {
  id: number;
  phone: string;
  whatsApp: string;
  email: string;
  address: string;
  experienceYearsLabel: string;
  customerCountLabel: string;
  workingHoursLabel: string;
  aboutText: string;
  vision: string;
  mission: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  aboutSectionTitle: string;
  aboutSectionImageUrl: string | null;
  featuresSectionTitle: string;
  featuresSectionDescription: string;
  ctaTitle: string;
  ctaDescription: string;
  googleMapsEmbedUrl: string | null;
}

export interface SiteSettingsAdmin extends SiteSettings {
  smtpEnabled: boolean;
  smtpHost: string | null;
  smtpPort: number | null;
  smtpUsername: string | null;
  smtpPassword: string | null;
  smtpUseSsl: boolean;
  smtpSenderEmail: string | null;
  smtpSenderName: string | null;
  smtpRecipientEmail: string | null;
}

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
  icon: string;
  sortOrder: number;
  isActive: boolean;
}

export interface CustomScript {
  id: number;
  name: string;
  code: string;
  placement: "Head" | "Body";
  sortOrder: number;
  isActive: boolean;
}

export interface ContactMessage {
  id: number;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  isRead: boolean;
}

export interface MediaAsset {
  id: number;
  fileName: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;
}
