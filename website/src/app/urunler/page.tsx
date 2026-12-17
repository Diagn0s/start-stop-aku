import type { Metadata } from "next";
import { CategoriesGrid } from "@/components/categories-grid";
import { PageHeader } from "@/components/page-header";
import { getProductCategories, getPageSeo } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("urunler");
  return buildMetadata({
    metaTitle: seo?.metaTitle,
    metaDescription: seo?.metaDescription,
    fallbackTitle: "Ürün Gruplarımız | Start Stop Akü",
    fallbackDescription: "Aracınızın ihtiyacı olan her türlü akü çözümünü, dünyanın en iyi markaları ve uygun fiyat garantisiyle sunuyoruz.",
  });
}

export default async function UrunlerPage() {
  const categories = await getProductCategories();

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      <PageHeader
        title="Ürün Gruplarımız"
        description="Aracınızın ihtiyacı olan her türlü akü çözümünü, dünyanın en iyi markaları ve uygun fiyat garantisiyle sunuyoruz."
        breadcrumb={[{ label: "Ürünler" }]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 lg:mt-24">
        <CategoriesGrid categories={categories} />
      </div>
    </main>
  );
}
