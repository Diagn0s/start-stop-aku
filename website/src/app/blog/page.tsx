import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { BlogGrid } from "@/components/blog-grid";
import { getBlogPosts, getPageSeo } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("blog");
  return buildMetadata({
    metaTitle: seo?.metaTitle,
    metaDescription: seo?.metaDescription,
    fallbackTitle: "Blog & Haberler | Start Stop Akü",
    fallbackDescription: "Akü bakımı, doğru akü seçimi, kış hazırlıkları ve sektörel gelişmelerle ilgili tüm merak ettikleriniz.",
  });
}

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      <PageHeader
        title="Blog & Haberler"
        description="Akü bakımı, doğru akü seçimi, kış hazırlıkları ve sektörel gelişmelerle ilgili tüm merak ettikleriniz."
        breadcrumb={[{ label: "Blog" }]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 lg:mt-24">
        <BlogGrid posts={posts} />
      </div>
    </main>
  );
}
