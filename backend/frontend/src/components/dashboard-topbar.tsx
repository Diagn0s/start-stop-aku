"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ExternalLink } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { navGroups } from "@/lib/nav-config";
import { contactMessageHooks } from "@/hooks/use-entities";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3002";

export function DashboardTopbar() {
  const pathname = usePathname();
  const { data: messages } = contactMessageHooks.useList();
  const unread = messages?.filter((m) => !m.isRead).length ?? 0;

  const activeItem = navGroups
    .flatMap((g) => g.items)
    .find((item) => (item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href)));

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b border-border/70 bg-background/85 px-4 backdrop-blur-md md:px-6">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-5" />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild className="text-muted-foreground">
              <Link href="/dashboard">Panel</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          {activeItem && activeItem.href !== "/dashboard" && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="font-semibold text-foreground">{activeItem.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>

      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative" asChild>
          <Link href="/dashboard/mesajlar" aria-label="Mesajlar">
            <Bell className="h-4 w-4" />
            {unread > 0 && (
              <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-white">
                {unread}
              </span>
            )}
          </Link>
        </Button>
        <Separator orientation="vertical" className="h-5" />
        <Button variant="outline" size="sm" asChild>
          <a href={SITE_URL} target="_blank" rel="noreferrer">
            Siteyi Görüntüle
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </div>
    </header>
  );
}
