"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, Pencil, GalleryHorizontal } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { DataTable } from "@/components/data-table";
import { EntityFormSheet } from "@/components/entity-form-sheet";
import { ImageUploadField } from "@/components/image-upload-field";
import { GradientPickerField } from "@/components/gradient-picker-field";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { heroSlideHooks } from "@/hooks/use-entities";
import type { HeroSlide } from "@/lib/types";
import { ApiError } from "@/lib/api-client";

const schema = z.object({
  title: z.string().min(1, "Başlık zorunludur."),
  subtitle: z.string(),
  description: z.string(),
  gradient: z.string().min(1),
  imageUrl: z.string().min(1, "Görsel URL zorunludur."),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

const emptyValues: FormValues = {
  title: "",
  subtitle: "",
  description: "",
  gradient: "from-brand-navy via-brand-navy/90 to-brand-navy/80",
  imageUrl: "",
  sortOrder: 0,
  isActive: true,
};

export default function HeroSlaytlarPage() {
  const { data, isLoading } = heroSlideHooks.useList();
  const createMutation = heroSlideHooks.useCreate();
  const updateMutation = heroSlideHooks.useUpdate();
  const deleteMutation = heroSlideHooks.useDelete();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<HeroSlide | null>(null);

  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: emptyValues });

  function openCreate() {
    setEditing(null);
    form.reset(emptyValues);
    setOpen(true);
  }

  function openEdit(slide: HeroSlide) {
    setEditing(slide);
    form.reset({ ...slide });
    setOpen(true);
  }

  async function onSubmit(values: FormValues) {
    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, input: values });
        toast.success("Slayt güncellendi.");
      } else {
        await createMutation.mutateAsync(values);
        toast.success("Slayt oluşturuldu.");
      }
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }

  async function onDelete(id: number) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Slayt silindi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Silme işlemi başarısız oldu.");
    }
  }

  const columns: ColumnDef<HeroSlide, unknown>[] = [
    { accessorKey: "sortOrder", header: "Sıra", size: 60 },
    { accessorKey: "title", header: "Başlık" },
    { accessorKey: "subtitle", header: "Alt Başlık" },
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
          <ConfirmDeleteButton itemLabel={row.original.title} onConfirm={() => onDelete(row.original.id)} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        icon={GalleryHorizontal}
        title="Hero Slaytları"
        description="Ana sayfa üst banner (hero) döngüsündeki slaytları yönetin."
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Yeni Slayt
          </Button>
        }
      />

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="title" searchPlaceholder="Slayt ara..." />
      )}

      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Slaytı Düzenle" : "Yeni Slayt"}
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
                    <Textarea rows={2} {...field} />
                  </FormControl>
                  <FormDescription>Satır sonu için \n kullanabilirsiniz.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="subtitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Üst Etiket</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Açıklama</FormLabel>
                  <FormControl>
                    <Textarea rows={3} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Arkaplan Görseli</FormLabel>
                  <FormControl>
                    <ImageUploadField value={field.value} onChange={(url) => field.onChange(url ?? "")} />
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
                  <FormLabel>Gradient (Arkaplan Katmanı)</FormLabel>
                  <FormControl>
                    <GradientPickerField value={field.value} onChange={field.onChange} />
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
                  <FormLabel className="mb-0">Sitede Aktif</FormLabel>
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
