"use client";

import { useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Copy, Loader2, Upload, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { api, ApiError, mediaUrl } from "@/lib/api-client";
import type { MediaAsset } from "@/lib/types";

export default function MedyaPage() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery<MediaAsset[]>({
    queryKey: ["media"],
    queryFn: () => api.get<MediaAsset[]>("/api/media"),
  });

  const uploadMutation = useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      return api.post<MediaAsset>("/api/media/upload", formData, { isFormData: true });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["media"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.post<void>(`/api/media/${id}/delete`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["media"] }),
  });

  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    for (const file of Array.from(files)) {
      try {
        await uploadMutation.mutateAsync(file);
      } catch (err) {
        toast.error(err instanceof ApiError ? err.message : `${file.name} yüklenemedi.`);
      }
    }
  }

  function copyUrl(url: string) {
    navigator.clipboard.writeText(mediaUrl(url));
    toast.success("Görsel URL'si kopyalandı.");
  }

  async function onDelete(id: number) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Görsel silindi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Silme işlemi başarısız oldu.");
    }
  }

  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Medya Kütüphanesi" description="Ürün, blog ve sayfa görsellerini yönetin." icon={ImageIcon} />

      <Card
        className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed p-10 text-center transition-colors ${
          dragOver ? "border-foreground bg-muted/50" : "border-border"
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
      >
        <Upload className="h-8 w-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Görselleri buraya sürükleyin veya seçmek için tıklayın</p>
        <p className="text-xs text-muted-foreground">jpg, png, webp, gif, svg — maksimum 10MB</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <Button variant="outline" onClick={() => inputRef.current?.click()} disabled={uploadMutation.isPending}>
          {uploadMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
          Dosya Seç
        </Button>
      </Card>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {data?.map((asset) => (
            <Card key={asset.id} className="group relative overflow-hidden p-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mediaUrl(asset.url)}
                alt={asset.fileName}
                className="h-32 w-full object-cover"
              />
              <div className="flex items-center justify-between gap-1 p-2">
                <span className="truncate text-xs text-muted-foreground" title={asset.fileName}>
                  {asset.fileName}
                </span>
                <div className="flex shrink-0 gap-0.5">
                  <Button variant="ghost" size="icon-sm" onClick={() => copyUrl(asset.url)}>
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                  <ConfirmDeleteButton itemLabel={asset.fileName} onConfirm={() => onDelete(asset.id)} />
                </div>
              </div>
            </Card>
          ))}
          {data?.length === 0 && (
            <p className="col-span-full text-sm text-muted-foreground">Henüz görsel yüklenmedi.</p>
          )}
        </div>
      )}
    </div>
  );
}
