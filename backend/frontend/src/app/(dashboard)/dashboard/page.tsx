"use client";

import Link from "next/link";
import { ArrowRight, Boxes, Newspaper, Mail, HelpCircle, Award, Tags, LayoutDashboard } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import {
  productHooks,
  productCategoryHooks,
  blogPostHooks,
  brandHooks,
  faqHooks,
  contactMessageHooks,
} from "@/hooks/use-entities";

const dateFormatter = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export default function DashboardOverviewPage() {
  const { data: products } = productHooks.useList();
  const { data: categories } = productCategoryHooks.useList();
  const { data: posts } = blogPostHooks.useList();
  const { data: brands } = brandHooks.useList();
  const { data: faqs } = faqHooks.useList();
  const { data: messages } = contactMessageHooks.useList();

  const unreadMessages = messages?.filter((m) => !m.isRead).length ?? 0;
  const recentMessages = [...(messages ?? [])]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const stats = [
    { title: "Ürünler", value: products?.length, href: "/dashboard/urunler", icon: Boxes },
    { title: "Kategoriler", value: categories?.length, href: "/dashboard/kategoriler", icon: Tags },
    { title: "Blog Yazıları", value: posts?.length, href: "/dashboard/blog", icon: Newspaper },
    { title: "Markalar", value: brands?.length, href: "/dashboard/markalar", icon: Award },
    { title: "SSS", value: faqs?.length, href: "/dashboard/sss", icon: HelpCircle },
    { title: "Okunmamış Mesaj", value: unreadMessages, href: "/dashboard/mesajlar", icon: Mail, highlight: unreadMessages > 0 },
  ];

  return (
    <div className="space-y-8">
      <DashboardPageHeader
        icon={LayoutDashboard}
        title="Panel"
        description="Site içeriğinize genel bakış ve hızlı erişim."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.href} className="group">
            <Card className="relative overflow-hidden border-border/70 p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${
                    stat.highlight
                      ? "bg-destructive/[0.08] text-destructive ring-destructive/15"
                      : "bg-primary/[0.06] text-primary ring-primary/10"
                  }`}
                >
                  <stat.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <ArrowRight className="h-4 w-4 -translate-x-1 text-muted-foreground/0 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-muted-foreground group-hover:opacity-100" />
              </div>
              <div className="mt-4">
                <div className="text-3xl font-bold tracking-tight text-foreground">{stat.value ?? "–"}</div>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{stat.title}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">Son Mesajlar</h2>
          <Link
            href="/dashboard/mesajlar"
            className="flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Tümünü gör
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <Card className="border-border/70 p-0 shadow-sm">
          {recentMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-14 text-muted-foreground">
              <Mail className="h-7 w-7 opacity-40" />
              <span className="text-sm">Henüz mesaj yok.</span>
            </div>
          ) : (
            <ul className="divide-y divide-border/70">
              {recentMessages.map((message) => (
                <li key={message.id}>
                  <Link
                    href="/dashboard/mesajlar"
                    className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-muted/40"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                      {message.name.slice(0, 1).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium text-foreground">{message.name}</span>
                        {!message.isRead && <Badge className="h-1.5 w-1.5 rounded-full bg-destructive p-0" />}
                      </div>
                      <p className="truncate text-xs text-muted-foreground">{message.subject || message.message}</p>
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {dateFormatter.format(new Date(message.createdAt))}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
