import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { DynamicIcon } from "@/components/dynamic-icon";
import { getSiteSettings, getCompanyValues, getPageSeo, mediaUrl } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("kurumsal");
  return buildMetadata({
    metaTitle: seo?.metaTitle,
    metaDescription: seo?.metaDescription,
    fallbackTitle: "Hakkımızda | Start Stop Akü",
    fallbackDescription: "Yılların verdiği tecrübe ile aracınızın gücüne güç katıyoruz. Start Stop Akü olarak her zaman yanınızdayız.",
  });
}

export default async function KurumsalPage() {
  const [settings, values] = await Promise.all([getSiteSettings(), getCompanyValues()]);

  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader
        title="Hakkımızda"
        description="Yılların verdiği tecrübe ile aracınızın gücüne güç katıyoruz. Start Stop Akü olarak her zaman yanınızdayız."
        breadcrumb={[{ label: "Kurumsal", href: "/kurumsal" }, { label: "Hakkımızda" }]}
      />

      {/* Story Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy mb-6">
                {settings?.aboutSectionTitle || "Yola Çıkmanın Güvencesi"}
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed whitespace-pre-line">
                {settings?.aboutText}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/80 to-transparent z-10" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl(settings?.aboutSectionImageUrl) ?? "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1000&auto=format&fit=crop"}
                  alt="Akü Servisi"
                  className="w-full h-full object-cover"
                />

                {/* Floating Badge */}
                <div className="absolute bottom-6 left-6 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-orange text-white rounded-xl flex items-center justify-center font-black text-xl">
                    {settings?.experienceYearsLabel || "15+"}
                  </div>
                  <div>
                    <div className="text-white font-bold">Yıllık Tecrübe</div>
                    <div className="text-white/70 text-sm">Sektörde Lider</div>
                  </div>
                </div>
              </div>

              {/* Decorative dots */}
              <div className="absolute -right-6 -bottom-6 w-32 h-32 opacity-20" style={{
                backgroundImage: `radial-gradient(#f97316 2px, transparent 2px)`,
                backgroundSize: `16px 16px`
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-brand-navy relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl -translate-y-1/2" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/[0.04] border border-white/[0.08] backdrop-blur-md p-10 rounded-3xl hover:bg-white/[0.08] transition-colors">
              <h3 className="text-2xl font-bold text-white mb-4">Vizyonumuz</h3>
              <p className="text-gray-400 leading-relaxed">{settings?.vision}</p>
            </div>

            <div className="bg-white/[0.04] border border-white/[0.08] backdrop-blur-md p-10 rounded-3xl hover:bg-white/[0.08] transition-colors">
              <h3 className="text-2xl font-bold text-white mb-4">Misyonumuz</h3>
              <p className="text-gray-400 leading-relaxed">{settings?.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy mb-4">
              Neden Biz?
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Bizi tercih etmeniz için birçok geçerli nedenimiz var. İşimize olan
              tutkumuz ve kaliteden ödün vermeyen yapımızla hizmetinizdeyiz.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((item) => (
              <div
                key={item.id}
                className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300"
              >
                <div className="mx-auto w-14 h-14 bg-white rounded-full flex items-center justify-center mb-5 shadow-sm">
                  <DynamicIcon name={item.icon} className="h-6 w-6 text-brand-orange" />
                </div>
                <h4 className="text-lg font-bold text-brand-navy mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
