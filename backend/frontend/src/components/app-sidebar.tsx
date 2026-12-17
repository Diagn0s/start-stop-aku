"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BatteryCharging, ChevronsUpDown, LogOut } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { navGroups } from "@/lib/nav-config";
import { useCurrentUser, logout } from "@/hooks/use-auth";

function initials(name?: string) {
  if (!name) return "SA";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function AppSidebar() {
  const pathname = usePathname();
  const { data: user } = useCurrentUser();

  return (
    <Sidebar collapsible="icon" className="border-sidebar-border">
      <SidebarHeader className="pt-3 pb-1">
        <div className="flex items-center gap-2.5 px-2 py-1.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-white/15 to-white/5 text-sidebar-primary shadow-inner ring-1 ring-white/10">
            <BatteryCharging className="h-5 w-5" strokeWidth={2.2} />
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="text-base font-semibold text-white">Start Stop Akü</span>
            <span className="text-xs font-medium text-sidebar-foreground/50">Yönetim Paneli</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarSeparator className="mx-2 my-2 bg-sidebar-border" />
      <SidebarContent className="gap-1 px-1">
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="px-3 text-xs font-semibold tracking-[0.1em] text-sidebar-foreground/45">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {group.items.map((item) => {
                  const isActive =
                    item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.title}
                        className="h-10 rounded-lg text-sm font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-white data-[active=true]:bg-white data-[active=true]:text-sidebar data-[active=true]:font-semibold data-[active=true]:shadow-sm [&_svg]:size-[18px]"
                      >
                        <Link href={item.href}>
                          <item.icon className="opacity-80 group-data-[active=true]/menu-button:opacity-100" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="pb-3">
        <SidebarSeparator className="mx-2 mb-2 bg-sidebar-border" />
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="h-auto rounded-xl py-2 text-sidebar-foreground hover:bg-sidebar-accent data-[state=open]:bg-sidebar-accent">
                  <Avatar size="sm" className="after:border-white/10">
                    <AvatarFallback className="bg-white/10 text-xs font-semibold text-white">
                      {initials(user?.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex min-w-0 flex-1 flex-col leading-tight group-data-[collapsible=icon]:hidden">
                    <span className="truncate text-sm font-medium text-white">
                      {user?.fullName ?? "Yönetici"}
                    </span>
                    <span className="truncate text-xs text-sidebar-foreground/45">{user?.email}</span>
                  </div>
                  <ChevronsUpDown className="ml-auto h-3.5 w-3.5 shrink-0 text-sidebar-foreground/40 group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-56">
                <DropdownMenuItem asChild>
                  <a href={process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"} target="_blank" rel="noreferrer">
                    Siteyi Görüntüle
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/ayarlar">Hesap Ayarları</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={() => logout()}>
                  <LogOut className="h-4 w-4" />
                  Çıkış Yap
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
