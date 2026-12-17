"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Pencil, FileText } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { DataTable } from "@/components/data-table";
import { EntityFormSheet } from "@/components/entity-form-sheet";
import { RichTextEditor } from "@/components/rich-text-editor";
import { api, ApiError } from "@/lib/api-client";
import type { StaticPage, PageSeo } from "@/lib/types";

const schema = z.object({
  title: z.string().min(1, "Başlık zorunludur."),
  contentHtml: z.string().min(1, "İçerik zorunludur."),
  metaTitle: z.string().nullable(),
  metaDescription: z.string().nullable(),
});
type FormValues = z.infer<typeof schema>;

function StaticPagesTab() {
  const { data, isLoading } = useQuery<StaticPage[]>({
    queryKey: ["static-pages"],
    queryFn: () => api.get<StaticPage[]>("/api/static-pages"),
  });

  const queryClient = useQueryClient();
  const upsertMutation = useMutation({
    mutationFn: ({ slug, input }: { slug: string; input: FormValues }) =>
      api.post<StaticPage>(`/api/static-pages/${slug}`, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["static-pages"] }),
  });

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<StaticPage | null>(null);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { title: "", contentHtml: "", metaTitle: null, metaDescription: null },
  });

  function openEdit(page: StaticPage) {
    setEditing(page);
    form.reset({
      title: page.title,
      contentHtml: page.contentHtml,
      metaTitle: page.metaTitle,
      metaDescription: page.metaDescription,
    });
    setOpen(true);
  }

  async function onSubmit(values: FormValues) {
    if (!editing) return;
    try {
      await upsertMutation.mutateAsync({ slug: editing.slug, input: values });
      toast.success("Sayfa güncellendi.");
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }

  const columns: ColumnDef<StaticPage, unknown>[] = [
    { accessorKey: "slug", header: "Slug" },
    { accessorKey: "title", header: "Başlık" },
    {
      accessorKey: "updatedAt",
      header: "Son Güncelleme",
      cell: ({ row }) => new Date(row.original.updatedAt).toLocaleString("tr-TR"),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex justify-end">
          <Button variant="ghost" size="icon-sm" onClick={() => openEdit(row.original)}>
            <Pencil className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="title" searchPlaceholder="Sayfa ara..." />
      )}

      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? `${editing.title} Sayfasını Düzenle` : "Sayfayı Düzenle"}
        onSubmit={form.handleSubmit(onSubmit)}
        submitting={upsertMutation.isPending}
      >
        <Form {...form}>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Başlık</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="contentHtml"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>İçerik</FormLabel>
                  <FormControl>
                    <RichTextEditor value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="space-y-4 rounded-lg border p-3">
              <p className="text-sm font-medium">SEO Ayarları</p>
              <FormField
                control={form.control}
                name="metaTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>SEO Başlık (opsiyonel)</FormLabel>
                    <FormControl>
                      <Input
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(e.target.value || null)}
                        placeholder="Boş bırakılırsa sayfa başlığı kullanılır."
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="metaDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>SEO Açıklama (opsiyonel)</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={2}
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(e.target.value || null)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        </Form>
      </EntityFormSheet>
    </div>
  );
}

const pageSeoSchema = z.object({
  metaTitle: z.string().nullable(),
  metaDescription: z.string().nullable(),
});
type PageSeoFormValues = z.infer<typeof pageSeoSchema>;

function PageSeoTab() {
  const { data, isLoading } = useQuery<PageSeo[]>({
    queryKey: ["page-seo"],
    queryFn: () => api.get<PageSeo[]>("/api/page-seo"),
  });

  const queryClient = useQueryClient();
  const updateMutation = useMutation({
    mutationFn: ({ key, input }: { key: string; input: PageSeoFormValues }) =>
      api.post<PageSeo>(`/api/page-seo/${key}`, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["page-seo"] }),
  });

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<PageSeo | null>(null);
  const form = useForm<PageSeoFormValues>({
    resolver: zodResolver(pageSeoSchema),
    defaultValues: { metaTitle: null, metaDescription: null },
  });

  function openEdit(page: PageSeo) {
    setEditing(page);
    form.reset({ metaTitle: page.metaTitle, metaDescription: page.metaDescription });
    setOpen(true);
  }

  async function onSubmit(values: PageSeoFormValues) {
    if (!editing) return;
    try {
      await updateMutation.mutateAsync({ key: editing.pageKey, input: values });
      toast.success("SEO bilgileri güncellendi.");
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }

  const columns: ColumnDef<PageSeo, unknown>[] = [
    { accessorKey: "label", header: "Sayfa" },
    { accessorKey: "path", header: "Yol" },
    {
      accessorKey: "metaTitle",
      header: "SEO Başlık",
      cell: ({ row }) => row.original.metaTitle || <span className="text-muted-foreground">—</span>,
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex justify-end">
          <Button variant="ghost" size="icon-sm" onClick={() => openEdit(row.original)}>
            <Pencil className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="label" searchPlaceholder="Sayfa ara..." />
      )}

      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? `${editing.label} SEO Ayarları` : "SEO Ayarları"}
        description={editing?.path}
        onSubmit={form.handleSubmit(onSubmit)}
        submitting={updateMutation.isPending}
      >
        <Form {...form}>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="metaTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SEO Başlık</FormLabel>
                  <FormControl>
                    <Input value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value || null)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="metaDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SEO Açıklama</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={3}
                      value={field.value ?? ""}
                      onChange={(e) => field.onChange(e.target.value || null)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </Form>
      </EntityFormSheet>
    </div>
  );
}

export default function SayfalarPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        icon={FileText}
        title="Sayfalar"
        description="Statik sayfa içeriklerini ve tüm sayfaların SEO bilgilerini yönetin."
      />
      <Tabs defaultValue="static">
        <TabsList>
          <TabsTrigger value="static">Statik Sayfalar</TabsTrigger>
          <TabsTrigger value="seo">Sayfa SEO</TabsTrigger>
        </TabsList>
        <TabsContent value="static" className="mt-4">
          <StaticPagesTab />
        </TabsContent>
        <TabsContent value="seo" className="mt-4">
          <PageSeoTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
