"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DynamicIcon } from "@/components/dynamic-icon";
import type { ProductCategory } from "@/lib/types";
import { mediaUrl } from "@/lib/api";
import { gradientClass, gradientStyle } from "@/lib/gradient";

interface CategoriesGridProps {
  categories: ProductCategory[];
}

export function CategoriesGrid({ categories }: CategoriesGridProps) {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {categories.map((cat, index) => (
        <motion.div
          key={cat.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Link href={`/urunler/${cat.slug}`} className="group block h-full">
            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 h-full flex flex-col">
              {/* Top Header */}
              <div className={`p-8 ${gradientClass(cat.gradient)} relative overflow-hidden`} style={gradientStyle(cat.gradient)}>
                {cat.imageUrl && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={mediaUrl(cat.imageUrl)}
                    alt={cat.name}
                    className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-overlay"
                  />
                )}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/g%3E%3C/svg%3E")` }} />

                <DynamicIcon name={cat.icon} className="absolute -bottom-6 -right-6 h-40 w-40 text-white/20 group-hover:scale-110 transition-transform duration-500" strokeWidth={0.5} />

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6">
                    <DynamicIcon name={cat.icon} className="h-7 w-7 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-2">{cat.name}</h2>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex-1 flex flex-col">
                <p className="text-gray-500 leading-relaxed mb-8 flex-1">
                  {cat.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {cat.features.map((feature) => (
                    <span key={feature} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-brand-orange font-bold uppercase tracking-wider text-sm group-hover:gap-4 transition-all">
                  Ürünleri İncele
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
