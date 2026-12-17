"use client";

import { motion } from "framer-motion";
import type { Brand } from "@/lib/types";
import { mediaUrl } from "@/lib/api";

interface BrandsSectionProps {
  brands: Brand[];
}

export function BrandsSection({ brands }: BrandsSectionProps) {
  const marqueeItems = brands.filter((b) => b.showInMarquee);
  if (marqueeItems.length === 0) return null;

  return (
    <section className="py-14 bg-section-gray border-t border-gray-200/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-center text-sm font-medium text-gray-400 uppercase tracking-widest mb-8">
            Çalıştığımız Markalar
          </p>

          <div className="relative overflow-hidden">
            <div className="flex animate-marquee gap-12 items-center">
              {[...marqueeItems, ...marqueeItems].map((brand, index) => (
                <div
                  key={`${brand.id}-${index}`}
                  className="flex-shrink-0 flex items-center justify-center h-16 px-8 bg-white rounded-xl border border-gray-100 shadow-sm"
                >
                  {brand.logoUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={mediaUrl(brand.logoUrl)}
                      alt={brand.name}
                      className="h-8 max-w-[120px] object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                    />
                  ) : (
                    <span className="text-sm font-bold text-gray-400 whitespace-nowrap tracking-wide">
                      {brand.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
