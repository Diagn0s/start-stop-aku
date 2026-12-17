import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ServicesGrid } from "@/components/services-grid";
import { getServices, getPageSeo } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("hizmetler");
  return buildMetadata({
    metaTitle: seo?.metaTitle,
    metaDescription: seo?.metaDescription,
    fallbackTitle: "Hizmetlerimiz | Start Stop Akü",
    fallbackDescription: "İstanbul'un neresinde olursanız olun, akü ile ilgili tüm sorunlarınızda yanınızdayız. Profesyonel, hızlı ve güvenilir hizmet.",
  });
}

export default async function HizmetlerPage() {
  const services = await getServices("ServicesPage");

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      <PageHeader
        title="Hizmetlerimiz"
        description="İstanbul'un neresinde olursanız olun, akü ile ilgili tüm sorunlarınızda yanınızdayız. Profesyonel, hızlı ve güvenilir hizmet."
        breadcrumb={[{ label: "Hizmetlerimiz" }]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 lg:mt-24">
        <ServicesGrid services={services} />

        {/* How It Works */}
        <div className="bg-brand-navy rounded-3xl p-10 lg:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

          <div className="relative z-10 text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Süreç Nasıl İşliyor?</h2>
            <p className="text-gray-400">Yolda kaldığınızda yapmanız gerekenler çok basit.</p>
          </div>

          <div className="relative z-10 grid sm:grid-cols-3 gap-8 text-center">
            <div className="relative">
              <div className="w-16 h-16 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-6">
                <span className="text-2xl font-black text-brand-orange">1</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Bizi Arayın</h4>
              <p className="text-gray-400 text-sm">7/24 hizmet veren numaramızdan çağrı merkezimize ulaşın.</p>

              <div className="hidden sm:block absolute top-8 left-[60%] right-[-40%] h-px bg-gradient-to-r from-brand-orange/50 to-transparent border-t border-dashed border-white/20" />
            </div>

            <div className="relative">
              <div className="w-16 h-16 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-6">
                <span className="text-2xl font-black text-brand-orange">2</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Konum Gönderin</h4>
              <p className="text-gray-400 text-sm">WhatsApp üzerinden bulunduğunuz konumu bizimle paylaşın.</p>

              <div className="hidden sm:block absolute top-8 left-[60%] right-[-40%] h-px bg-gradient-to-r from-brand-orange/50 to-transparent border-t border-dashed border-white/20" />
            </div>

            <div>
              <div className="w-16 h-16 mx-auto rounded-full bg-brand-orange flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20">
                <span className="text-2xl font-black text-white">3</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Yola Devam Edin</h4>
              <p className="text-gray-400 text-sm">Ekibimiz 30 dakikada yanınızda olsun ve sorununuzu çözsün.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
