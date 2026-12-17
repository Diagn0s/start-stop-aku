import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailLayout } from "@/components/product-detail-layout";
import { getProductBySlug, getProductCategoryBySlug, getSiteSettings, mediaUrl } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const product = await getProductBySlug(category, slug);
  if (!product) return {};
  return buildMetadata({
    metaTitle: product.metaTitle,
    metaDescription: product.metaDescription,
    fallbackTitle: `${product.name} | Start Stop Akü`,
    fallbackDescription: product.description || `${product.brand} ${product.name} — ${product.capacity}`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const [product, categoryData, settings] = await Promise.all([
    getProductBySlug(category, slug),
    getProductCategoryBySlug(category),
    getSiteSettings(),
  ]);

  if (!product || !categoryData) notFound();

  return (
    <ProductDetailLayout
      title={product.name}
      categoryName={categoryData.name}
      categorySlug={categoryData.slug}
      description={product.description}
      features={product.features}
      benefits={product.benefits}
      gradient={categoryData.gradient}
      image={mediaUrl(product.imageUrl)}
      brand={product.brand}
      capacity={product.capacity}
      cca={product.cca ?? undefined}
      textColor={product.textColor}
      ctaTitle={settings?.ctaTitle}
      ctaDescription={settings?.ctaDescription}
      phone={settings?.phone}
      whatsapp={settings?.whatsApp}
    />
  );
}
