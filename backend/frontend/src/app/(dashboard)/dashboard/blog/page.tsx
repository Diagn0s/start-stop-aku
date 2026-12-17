"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, Pencil, Newspaper } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { DataTable } from "@/components/data-table";
import { EntityFormSheet } from "@/components/entity-form-sheet";
import { ImageUploadField } from "@/components/image-upload-field";
import { RichTextEditor } from "@/components/rich-text-editor";
import { GradientPickerField } from "@/components/gradient-picker-field";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { blogPostHooks } from "@/hooks/use-entities";
import type { BlogPost } from "@/lib/types";
import { ApiError } from "@/lib/api-client";

const schema = z.object({
  title: z.string().min(1, "Başlık zorunludur."),
  slug: z.string().min(1, "Slug zorunludur."),
  excerpt: z.string().min(1, "Özet zorunludur."),
  contentHtml: z.string().min(1, "İçerik zorunludur."),
  coverImageUrl: z.string().nullable(),
  gradient: z.string().min(1),
  tag: z.string().min(1, "Etiket zorunludur."),
  author: z.string().min(1),
  readMinutes: z.number().int().min(1),
  publishedAt: z.string().min(1, "Yayın tarihi zorunludur."),
  isPublished: z.boolean(),
  metaTitle: z.string().nullable(),
  metaDescription: z.string().nullable(),
});
type FormValues = z.infer<typeof schema>;

function toDateInput(iso: string) {
  return iso ? iso.slice(0, 10) : new Date().toISOString().slice(0, 10);
}

const emptyValues: FormValues = {
  title: "",
  slug: "",
  excerpt: "",
  contentHtml: "<p></p>",
  coverImageUrl: null,
  gradient: "from-brand-navy to-brand-navy-light",
  tag: "",
  author: "Editör Ekibi",
  readMinutes: 5,
  publishedAt: new Date().toISOString().slice(0, 10),
  isPublished: true,
  metaTitle: null,
  metaDescription: null,
};

export default function BlogPage() {
  const { data, isLoading } = blogPostHooks.useList();
  const createMutation = blogPostHooks.useCreate();
  const updateMutation = blogPostHooks.useUpdate();
  const deleteMutation = blogPostHooks.useDelete();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<BlogPost | null>(null);

  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: emptyValues });

  function openCreate() {
    setEditing(null);
    form.reset(emptyValues);
    setOpen(true);
  }

  function openEdit(post: BlogPost) {
    setEditing(post);
    form.reset({ ...post, publishedAt: toDateInput(post.publishedAt) });
    setOpen(true);
  }

  async function onSubmit(values: FormValues) {
    try {
      const payload = { ...values, publishedAt: new Date(values.publishedAt).toISOString() };
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, input: payload });
        toast.success("Yazı güncellendi.");
      } else {
        await createMutation.mutateAsync(payload);
        toast.success("Yazı oluşturuldu.");
      }
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }

  async function onDelete(id: number) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Yazı silindi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Silme işlemi başarısız oldu.");
    }
  }

  const columns: ColumnDef<BlogPost, unknown>[] = [
    { accessorKey: "title", header: "Başlık" },
    { accessorKey: "tag", header: "Etiket" },
    {
      accessorKey: "publishedAt",
      header: "Tarih",
      cell: ({ row }) => new Date(row.original.publishedAt).toLocaleDateString("tr-TR"),
    },
    {
      accessorKey: "isPublished",
      header: "Durum",
      cell: ({ row }) => (
        <Badge variant={row.original.isPublished ? "default" : "secondary"}>
          {row.original.isPublished ? "Yayında" : "Taslak"}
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
          <ConfirmDeleteButton itemLabel={row.original.title} onConfirm={() => onDelete(row.original.id)} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        icon={Newspaper}
        title="Blog Yazıları"
        description="Blog & Haberler sayfasındaki içerikleri yönetin."
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Yeni Yazı
          </Button>
        }
      />

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="title" searchPlaceholder="Yazı ara..." />
      )}

      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Yazıyı Düzenle" : "Yeni Yazı"}
        onSubmit={form.handleSubmit(onSubmit)}
        submitting={createMutation.isPending || updateMutation.isPending}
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
              name="slug"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Slug</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="excerpt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Özet</FormLabel>
                  <FormControl>
                    <Textarea rows={2} {...field} />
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
            <FormField
              control={form.control}
              name="coverImageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kapak Görseli (opsiyonel)</FormLabel>
                  <FormControl>
                    <ImageUploadField value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tag"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Etiket</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Bakım" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="gradient"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Gradient</FormLabel>
                  <FormControl>
                    <GradientPickerField value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="author"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Yazar</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="readMinutes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Okuma Süresi (dk)</FormLabel>
                    <FormControl>
                      <Input type="number" value={field.value} onChange={(e) => field.onChange(e.target.valueAsNumber)} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="publishedAt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Yayın Tarihi</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="isPublished"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                  <FormLabel className="mb-0">Yayında</FormLabel>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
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
                        placeholder="Boş bırakılırsa yazı başlığı kullanılır."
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
                        placeholder="Boş bırakılırsa özet kullanılır."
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
