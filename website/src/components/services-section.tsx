"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { DynamicIcon } from "@/components/dynamic-icon";
import type { Service } from "@/lib/types";
import { gradientClass, gradientStyle } from "@/lib/gradient";

interface ServicesSectionProps {
  services: Service[];
}

const LIGHT_STYLES = [
  { bg: "bg-blue-50", text: "text-blue-600" },
  { bg: "bg-orange-50", text: "text-brand-orange" },
  { bg: "bg-emerald-50", text: "text-emerald-600" },
  { bg: "bg-violet-50", text: "text-violet-600" },
];

export function ServicesSection({ services }: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (services.length === 0) return null;
  const active = services[activeIndex];
  const activeStyle = LIGHT_STYLES[activeIndex % LIGHT_STYLES.length];

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-brand-navy/5 text-brand-navy text-xs font-bold uppercase tracking-widest">
            Hizmetlerimiz
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy leading-tight">
            Neler Yapıyoruz?
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto leading-relaxed">
            Müşterilerimizin ihtiyaçlarına en iyi şekilde cevap vermek için
            çeşitli profesyonel hizmetler sunuyoruz.
          </p>
        </motion.div>

        {/* Services — Interactive Accordion Cards */}
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12 items-start">
          {/* Left: Accordion List */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            {services.map((service, index) => {
              const isActive = activeIndex === index;
              const style = LIGHT_STYLES[index % LIGHT_STYLES.length];
              return (
                <div
                  key={service.id}
                  onClick={() => setActiveIndex(index)}
                  className={`relative cursor-pointer rounded-2xl border transition-all duration-500 overflow-hidden ${
                    isActive
                      ? "bg-white border-gray-200 shadow-lg shadow-gray-200/50"
                      : "bg-white/60 border-gray-100 hover:bg-white hover:border-gray-200"
                  }`}
                >
                  {/* Active indicator bar */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl ${gradientClass(service.gradient, "b")} transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    style={gradientStyle(service.gradient)}
                  />

                  <div className="flex items-center gap-4 p-5 pl-6">
                    {/* Number */}
                    <span
                      className={`text-xs font-bold transition-colors duration-300 ${
                        isActive ? style.text : "text-gray-300"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Icon */}
                    <div
                      className={`flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-300 ${
                        isActive
                          ? `${style.bg} ${style.text}`
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      <DynamicIcon name={service.icon} className="h-5 w-5" strokeWidth={1.8} />
                    </div>

                    {/* Title */}
                    <h3
                      className={`flex-1 font-semibold transition-colors duration-300 ${
                        isActive ? "text-brand-navy" : "text-gray-500"
                      }`}
                    >
                      {service.title}
                    </h3>

                    {/* Arrow */}
                    <ChevronRight
                      className={`h-5 w-5 transition-all duration-300 ${
                        isActive
                          ? `${style.text} rotate-90`
                          : "text-gray-300"
                      }`}
                    />
                  </div>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pl-[88px]">
                          <p className="text-sm text-gray-500 leading-relaxed mb-4">
                            {service.description}
                          </p>
                          <a
                            href="/hizmetler"
                            className={`inline-flex items-center gap-1.5 text-sm font-semibold ${style.text} hover:gap-2.5 transition-all duration-300`}
                          >
                            Detaylı İncele
                            <ArrowRight className="h-4 w-4" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>

          {/* Right: Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden lg:block sticky top-28"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className={`relative overflow-hidden rounded-3xl ${gradientClass(active.gradient)} p-10 min-h-[400px] flex flex-col justify-between`}
                style={gradientStyle(active.gradient)}
              >
                {/* Pattern */}
                <div
                  className="absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
                  }}
                />

                {/* Large watermark icon */}
                <div className="absolute -bottom-10 -right-10 opacity-[0.1]">
                  <DynamicIcon name={active.icon} className="h-72 w-72" strokeWidth={0.4} />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 text-white/90 text-xs font-semibold backdrop-blur-sm mb-6">
                    Hizmet {String(activeIndex + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {active.title}
                  </h3>
                  <p className="text-white/80 leading-relaxed max-w-sm text-base">
                    {active.description}
                  </p>
                </div>

                <div className="relative z-10 mt-8">
                  <a
                    href="/hizmetler"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-brand-navy text-sm font-semibold hover:shadow-lg hover:shadow-black/10 transition-all duration-300"
                  >
                    Detaylı İncele
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
