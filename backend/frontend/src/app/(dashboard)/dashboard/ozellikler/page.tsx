"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, Pencil, Sparkles } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { DataTable } from "@/components/data-table";
import { EntityFormSheet } from "@/components/entity-form-sheet";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { IconPickerField } from "@/components/icon-picker-field";
import { GradientPickerField } from "@/components/gradient-picker-field";
import { featureHooks, companyValueHooks } from "@/hooks/use-entities";
import type { Feature, CompanyValue } from "@/lib/types";
import { ApiError } from "@/lib/api-client";

const featureSchema = z.object({
  icon: z.string().min(1, "İkon adı zorunludur."),
  title: z.string().min(1, "Başlık zorunludur."),
  description: z.string().min(1, "Açıklama zorunludur."),
  gradient: z.string().min(1),
  glowColor: z.string().min(1),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
});
type FeatureFormValues = z.infer<typeof featureSchema>;
const emptyFeature: FeatureFormValues = {
  icon: "Battery",
  title: "",
  description: "",
  gradient: "from-blue-500 to-cyan-400",
  glowColor: "rgba(59, 130, 246, 0.3)",
  sortOrder: 0,
  isActive: true,
};

function FeaturesTab() {
  const { data, isLoading } = featureHooks.useList();
  const createMutation = featureHooks.useCreate();
  const updateMutation = featureHooks.useUpdate();
  const deleteMutation = featureHooks.useDelete();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Feature | null>(null);
  const form = useForm<FeatureFormValues>({ resolver: zodResolver(featureSchema), defaultValues: emptyFeature });

  function openCreate() {
    setEditing(null);
    form.reset(emptyFeature);
    setOpen(true);
  }
  function openEdit(item: Feature) {
    setEditing(item);
    form.reset({ ...item });
    setOpen(true);
  }
  async function onSubmit(values: FeatureFormValues) {
    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, input: values });
      } else {
        await createMutation.mutateAsync(values);
      }
      toast.success("Kaydedildi.");
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }
  async function onDelete(id: number) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Silindi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Silme işlemi başarısız oldu.");
    }
  }

  const columns: ColumnDef<Feature, unknown>[] = [
    { accessorKey: "sortOrder", header: "Sıra", size: 60 },
    { accessorKey: "title", header: "Başlık" },
    { accessorKey: "icon", header: "İkon" },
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
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Yeni Özellik
        </Button>
      </div>
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="title" searchPlaceholder="Özellik ara..." />
      )}
      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Özelliği Düzenle" : "Yeni Özellik"}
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
            <FormField
              control={form.control}
              name="glowColor"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Glow Rengi (rgba)</FormLabel>
                  <FormControl>
                    <Input {...field} />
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

const valueSchema = z.object({
  icon: z.string().min(1, "İkon adı zorunludur."),
  title: z.string().min(1, "Başlık zorunludur."),
  description: z.string().min(1, "Açıklama zorunludur."),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
});
type ValueFormValues = z.infer<typeof valueSchema>;
const emptyValue: ValueFormValues = { icon: "Shield", title: "", description: "", sortOrder: 0, isActive: true };

function CompanyValuesTab() {
  const { data, isLoading } = companyValueHooks.useList();
  const createMutation = companyValueHooks.useCreate();
  const updateMutation = companyValueHooks.useUpdate();
  const deleteMutation = companyValueHooks.useDelete();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CompanyValue | null>(null);
  const form = useForm<ValueFormValues>({ resolver: zodResolver(valueSchema), defaultValues: emptyValue });

  function openCreate() {
    setEditing(null);
    form.reset(emptyValue);
    setOpen(true);
  }
  function openEdit(item: CompanyValue) {
    setEditing(item);
    form.reset({ ...item });
    setOpen(true);
  }
  async function onSubmit(values: ValueFormValues) {
    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, input: values });
      } else {
        await createMutation.mutateAsync(values);
      }
      toast.success("Kaydedildi.");
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }
  async function onDelete(id: number) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Silindi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Silme işlemi başarısız oldu.");
    }
  }

  const columns: ColumnDef<CompanyValue, unknown>[] = [
    { accessorKey: "sortOrder", header: "Sıra", size: 60 },
    { accessorKey: "title", header: "Başlık" },
    { accessorKey: "icon", header: "İkon" },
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
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Yeni Değer
        </Button>
      </div>
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="title" searchPlaceholder="Değer ara..." />
      )}
      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Değeri Düzenle" : "Yeni Değer"}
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
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Açıklama</FormLabel>
                  <FormControl>
                    <Textarea rows={2} {...field} />
                  </FormControl>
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

export default function OzelliklerPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        icon={Sparkles}
        title="Özellikler"
        description="Ana sayfa 'Farkımızı Keşfedin' bölümü ve Kurumsal sayfa 'Neden Biz' değerlerini yönetin."
      />
      <Tabs defaultValue="features">
        <TabsList>
          <TabsTrigger value="features">Ana Sayfa Özellikleri</TabsTrigger>
          <TabsTrigger value="values">Kurumsal Değerler</TabsTrigger>
        </TabsList>
        <TabsContent value="features" className="mt-4">
          <FeaturesTab />
        </TabsContent>
        <TabsContent value="values" className="mt-4">
          <CompanyValuesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
