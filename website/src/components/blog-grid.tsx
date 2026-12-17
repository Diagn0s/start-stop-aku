"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowUpRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import { mediaUrl } from "@/lib/api";
import { gradientClass, gradientStyle } from "@/lib/gradient";

const PAGE_SIZE = 6;

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visiblePosts = posts.slice(0, visibleCount);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {visiblePosts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <Link href={`/blog/${post.slug}`} className="group block h-full">
              <article className="relative h-full overflow-hidden rounded-3xl border border-gray-100 bg-white hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-2 flex flex-col">
                {/* Image Area */}
                <div
                  className={`relative h-64 ${gradientClass(post.gradient)} overflow-hidden`}
                  style={gradientStyle(post.gradient)}
                >
                  {post.coverImageUrl && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={mediaUrl(post.coverImageUrl)}
                      alt={post.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  {/* Darken for text contrast over photo */}
                  {post.coverImageUrl && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/30" />
                  )}
                  {/* Pattern */}
                  <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                  />

                  {/* Tag */}
                  <div className="absolute top-5 left-5">
                    <span className="px-4 py-1.5 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                      {post.tag}
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="absolute top-5 right-5">
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white group-hover:bg-white group-hover:text-brand-navy group-hover:scale-110 transition-all duration-500">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>

                  {/* Date */}
                  <div className="absolute bottom-5 left-5 flex items-center gap-2 text-white/80 text-sm font-medium">
                    <Calendar className="h-4 w-4" />
                    {new Date(post.publishedAt).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-brand-navy mb-4 group-hover:text-brand-orange transition-colors duration-300 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-sm font-bold text-brand-orange uppercase tracking-wider">
                      Okumaya Devam Et
                    </span>
                    <ArrowRight className="h-4 w-4 text-brand-orange group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Load More Button */}
      {visibleCount < posts.length && (
        <div className="mt-16 text-center">
          <button
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-gray-200 text-gray-600 font-bold hover:border-brand-navy hover:bg-brand-navy hover:text-white transition-all duration-300"
          >
            Daha Fazla Yükle
          </button>
        </div>
      )}
    </>
  );
}
