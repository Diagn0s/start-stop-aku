import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { Phone, Mail, MapPin } from "lucide-react";
import { getSiteSettings, getPageSeo, mediaUrl } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("iletisim");
  return buildMetadata({
    metaTitle: seo?.metaTitle,
    metaDescription: seo?.metaDescription,
    fallbackTitle: "İletişim | Start Stop Akü",
    fallbackDescription: "Akü ihtiyacınız, destek talepleriniz veya sorularınız için 7/24 yanınızdayız. Hemen bize ulaşın.",
  });
}

export default async function IletisimPage() {
  const settings = await getSiteSettings();
  const phone = settings?.phone || "+90 555 123 45 67";
  const email = settings?.email || "info@startstopaku.com";
  const address = settings?.address || "Atatürk Mah. Akü Sok. No:1, Fatih / İstanbul";

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      <PageHeader
        title="İletişim"
        description="Akü ihtiyacınız, destek talepleriniz veya sorularınız için 7/24 yanınızdayız. Hemen bize ulaşın."
        breadcrumb={[{ label: "İletişim" }]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 lg:mt-24">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">

          {/* Left Column: Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-brand-navy mb-4">Bize Ulaşın</h2>
            <p className="text-gray-500 leading-relaxed mb-10">
              Sorularınız, fiyat teklifi veya acil akü yol yardım talepleriniz için aşağıdaki iletişim kanallarından bize hızlıca ulaşabilirsiniz.
            </p>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex gap-5 p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-lg hover:shadow-gray-200/50 transition-all">
                <div className="w-14 h-14 rounded-xl bg-brand-orange/10 flex items-center justify-center shrink-0">
                  <Phone className="h-6 w-6 text-brand-orange" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Acil Yardım Hattı</h4>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-2xl font-black text-brand-navy hover:text-brand-orange transition-colors">
                    {phone}
                  </a>
                  <p className="text-sm text-gray-500 mt-2">7 gün 24 saat kesintisiz hizmet.</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-5 p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-lg hover:shadow-gray-200/50 transition-all">
                <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">E-Posta</h4>
                  <a href={`mailto:${email}`} className="text-xl font-bold text-brand-navy hover:text-blue-500 transition-colors">
                    {email}
                  </a>
                  <p className="text-sm text-gray-500 mt-2">Kurumsal talepleriniz için.</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-5 p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-lg hover:shadow-gray-200/50 transition-all">
                <div className="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-emerald-500" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Adres</h4>
                  <address className="not-italic text-lg font-bold text-brand-navy leading-snug">
                    {address}
                  </address>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <ContactForm />
        </div>

        {/* Map */}
        <div className="mt-16 lg:mt-24 rounded-3xl overflow-hidden h-[300px] sm:h-[450px] lg:h-[600px] border border-gray-100 bg-gray-200 relative group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mediaUrl("/uploads/website-harita.jpeg")}
            alt="Konum"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </main>
  );
}
