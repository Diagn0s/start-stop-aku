"use client";

import { motion } from "framer-motion";
import { DynamicIcon } from "@/components/dynamic-icon";
import type { Service } from "@/lib/types";
import { gradientClass, gradientStyle } from "@/lib/gradient";

export function ServicesGrid({ services }: { services: Service[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-8 mb-20">
      {services.map((service, index) => (
        <motion.div
          key={service.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300 group"
        >
          <div className={`w-16 h-16 rounded-2xl ${gradientClass(service.gradient)} flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform`} style={gradientStyle(service.gradient)}>
            <DynamicIcon name={service.icon} className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-brand-navy mb-4">{service.title}</h3>
          <p className="text-gray-600 leading-relaxed">
            {service.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
