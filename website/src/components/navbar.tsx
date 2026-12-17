"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, Search, X, ChevronDown, Facebook } from "lucide-react";
import { MobileNav } from "./mobile-nav";
import { motion, AnimatePresence } from "framer-motion";
import type { NavLink as NavLinkModel, ProductCategory, SocialLink } from "@/lib/types";
import { SOCIAL_ICONS } from "@/lib/social-icons";
import { mediaUrl } from "@/lib/api";

interface NavbarProps {
  navLinks: NavLinkModel[];
  socialLinks: SocialLink[];
  phone?: string;
  categories: ProductCategory[];
}

export function Navbar({ navLinks, socialLinks, phone, categories }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const topCategories = categories
    .filter((c) => !c.parentCategoryId)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((c) => ({
      ...c,
      subCategories: categories
        .filter((s) => s.parentCategoryId === c.id)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    }));

  const topLevelLinks = navLinks
    .filter((l) => l.showInNavbar && !l.parentId)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((l) => ({
      ...l,
      children: navLinks.filter((c) => c.parentId === l.id).sort((a, b) => a.sortOrder - b.sortOrder),
      hasDropdown: l.categoryMode
        ? topCategories.length > 0
        : navLinks.some((c) => c.parentId === l.id),
    }));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/urunler?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300",
        scrolled && "shadow-md"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-[72px] relative">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 relative z-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaUrl("/uploads/logo.jpeg")} alt="Start Stop Akü" className="h-14 w-auto object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <div className={cn("hidden lg:flex items-center gap-8 transition-opacity duration-300", isSearchOpen ? "opacity-0 pointer-events-none" : "opacity-100")}>
            {topLevelLinks.map((link) => (
              <div
                key={link.id}
                className="relative"
                onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 px-4 py-2 text-[15px] font-medium text-gray-700 transition-colors hover:text-brand-orange"
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown className="h-3.5 w-3.5 transition-transform" />
                  )}
                </Link>

                {/* Mega Dropdown: auto-populated from product categories */}
                {link.categoryMode && activeDropdown === link.label && topCategories.length > 0 && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-1 w-screen max-w-3xl">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-5">
                      {topCategories.map((cat) => (
                        <div key={cat.id}>
                          <Link
                            href={`/urunler/${cat.slug}`}
                            className="block text-sm font-bold text-brand-navy hover:text-brand-orange transition-colors mb-2"
                          >
                            {cat.name}
                          </Link>
                          {cat.subCategories.length > 0 && (
                            <ul className="space-y-1.5">
                              {cat.subCategories.map((sub) => (
                                <li key={sub.id}>
                                  <Link
                                    href={`/urunler/${sub.slug}`}
                                    className="block text-sm text-gray-500 hover:text-brand-orange transition-colors"
                                  >
                                    {sub.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Regular dropdown: manually configured child links */}
                {!link.categoryMode && link.children.length > 0 && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 pt-1 min-w-[220px]">
                    <div className="bg-white rounded-lg shadow-xl border border-gray-100 py-2 overflow-hidden">
                      {link.children.map((child) => (
                        <Link
                          key={child.id}
                          href={child.href}
                          className="block px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-brand-orange transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side - Search + Social */}
          <div className="hidden lg:flex items-center gap-4 relative z-10">
            {/* Search Bar Animation */}
            <AnimatePresence>
              {isSearchOpen && (
                <motion.form
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 700, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  onSubmit={handleSearch}
                  className="absolute right-full mr-4 flex items-center bg-gray-50 rounded-full border border-gray-200 overflow-hidden h-12"
                >
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Ürün veya marka arayın..."
                    className="w-full bg-transparent px-4 py-2 outline-none text-sm text-gray-700"
                    autoFocus
                  />
                  <button type="submit" className="pr-4 text-brand-orange">
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-gray-500 hover:text-brand-navy transition-colors bg-gray-50 rounded-full border border-gray-100 hover:border-gray-200"
              aria-label="Ara"
            >
              {isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </button>
            <div className="w-px h-6 bg-gray-200" />

            {/* Social Icons (Larger) */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon] ?? Facebook;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-50 border border-gray-100 text-gray-500 hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all duration-300 shadow-sm hover:shadow-md"
                    aria-label={social.platform}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 lg:hidden"
            aria-label="Menüyü aç"
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </div>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={topLevelLinks.map((l) => ({
          href: l.href,
          label: l.label,
          hasDropdown: l.hasDropdown,
          children: l.categoryMode
            ? topCategories.map((cat) => ({
                href: `/urunler/${cat.slug}`,
                label: cat.name,
                children: cat.subCategories.map((sub) => ({ href: `/urunler/${sub.slug}`, label: sub.name })),
              }))
            : l.children.map((c) => ({ href: c.href, label: c.label })),
        }))}
        phone={phone}
      />
    </header>
  );
}

// Arrow icon for search
function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
