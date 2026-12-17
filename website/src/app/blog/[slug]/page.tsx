import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Calendar, User, Clock, ArrowLeft, Tag } from "lucide-react";
import { getBlogPostBySlug, getSiteSettings, mediaUrl } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { gradientClass, gradientStyle } from "@/lib/gradient";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
    fallbackTitle: `${post.title} | Start Stop Akü`,
    fallbackDescription: post.excerpt,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([getBlogPostBySlug(slug), getSiteSettings()]);

  if (!post) notFound();
  const phone = settings?.phone || "+90 555 123 45 67";

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      <PageHeader
        title="Blog & Haberler"
        breadcrumb={[
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-12 lg:mt-16">

        {/* Back Link */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-brand-orange transition-colors mb-8 group">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Blog&apos;a Dön
        </Link>

        {/* Post Container */}
        <article className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

          {/* Header Image Area */}
          <div className={`h-64 sm:h-80 md:h-96 w-full ${gradientClass(post.gradient)} relative overflow-hidden flex items-center justify-center`} style={gradientStyle(post.gradient)}>
            {post.coverImageUrl && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={mediaUrl(post.coverImageUrl)} alt={post.title} className="absolute inset-0 h-full w-full object-cover" />
            )}
            {post.coverImageUrl && <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />}
            <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/g%3E%3C/svg%3E")` }} />

            <div className="relative z-10 px-8 text-center max-w-3xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange text-white text-xs font-bold uppercase tracking-wider mb-6 shadow-lg shadow-orange-500/20">
                {post.tag}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                {post.title}
              </h1>
            </div>
          </div>

          <div className="p-8 lg:p-12">
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-10 pb-10 border-b border-gray-100 font-medium">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-brand-orange" />
                {new Date(post.publishedAt).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-brand-orange" />
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-brand-orange" />
                {post.readMinutes} Dakika Okuma Süresi
              </div>
            </div>

            {/* Content */}
            <div
              className="prose prose-lg prose-gray max-w-none prose-headings:text-brand-navy prose-a:text-brand-orange hover:prose-a:text-brand-orange-dark"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />

            {/* Footer Tags */}
            <div className="mt-16 pt-8 border-t border-gray-100 flex items-center gap-3">
              <Tag className="h-5 w-5 text-gray-400" />
              <span className="px-3 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-bold">{post.tag}</span>
            </div>

          </div>
        </article>

        {/* CTA */}
        <div className="mt-12 bg-brand-navy rounded-3xl p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-4">Akünüzle İlgili Sorun Mu Yaşıyorsunuz?</h3>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Makaledeki çözümler işe yaramadıysa veya yolda kaldıysanız, Start Stop Akü olarak 7/24 mobil servisimizle yanınızdayız.
            </p>
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-block px-8 py-4 rounded-xl bg-brand-orange text-white font-bold hover:bg-brand-orange-dark transition-colors shadow-lg shadow-orange-500/20">
              Acil Destek Alın
            </a>
          </div>
        </div>

      </div>
    </main>
  );
}
