"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, Pencil, Boxes } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { DataTable } from "@/components/data-table";
import { EntityFormSheet } from "@/components/entity-form-sheet";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { LinesInput } from "@/components/lines-input";
import { ImageUploadField } from "@/components/image-upload-field";
import { ColorPickerField } from "@/components/color-picker-field";
import { productHooks, productCategoryHooks } from "@/hooks/use-entities";
import type { Product } from "@/lib/types";
import { ApiError } from "@/lib/api-client";

const schema = z.object({
  productCategoryId: z.number().int().min(1, "Kategori seçin."),
  name: z.string().min(1, "Ad zorunludur."),
  slug: z.string(),
  brand: z.string().min(1, "Marka zorunludur."),
  capacity: z.string().min(1, "Kapasite zorunludur."),
  cca: z.string().nullable(),
  imageUrl: z.string().nullable(),
  textColor: z.string().nullable(),
  isPopular: z.boolean(),
  description: z.string(),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
  metaTitle: z.string().nullable(),
  metaDescription: z.string().nullable(),
  features: z.array(z.string()),
  benefits: z.array(z.string()),
});
type FormValues = z.infer<typeof schema>;

const emptyValues: FormValues = {
  productCategoryId: 0,
  name: "",
  slug: "",
  brand: "",
  capacity: "12V 60Ah",
  cca: "",
  imageUrl: null,
  textColor: null,
  isPopular: false,
  description: "",
  sortOrder: 0,
  isActive: true,
  metaTitle: null,
  metaDescription: null,
  features: [],
  benefits: [],
};

export default function UrunlerPage() {
  const { data, isLoading } = productHooks.useList();
  const { data: categories } = productCategoryHooks.useList();
  const createMutation = productHooks.useCreate();
  const updateMutation = productHooks.useUpdate();
  const deleteMutation = productHooks.useDelete();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: emptyValues });

  const categoryMap = useMemo(() => {
    const map = new Map<number, string>();
    categories?.forEach((c) => map.set(c.id, c.name));
    return map;
  }, [categories]);

  function openCreate() {
    setEditing(null);
    form.reset({ ...emptyValues, productCategoryId: categories?.[0]?.id ?? 0 });
    setOpen(true);
  }

  function openEdit(product: Product) {
    setEditing(product);
    form.reset({ ...product });
    setOpen(true);
  }

  async function onSubmit(values: FormValues) {
    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, input: values });
        toast.success("Ürün güncellendi.");
      } else {
        await createMutation.mutateAsync(values);
        toast.success("Ürün oluşturuldu.");
      }
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }

  async function onDelete(id: number) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Ürün silindi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Silme işlemi başarısız oldu.");
    }
  }

  const columns: ColumnDef<Product, unknown>[] = [
    { accessorKey: "name", header: "Ad" },
    { accessorKey: "brand", header: "Marka" },
    {
      accessorKey: "productCategoryId",
      header: "Kategori",
      cell: ({ row }) => categoryMap.get(row.original.productCategoryId) ?? "-",
    },
    { accessorKey: "capacity", header: "Kapasite" },
    {
      id: "flags",
      header: "Durum",
      cell: ({ row }) => (
        <div className="flex gap-1">
          {row.original.isPopular && <Badge variant="secondary">Popüler</Badge>}
          <Badge variant={row.original.isActive ? "default" : "secondary"}>
            {row.original.isActive ? "Aktif" : "Pasif"}
          </Badge>
        </div>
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
        icon={Boxes}
        title="Ürünler"
        description="Tüm akü kategorilerindeki ürünleri yönetin."
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Yeni Ürün
          </Button>
        }
      />

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="name" searchPlaceholder="Ürün ara..." />
      )}

      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Ürünü Düzenle" : "Yeni Ürün"}
        onSubmit={form.handleSubmit(onSubmit)}
        submitting={createMutation.isPending || updateMutation.isPending}
      >
        <Form {...form}>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="productCategoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kategori</FormLabel>
                  <Select value={String(field.value)} onValueChange={(v) => field.onChange(Number(v))}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Kategori seçin" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories?.map((c) => (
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
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ürün Adı</FormLabel>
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
                  <FormLabel>Slug (opsiyonel)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Boş bırakılırsa üründen otomatik oluşturulur" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="brand"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Marka</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="capacity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kapasite</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="12V 60Ah" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cca"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CCA (opsiyonel)</FormLabel>
                    <FormControl>
                      <Input value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value || null)} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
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
              name="textColor"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Yazı Rengi (opsiyonel)</FormLabel>
                  <FormControl>
                    <ColorPickerField value={field.value} onChange={field.onChange} />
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
                  <FormLabel>Ürün Özellikleri (her satıra bir tane)</FormLabel>
                  <FormControl>
                    <LinesInput value={field.value} onChange={field.onChange} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="benefits"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Faydalar (her satıra bir tane)</FormLabel>
                  <FormControl>
                    <LinesInput value={field.value} onChange={field.onChange} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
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
              name="isPopular"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                  <FormLabel className="mb-0">Popüler Ürün</FormLabel>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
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
                        placeholder="Boş bırakılırsa ürün adı kullanılır."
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
                        placeholder="Boş bırakılırsa ürün açıklaması kullanılır."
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
