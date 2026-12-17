"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, Pencil, Wrench } from "lucide-react";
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
import { serviceHooks } from "@/hooks/use-entities";
import type { Service, ServiceSection } from "@/lib/types";
import { ApiError } from "@/lib/api-client";

const schema = z.object({
  icon: z.string().min(1, "İkon adı zorunludur."),
  title: z.string().min(1, "Başlık zorunludur."),
  description: z.string().min(1, "Açıklama zorunludur."),
  gradient: z.string().min(1),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
});
type FormValues = z.infer<typeof schema>;

function makeEmpty(): FormValues {
  return { icon: "Wrench", title: "", description: "", gradient: "from-blue-500 to-cyan-400", sortOrder: 0, isActive: true };
}

function ServicesTab({ section }: { section: ServiceSection }) {
  const { data, isLoading } = serviceHooks.useList(`&section=${section}`);
  const createMutation = serviceHooks.useCreate();
  const updateMutation = serviceHooks.useUpdate();
  const deleteMutation = serviceHooks.useDelete();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: makeEmpty() });

  function openCreate() {
    setEditing(null);
    form.reset(makeEmpty());
    setOpen(true);
  }
  function openEdit(item: Service) {
    setEditing(item);
    form.reset({ ...item });
    setOpen(true);
  }
  async function onSubmit(values: FormValues) {
    try {
      const payload = { ...values, section };
      if (editing) {
        await updateMutation.mutateAsync({ id: editing.id, input: payload });
      } else {
        await createMutation.mutateAsync(payload);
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

  const columns: ColumnDef<Service, unknown>[] = useMemo(
    () => [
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
      // eslint-disable-next-line react-hooks/exhaustive-deps
    ],
    []
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Yeni Hizmet
        </Button>
      </div>
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="title" searchPlaceholder="Hizmet ara..." />
      )}
      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Hizmeti Düzenle" : "Yeni Hizmet"}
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
                    <Textarea rows={4} {...field} />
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

export default function HizmetlerPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        icon={Wrench}
        title="Hizmetler"
        description="Ana sayfa 'Neler Yapıyoruz' bölümünü ve Hizmetlerimiz sayfasını yönetin."
      />
      <Tabs defaultValue="Home">
        <TabsList>
          <TabsTrigger value="Home">Ana Sayfa</TabsTrigger>
          <TabsTrigger value="ServicesPage">Hizmetlerimiz Sayfası</TabsTrigger>
        </TabsList>
        <TabsContent value="Home" className="mt-4">
          <ServicesTab section="Home" />
        </TabsContent>
        <TabsContent value="ServicesPage" className="mt-4">
          <ServicesTab section="ServicesPage" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
