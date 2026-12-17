import { HeroSection } from "@/components/hero-section";
import { ContactBar } from "@/components/contact-bar";
import { BatterySelector } from "@/components/battery-selector";
import { AboutSection } from "@/components/about-section";
import { FeaturesSection } from "@/components/features-section";
import { ProductsSection } from "@/components/products-section";
import { ServicesSection } from "@/components/services-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { BlogSection } from "@/components/blog-section";
import { BrandsSection } from "@/components/brands-section";
import {
  getHeroSlides,
  getSiteSettings,
  getFeatures,
  getProductCategories,
  getServices,
  getFaqs,
  getBlogPosts,
  getBrands,
} from "@/lib/api";

export default async function HomePage() {
  const [heroSlides, brands, settings, features, categories, services, faqs, posts] = await Promise.all([
    getHeroSlides(),
    getBrands(),
    getSiteSettings(),
    getFeatures(),
    getProductCategories(),
    getServices("Home"),
    getFaqs(),
    getBlogPosts(3),
  ]);

  return (
    <>
      <HeroSection slides={heroSlides} phone={settings?.phone} />
      <BrandsSection brands={brands} />
      <ContactBar settings={settings} />
      <BatterySelector />
      <AboutSection settings={settings} />
      <FeaturesSection
        features={features}
        title={settings?.featuresSectionTitle}
        description={settings?.featuresSectionDescription}
      />
      <ProductsSection categories={categories} />
      <ServicesSection services={services} />
      <FaqSection faqs={faqs} phone={settings?.phone} />
      <CtaSection phone={settings?.phone} />
      <BlogSection posts={posts} />
    </>
  );
}
