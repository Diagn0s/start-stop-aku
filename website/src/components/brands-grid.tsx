"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Brand } from "@/lib/types";
import { mediaUrl } from "@/lib/api";


export function BrandsGrid({ brands }: { brands: Brand[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {brands.map((brand, index) => (
        <motion.div
          key={brand.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300"
        >
          {/* Brand Header */}
          <div className="h-32 bg-white relative overflow-hidden flex items-center justify-center">
            {brand.logoUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={mediaUrl(brand.logoUrl)}
                alt={brand.name}
                className="absolute inset-0 h-full w-full object-contain"
              />
            ) : (
              <>
                {/* Pattern */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/g%3E%3C/svg%3E")` }} />
                <h3 className="text-3xl font-black text-black relative z-10 tracking-tight">
                  {brand.name.toUpperCase()}
                </h3>
              </>
            )}
          </div>

          <div className="p-8">
            {brand.tag && (
              <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-semibold mb-4">
                {brand.tag}
              </span>
            )}
            <p className="text-gray-600 leading-relaxed mb-6">
              {brand.description}
            </p>
            <Link href="/urunler" className="flex items-center gap-2 text-sm font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
              Ürünleri İncele
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
