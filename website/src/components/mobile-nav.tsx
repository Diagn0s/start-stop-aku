"use client";

import Link from "next/link";
import { X, ChevronDown, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { mediaUrl } from "@/lib/api";

interface NavLinkChild {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
}

interface NavLink {
  href: string;
  label: string;
  hasDropdown?: boolean;
  children?: NavLinkChild[];
}

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
  phone?: string;
}

export function MobileNav({ open, onClose, links, phone = "+90 555 123 45 67" }: MobileNavProps) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // Rendered via a portal straight into <body> so it always sits above every
  // other fixed-position element (e.g. the floating call/WhatsApp buttons),
  // regardless of the stacking context of wherever <MobileNav> is mounted.
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex w-screen flex-col bg-white"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaUrl("/uploads/logo.jpeg")} alt="Start Stop Akü" className="h-10 w-auto object-contain" />
            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition-colors hover:bg-gray-100 hover:text-brand-navy"
              aria-label="Menüyü kapat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Navigation */}
          <nav className="flex-1 overflow-y-auto overscroll-contain px-3 py-4">
            {links.map((link) => (
              <div key={link.href} className="border-b border-gray-50 last:border-0">
                <div className="flex items-center">
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="flex-1 rounded-lg px-3 py-4 text-base font-semibold text-brand-navy transition-colors hover:text-brand-orange"
                  >
                    {link.label}
                  </Link>
                  {link.hasDropdown && (
                    <button
                      onClick={() => setExpandedItem(expandedItem === link.label ? null : link.label)}
                      className={cn(
                        "m-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors",
                        expandedItem === link.label
                          ? "bg-brand-orange/10 text-brand-orange"
                          : "text-gray-400 hover:bg-gray-50"
                      )}
                      aria-label={`${link.label} alt menüsünü ${expandedItem === link.label ? "kapat" : "aç"}`}
                      aria-expanded={expandedItem === link.label}
                    >
                      <ChevronDown
                        className={cn("h-5 w-5 transition-transform duration-200", expandedItem === link.label && "rotate-180")}
                      />
                    </button>
                  )}
                </div>

                <AnimatePresence initial={false}>
                  {link.hasDropdown && link.children && expandedItem === link.label && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="mb-3 space-y-1 rounded-xl bg-gray-50 p-2">
                        {link.children.map((child) => (
                          <div key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className="block rounded-lg px-3 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:bg-white hover:text-brand-orange"
                            >
                              {child.label}
                            </Link>
                            {child.children && child.children.length > 0 && (
                              <div className="ml-2 border-l-2 border-gray-200 pl-3">
                                {child.children.map((sub) => (
                                  <Link
                                    key={sub.href}
                                    href={sub.href}
                                    onClick={onClose}
                                    className="block rounded-lg px-3 py-2 text-[13px] text-gray-500 transition-colors hover:bg-white hover:text-brand-orange"
                                  >
                                    {sub.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Footer CTA */}
          <div className="shrink-0 border-t border-gray-100 px-4 py-4">
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange py-3.5 text-base font-bold text-white shadow-lg shadow-orange-500/20 transition-colors hover:bg-brand-orange-dark"
              onClick={onClose}
            >
              <Phone className="h-5 w-5" />
              {phone}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
