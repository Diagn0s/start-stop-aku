import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { BrandsGrid } from "@/components/brands-grid";
import { getBrands, getPageSeo, getSiteSettings } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("markalar");
  return buildMetadata({
    metaTitle: seo?.metaTitle,
    metaDescription: seo?.metaDescription,
    fallbackTitle: "Çalıştığımız Markalar | Start Stop Akü",
    fallbackDescription: "Dünyanın ve Türkiye'nin en seçkin akü markalarını, orijinal ürün garantisi ve uygun fiyatlarla sizlere sunuyoruz.",
  });
}

export default async function MarkalarPage() {
  const [brands, settings] = await Promise.all([getBrands(), getSiteSettings()]);
  const pageBrands = brands.filter((b) => b.showOnBrandsPage);
  const phone = settings?.phone || "+90 555 123 45 67";

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      <PageHeader
        title="Çalıştığımız Markalar"
        description="Dünyanın ve Türkiye'nin en seçkin akü markalarını, orijinal ürün garantisi ve uygun fiyatlarla sizlere sunuyoruz."
        breadcrumb={[
          { label: "Kurumsal", href: "/kurumsal" },
          { label: "Markalar" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 lg:mt-24">
        <BrandsGrid brands={pageBrands} />

        {/* CTA Banner */}
        <div className="mt-20 rounded-3xl bg-brand-navy p-10 lg:p-14 text-center relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl -translate-y-1/2" />

          <div className="relative z-10">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Aracınıza Hangi Marka Uygun Bilmiyor Musunuz?
            </h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Uzman ekibimiz aracınızın modeline ve kullanım alışkanlıklarınıza en
              uygun akü markasını belirlemeniz için size yardımcı olmaya hazır.
            </p>
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-brand-orange text-white font-semibold hover:bg-brand-orange-dark transition-all shadow-lg shadow-orange-500/20"
            >
              Hemen Arayın, Destek Alın
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
