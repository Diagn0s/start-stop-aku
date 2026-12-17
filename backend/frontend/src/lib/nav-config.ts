import {
  LayoutDashboard,
  Boxes,
  Tags,
  Newspaper,
  Award,
  Wrench,
  HelpCircle,
  GalleryHorizontal,
  Sparkles,
  Menu,
  FileText,
  Image as ImageIcon,
  Mail,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    label: "Genel",
    items: [{ title: "Panel", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Ürünler",
    items: [
      { title: "Ürünler", href: "/dashboard/urunler", icon: Boxes },
      { title: "Kategoriler", href: "/dashboard/kategoriler", icon: Tags },
      { title: "Markalar", href: "/dashboard/markalar", icon: Award },
    ],
  },
  {
    label: "İçerik",
    items: [
      { title: "Blog", href: "/dashboard/blog", icon: Newspaper },
      { title: "Hizmetler", href: "/dashboard/hizmetler", icon: Wrench },
      { title: "SSS", href: "/dashboard/sss", icon: HelpCircle },
      { title: "Hero Slaytlar", href: "/dashboard/hero-slaytlar", icon: GalleryHorizontal },
      { title: "Özellikler", href: "/dashboard/ozellikler", icon: Sparkles },
      { title: "Sayfalar", href: "/dashboard/sayfalar", icon: FileText },
    ],
  },
  {
    label: "Site Yapısı",
    items: [
      { title: "Menü", href: "/dashboard/menu", icon: Menu },
      { title: "Medya Kütüphanesi", href: "/dashboard/medya", icon: ImageIcon },
      { title: "Mesajlar", href: "/dashboard/mesajlar", icon: Mail },
      { title: "Ayarlar", href: "/dashboard/ayarlar", icon: Settings },
    ],
  },
];
