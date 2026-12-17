import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductListingLayout } from "@/components/product-listing-layout";
import { getProductCategories, getProductCategoryBySlug, getProducts, getSiteSettings } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const categoryData = await getProductCategoryBySlug(category);
  if (!categoryData) return {};
  return buildMetadata({
    metaTitle: categoryData.metaTitle,
    metaDescription: categoryData.metaDescription,
    fallbackTitle: `${categoryData.name} | Start Stop Akü`,
    fallbackDescription: categoryData.description,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const [categoryData, categories, products, settings] = await Promise.all([
    getProductCategoryBySlug(category),
    getProductCategories(),
    getProducts(category),
    getSiteSettings(),
  ]);

  if (!categoryData) notFound();

  return (
    <ProductListingLayout
      title={categoryData.name}
      description={categoryData.description}
      categorySlug={categoryData.slug}
      products={products}
      categories={categories}
      phone={settings?.phone}
    />
  );
}
