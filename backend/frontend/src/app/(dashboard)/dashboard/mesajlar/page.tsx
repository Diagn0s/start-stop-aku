"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Eye, Mail } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { DataTable } from "@/components/data-table";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { api, ApiError } from "@/lib/api-client";
import type { ContactMessage } from "@/lib/types";

export default function MesajlarPage() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery<ContactMessage[]>({
    queryKey: ["contact-messages"],
    queryFn: () => api.get<ContactMessage[]>("/api/contact-messages"),
  });

  const markReadMutation = useMutation({
    mutationFn: ({ id, isRead }: { id: number; isRead: boolean }) =>
      api.patch<void>(`/api/contact-messages/${id}/read?isRead=${isRead}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["contact-messages"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.post<void>(`/api/contact-messages/${id}/delete`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["contact-messages"] }),
  });

  const [viewing, setViewing] = useState<ContactMessage | null>(null);

  async function openView(message: ContactMessage) {
    setViewing(message);
    if (!message.isRead) {
      try {
        await markReadMutation.mutateAsync({ id: message.id, isRead: true });
      } catch {
        // non-critical
      }
    }
  }

  async function onDelete(id: number) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Mesaj silindi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Silme işlemi başarısız oldu.");
    }
  }

  const columns: ColumnDef<ContactMessage, unknown>[] = [
    {
      accessorKey: "isRead",
      header: "",
      size: 20,
      cell: ({ row }) => (!row.original.isRead ? <span className="block h-2 w-2 rounded-full bg-blue-500" /> : null),
    },
    { accessorKey: "name", header: "Ad Soyad" },
    { accessorKey: "subject", header: "Konu" },
    { accessorKey: "phone", header: "Telefon" },
    {
      accessorKey: "createdAt",
      header: "Tarih",
      cell: ({ row }) => new Date(row.original.createdAt).toLocaleString("tr-TR"),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="icon-sm" onClick={() => openView(row.original)}>
            <Eye className="h-4 w-4" />
          </Button>
          <ConfirmDeleteButton itemLabel={row.original.name} onConfirm={() => onDelete(row.original.id)} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <DashboardPageHeader title="İletişim Mesajları" description="Web sitesindeki iletişim formundan gelen mesajlar." icon={Mail} />

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="name" searchPlaceholder="Mesaj ara..." />
      )}

      <Dialog open={Boolean(viewing)} onOpenChange={(o) => !o && setViewing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewing?.subject || "Mesaj"}</DialogTitle>
            <DialogDescription>
              {viewing?.name} — {viewing && new Date(viewing.createdAt).toLocaleString("tr-TR")}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-sm">
            <div className="flex gap-2">
              <Badge variant="secondary">Telefon</Badge>
              <span>{viewing?.phone || "—"}</span>
            </div>
            <div className="flex gap-2">
              <Badge variant="secondary">E-posta</Badge>
              <span>{viewing?.email || "—"}</span>
            </div>
            <p className="whitespace-pre-wrap rounded-lg border bg-muted/40 p-3">{viewing?.message}</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
