"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, Pencil, Menu as MenuIcon } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { DataTable } from "@/components/data-table";
import { EntityFormSheet } from "@/components/entity-form-sheet";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { navLinkHooks } from "@/hooks/use-entities";
import type { NavLink } from "@/lib/types";
import { ApiError } from "@/lib/api-client";

const navbarSchema = z.object({
  label: z.string().min(1, "Etiket zorunludur."),
  href: z.string().min(1, "Bağlantı zorunludur."),
  parentId: z.number().int().nullable(),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
  categoryMode: z.boolean(),
});
type NavbarFormValues = z.infer<typeof navbarSchema>;
const emptyNavbar: NavbarFormValues = { label: "", href: "/", parentId: null, sortOrder: 0, isActive: true, categoryMode: false };

function NavbarLinksTab() {
  const { data: allLinks, isLoading } = navLinkHooks.useList();
  const createMutation = navLinkHooks.useCreate();
  const updateMutation = navLinkHooks.useUpdate();
  const deleteMutation = navLinkHooks.useDelete();

  const data = useMemo(() => allLinks?.filter((l) => l.showInNavbar) ?? [], [allLinks]);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<NavLink | null>(null);
  const form = useForm<NavbarFormValues>({ resolver: zodResolver(navbarSchema), defaultValues: emptyNavbar });

  const linkMap = useMemo(() => {
    const map = new Map<number, string>();
    data.forEach((l) => map.set(l.id, l.label));
    return map;
  }, [data]);

  function openCreate() {
    setEditing(null);
    form.reset(emptyNavbar);
    setOpen(true);
  }
  function openEdit(link: NavLink) {
    setEditing(link);
    form.reset({
      label: link.label,
      href: link.href,
      parentId: link.parentId,
      sortOrder: link.sortOrder,
      isActive: link.isActive,
      categoryMode: link.categoryMode,
    });
    setOpen(true);
  }
  async function onSubmit(values: NavbarFormValues) {
    const input = { ...values, showInNavbar: true, showInFooter: false, footerGroup: null };
    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, input });
        toast.success("Menü öğesi güncellendi.");
      } else {
        await createMutation.mutateAsync(input);
        toast.success("Menü öğesi oluşturuldu.");
      }
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }
  async function onDelete(id: number) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Menü öğesi silindi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Silme işlemi başarısız oldu.");
    }
  }

  const columns: ColumnDef<NavLink, unknown>[] = [
    { accessorKey: "sortOrder", header: "Sıra", size: 60 },
    { accessorKey: "label", header: "Etiket" },
    { accessorKey: "href", header: "Bağlantı" },
    {
      id: "parent",
      header: "Üst Öğe",
      cell: ({ row }) => (row.original.parentId ? linkMap.get(row.original.parentId) ?? "-" : "—"),
    },
    {
      accessorKey: "categoryMode",
      header: "Kategori Modu",
      cell: ({ row }) =>
        row.original.categoryMode ? <Badge variant="outline">Mega Dropdown</Badge> : "—",
    },
    {
      accessorKey: "isActive",
      header: "Durum",
      cell: ({ row }) => (
        <Badge variant={row.original.isActive ? "default" : "secondary"}>
          {row.original.isActive ? "Aktif" : "Pasif"}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="icon-sm" onClick={() => openEdit(row.original)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <ConfirmDeleteButton itemLabel={row.original.label} onConfirm={() => onDelete(row.original.id)} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Yeni Navbar Bağlantısı
        </Button>
      </div>
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data} searchKey="label" searchPlaceholder="Bağlantı ara..." />
      )}
      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Navbar Bağlantısını Düzenle" : "Yeni Navbar Bağlantısı"}
        description="Üst navigasyon menüsünde görünecek bağlantılar."
        onSubmit={form.handleSubmit(onSubmit)}
        submitting={createMutation.isPending || updateMutation.isPending}
      >
        <Form {...form}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="label"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Etiket</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="href"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bağlantı (URL)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="parentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Üst Menü (açılır menü içi için, opsiyonel)</FormLabel>
                  <Select
                    value={field.value ? String(field.value) : "none"}
                    onValueChange={(v) => field.onChange(v === "none" ? null : Number(v))}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="none">Yok (üst seviye)</SelectItem>
                      {data
                        .filter((l) => l.id !== editing?.id)
                        .map((l) => (
                          <SelectItem key={l.id} value={String(l.id)}>
                            {l.label}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="categoryMode"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                  <div>
                    <FormLabel className="mb-0">Kategori Modu</FormLabel>
                    <p className="text-xs text-muted-foreground">
                      Açıldığında bu bağlantının açılır menüsü, ürün kategorileri ve alt
                      kategorilerinden otomatik olarak (Mega Dropdown) oluşturulur; manuel alt
                      öğeler yok sayılır.
                    </p>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sortOrder"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sıra</FormLabel>
                  <FormControl>
                    <Input type="number" value={field.value} onChange={(e) => field.onChange(e.target.valueAsNumber)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="isActive"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                  <FormLabel className="mb-0">Aktif</FormLabel>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </Form>
      </EntityFormSheet>
    </div>
  );
}

const footerSchema = z.object({
  label: z.string().min(1, "Etiket zorunludur."),
  href: z.string().min(1, "Bağlantı zorunludur."),
  footerGroup: z.string().nullable(),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
});
type FooterFormValues = z.infer<typeof footerSchema>;
const emptyFooter: FooterFormValues = { label: "", href: "/", footerGroup: "", sortOrder: 0, isActive: true };

function FooterLinksTab() {
  const { data: allLinks, isLoading } = navLinkHooks.useList();
  const createMutation = navLinkHooks.useCreate();
  const updateMutation = navLinkHooks.useUpdate();
  const deleteMutation = navLinkHooks.useDelete();

  const data = useMemo(() => allLinks?.filter((l) => l.showInFooter) ?? [], [allLinks]);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<NavLink | null>(null);
  const form = useForm<FooterFormValues>({ resolver: zodResolver(footerSchema), defaultValues: emptyFooter });

  function openCreate() {
    setEditing(null);
    form.reset(emptyFooter);
    setOpen(true);
  }
  function openEdit(link: NavLink) {
    setEditing(link);
    form.reset({
      label: link.label,
      href: link.href,
      footerGroup: link.footerGroup ?? "",
      sortOrder: link.sortOrder,
      isActive: link.isActive,
    });
    setOpen(true);
  }
  async function onSubmit(values: FooterFormValues) {
    const input = {
      ...values,
      footerGroup: values.footerGroup || null,
      parentId: null,
      showInNavbar: false,
      showInFooter: true,
    };
    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, input });
        toast.success("Footer bağlantısı güncellendi.");
      } else {
        await createMutation.mutateAsync(input);
        toast.success("Footer bağlantısı oluşturuldu.");
      }
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }
  async function onDelete(id: number) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Footer bağlantısı silindi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Silme işlemi başarısız oldu.");
    }
  }

  const columns: ColumnDef<NavLink, unknown>[] = [
    { accessorKey: "sortOrder", header: "Sıra", size: 60 },
    {
      id: "group",
      header: "Grup",
      cell: ({ row }) => <Badge variant="outline">{row.original.footerGroup || "Genel"}</Badge>,
    },
    { accessorKey: "label", header: "Etiket" },
    { accessorKey: "href", header: "Bağlantı" },
    {
      accessorKey: "isActive",
      header: "Durum",
      cell: ({ row }) => (
        <Badge variant={row.original.isActive ? "default" : "secondary"}>
          {row.original.isActive ? "Aktif" : "Pasif"}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="icon-sm" onClick={() => openEdit(row.original)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <ConfirmDeleteButton itemLabel={row.original.label} onConfirm={() => onDelete(row.original.id)} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Yeni Footer Bağlantısı
        </Button>
      </div>
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data} searchKey="label" searchPlaceholder="Bağlantı ara..." />
      )}
      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Footer Bağlantısını Düzenle" : "Yeni Footer Bağlantısı"}
        description="Footer'da grup başlığı altında görünecek bağlantılar."
        onSubmit={form.handleSubmit(onSubmit)}
        submitting={createMutation.isPending || updateMutation.isPending}
      >
        <Form {...form}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="label"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Etiket</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="href"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bağlantı (URL)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="footerGroup"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Grup Başlığı</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value ?? ""} placeholder="Kurumsal" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sortOrder"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sıra</FormLabel>
                  <FormControl>
                    <Input type="number" value={field.value} onChange={(e) => field.onChange(e.target.valueAsNumber)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="isActive"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                  <FormLabel className="mb-0">Aktif</FormLabel>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </Form>
      </EntityFormSheet>
    </div>
  );
}

export default function MenuPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        icon={MenuIcon}
        title="Menü Yönetimi"
        description="Üst navigasyon ve footer bağlantılarını ayrı ayrı yönetin."
      />
      <Tabs defaultValue="navbar">
        <TabsList>
          <TabsTrigger value="navbar">Navbar</TabsTrigger>
          <TabsTrigger value="footer">Footer</TabsTrigger>
        </TabsList>
        <TabsContent value="navbar" className="mt-4">
          <NavbarLinksTab />
        </TabsContent>
        <TabsContent value="footer" className="mt-4">
          <FooterLinksTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
