"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, Pencil, Tags } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { DataTable } from "@/components/data-table";
import { EntityFormSheet } from "@/components/entity-form-sheet";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { LinesInput } from "@/components/lines-input";
import { IconPickerField } from "@/components/icon-picker-field";
import { ImageUploadField } from "@/components/image-upload-field";
import { GradientPickerField } from "@/components/gradient-picker-field";
import { productCategoryHooks } from "@/hooks/use-entities";
import type { ProductCategory } from "@/lib/types";
import { ApiError } from "@/lib/api-client";

const schema = z.object({
  name: z.string().min(1, "Ad zorunludur."),
  slug: z.string().min(1, "Slug zorunludur.").regex(/^[a-z0-9-]+$/, "Sadece küçük harf, rakam ve tire kullanın."),
  description: z.string().min(1, "Açıklama zorunludur."),
  icon: z.string().min(1, "İkon adı zorunludur (örn: Car)."),
  gradient: z.string().min(1, "Gradient zorunludur."),
  imageUrl: z.string().nullable(),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
  metaTitle: z.string().nullable(),
  metaDescription: z.string().nullable(),
  features: z.array(z.string()),
  parentCategoryId: z.number().nullable(),
});

type FormValues = z.infer<typeof schema>;

const emptyValues: FormValues = {
  name: "",
  slug: "",
  description: "",
  icon: "Car",
  gradient: "from-blue-500 to-cyan-400",
  imageUrl: null,
  sortOrder: 0,
  isActive: true,
  metaTitle: null,
  metaDescription: null,
  features: [],
  parentCategoryId: null,
};

export default function KategorilerPage() {
  const { data, isLoading } = productCategoryHooks.useList();
  const createMutation = productCategoryHooks.useCreate();
  const updateMutation = productCategoryHooks.useUpdate();
  const deleteMutation = productCategoryHooks.useDelete();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ProductCategory | null>(null);

  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: emptyValues });

  // Exclude the category being edited and its descendants, so it can't become its own ancestor.
  const excludedIds = new Set<number>();
  if (editing) {
    excludedIds.add(editing.id);
    let added = true;
    while (added) {
      added = false;
      for (const c of data ?? []) {
        if (c.parentCategoryId !== null && excludedIds.has(c.parentCategoryId) && !excludedIds.has(c.id)) {
          excludedIds.add(c.id);
          added = true;
        }
      }
    }
  }
  const parentOptions = (data ?? []).filter((c) => !excludedIds.has(c.id));

  function openCreate() {
    setEditing(null);
    form.reset(emptyValues);
    setOpen(true);
  }

  function openEdit(category: ProductCategory) {
    setEditing(category);
    form.reset({ ...category });
    setOpen(true);
  }

  async function onSubmit(values: FormValues) {
    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, input: values });
        toast.success("Kategori güncellendi.");
      } else {
        await createMutation.mutateAsync(values);
        toast.success("Kategori oluşturuldu.");
      }
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }

  async function onDelete(id: number) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Kategori silindi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Silme işlemi başarısız oldu.");
    }
  }

  const columns: ColumnDef<ProductCategory, unknown>[] = [
    { accessorKey: "sortOrder", header: "Sıra", size: 60 },
    {
      accessorKey: "name",
      header: "Ad",
      cell: ({ row }) => (
        <span className={row.original.parentCategoryId ? "pl-4 text-muted-foreground" : "font-medium"}>
          {row.original.parentCategoryId ? "↳ " : ""}
          {row.original.name}
        </span>
      ),
    },
    { accessorKey: "slug", header: "Slug" },
    {
      accessorKey: "parentCategoryName",
      header: "Üst Kategori",
      cell: ({ row }) => row.original.parentCategoryName ?? "—",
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
          <ConfirmDeleteButton itemLabel={row.original.name} onConfirm={() => onDelete(row.original.id)} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        icon={Tags}
        title="Ürün Kategorileri"
        description="Ürünler sayfasında listelenen kategori kartlarını yönetin."
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Yeni Kategori
          </Button>
        }
      />

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="name" searchPlaceholder="Kategori ara..." />
      )}

      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Kategoriyi Düzenle" : "Yeni Kategori"}
        onSubmit={form.handleSubmit(onSubmit)}
        submitting={createMutation.isPending || updateMutation.isPending}
      >
        <Form {...form}>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ad</FormLabel>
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
                  <FormLabel>Slug (URL)</FormLabel>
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
              name="parentCategoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Üst Kategori (opsiyonel)</FormLabel>
                  <Select
                    value={field.value ? String(field.value) : "none"}
                    onValueChange={(v) => field.onChange(v === "none" ? null : Number(v))}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Ana kategori (üst kategori yok)" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="none">Ana kategori (üst kategori yok)</SelectItem>
                      {parentOptions.map((c) => (
                        <SelectItem key={c.id} value={String(c.id)}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="icon"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>İkon</FormLabel>
                    <FormControl>
                      <IconPickerField value={field.value} onChange={field.onChange} />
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
            </div>
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Görsel (opsiyonel)</FormLabel>
                  <FormControl>
                    <ImageUploadField value={field.value} onChange={field.onChange} />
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
                  <FormLabel>Gradient (Arkaplan)</FormLabel>
                  <FormControl>
                    <GradientPickerField value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="features"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Öne çıkan özellikler (her satıra bir tane)</FormLabel>
                  <FormControl>
                    <LinesInput value={field.value} onChange={field.onChange} placeholder={"Uzun Ömür\nYüksek Marş Basma"} />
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
                        placeholder="Boş bırakılırsa kategori adı kullanılır."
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
                        placeholder="Boş bırakılırsa kategori açıklaması kullanılır."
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
