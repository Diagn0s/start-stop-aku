import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { getStaticPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getStaticPage("gizlilik");
  return buildMetadata({
    metaTitle: page?.metaTitle,
    metaDescription: page?.metaDescription,
    fallbackTitle: `${page?.title || "Gizlilik Politikası"} | Start Stop Akü`,
    fallbackDescription: "Start Stop Akü gizlilik politikası ve kişisel verilerin korunmasına ilişkin bilgilendirme.",
  });
}

export default async function GizlilikPage() {
  const page = await getStaticPage("gizlilik");

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      <PageHeader
        title={page?.title || "Gizlilik Politikası"}
        breadcrumb={[{ label: "Gizlilik Politikası" }]}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 mt-16 lg:mt-24">
        <div
          className="bg-white rounded-3xl p-8 lg:p-12 border border-gray-100 shadow-sm prose prose-gray max-w-none prose-headings:text-brand-navy"
          dangerouslySetInnerHTML={{ __html: page?.contentHtml || "" }}
        />
      </div>
    </main>
  );
}
