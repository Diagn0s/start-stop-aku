import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingButtons } from "@/components/floating-buttons";
import { getNavLinks, getSocialLinks, getSiteSettings, getCustomScripts, getProductCategories } from "@/lib/api";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: settings?.metaTitle || "Start Stop Akü | Kaliteli ve Güvenilir Akü Çözümleri",
    description:
      settings?.metaDescription ||
      "Start Stop Akü — 7/24 acil akü yardım servisi, akü satışı, montaj ve değişim hizmeti.",
    keywords: settings?.metaKeywords?.split(",").map((k) => k.trim()) ?? [],
    openGraph: {
      title: settings?.metaTitle || "Start Stop Akü | Kaliteli ve Güvenilir Akü Çözümleri",
      description: settings?.metaDescription || "7/24 acil akü yardım servisi.",
      type: "website",
      locale: "tr_TR",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [navLinks, socialLinks, settings, customScripts, productCategories] = await Promise.all([
    getNavLinks(),
    getSocialLinks(),
    getSiteSettings(),
    getCustomScripts(),
    getProductCategories(),
  ]);

  const headScripts = customScripts.filter((s) => s.placement === "Head");
  const bodyScripts = customScripts.filter((s) => s.placement === "Body");

  const headScriptsHtml = headScripts.map((s) => s.code).join("\n");
  const bodyScriptsHtml = bodyScripts.map((s) => s.code).join("\n");

  return (
    <html lang="tr" className="h-full antialiased">
      <head>
        {headScriptsHtml ? (
          <div dangerouslySetInnerHTML={{ __html: headScriptsHtml }} suppressHydrationWarning />
        ) : null}
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-700">
        {bodyScriptsHtml ? (
          <div dangerouslySetInnerHTML={{ __html: bodyScriptsHtml }} suppressHydrationWarning />
        ) : null}
        <Navbar navLinks={navLinks} socialLinks={socialLinks} phone={settings?.phone} categories={productCategories} />
        <main className="flex-1">{children}</main>
        <Footer navLinks={navLinks} socialLinks={socialLinks} settings={settings} />
        <FloatingButtons phone={settings?.phone} whatsapp={settings?.whatsApp} />
      </body>
    </html>
  );
}
