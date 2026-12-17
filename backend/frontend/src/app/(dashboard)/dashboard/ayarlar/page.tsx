"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Plus, Pencil, Settings, Map, Bot, ExternalLink } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { DataTable } from "@/components/data-table";
import { EntityFormSheet } from "@/components/entity-form-sheet";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { IconPickerField } from "@/components/icon-picker-field";
import { ImageUploadField } from "@/components/image-upload-field";
import { socialLinkHooks, customScriptHooks } from "@/hooks/use-entities";
import { useChangePassword } from "@/hooks/use-auth";
import { api, ApiError } from "@/lib/api-client";
import type { SiteSettingsAdmin, SocialLink, CustomScript } from "@/lib/types";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function useSiteSettingsAdmin() {
  return useQuery<SiteSettingsAdmin>({
    queryKey: ["site-settings-admin"],
    queryFn: () => api.get<SiteSettingsAdmin>("/api/site-settings/admin"),
  });
}

function useUpdateSiteSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: SiteSettingsAdmin) => api.post<SiteSettingsAdmin>("/api/site-settings", input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["site-settings-admin"] }),
  });
}

const settingsSchema = z.object({
  phone: z.string(),
  whatsApp: z.string(),
  email: z.string(),
  address: z.string(),
  metaTitle: z.string(),
  metaDescription: z.string(),
  metaKeywords: z.string(),
  googleMapsEmbedUrl: z.string().nullable(),
});
type SettingsFormValues = z.infer<typeof settingsSchema>;

function GeneralSettingsTab() {
  const { data, isLoading } = useSiteSettingsAdmin();
  const updateMutation = useUpdateSiteSettings();

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      phone: "",
      whatsApp: "",
      email: "",
      address: "",
      metaTitle: "",
      metaDescription: "",
      metaKeywords: "",
      googleMapsEmbedUrl: null,
    },
  });

  useEffect(() => {
    if (data) form.reset(data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  async function onSubmit(values: SettingsFormValues) {
    if (!data) return;
    try {
      await updateMutation.mutateAsync({ ...data, ...values });
      toast.success("Site ayarları güncellendi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }

  if (isLoading) return <p className="text-sm text-muted-foreground">Yükleniyor...</p>;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>İletişim Bilgileri</CardTitle>
            <CardDescription>Sitede ve footer&apos;da görünen iletişim bilgileri.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Telefon</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="whatsApp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>WhatsApp</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-posta</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Adres</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SEO</CardTitle>
            <CardDescription>Arama motorlarında görünecek başlık ve açıklama.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="metaTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meta Başlık</FormLabel>
                  <FormControl>
                    <Input {...field} />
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
                  <FormLabel>Meta Açıklama</FormLabel>
                  <FormControl>
                    <Textarea rows={3} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="metaKeywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Anahtar Kelimeler (virgülle ayırın)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Google Haritalar</CardTitle>
            <CardDescription>İletişim sayfasındaki harita için Google Maps yerleştirme (embed) bağlantısı.</CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="googleMapsEmbedUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Google Maps Embed URL</FormLabel>
                  <FormControl>
                    <Input
                      value={field.value ?? ""}
                      onChange={(e) => field.onChange(e.target.value || null)}
                      placeholder="https://www.google.com/maps/embed?pb=..."
                    />
                  </FormControl>
                  <FormDescription>
                    Google Haritalar&apos;da konumunuzu açın → Paylaş → Harita Yerleştir → &quot;src&quot; içindeki
                    bağlantıyı buraya yapıştırın.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sitemap &amp; Robots</CardTitle>
            <CardDescription>
              Sitemap.xml ve robots.txt, sitedeki güncel kategori/ürün/blog verisinden anlık olarak
              oluşturulur. Butona basıldığında en güncel hali yeni sekmede açılır. Robots.txt; Google
              ile birlikte GPTBot, ClaudeBot, PerplexityBot gibi yapay zeka botlarına da içerikleri
              okuma izni verir.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                window.open(`${SITE_URL}/sitemap.xml`, "_blank", "noopener,noreferrer");
                toast.success("Sitemap.xml güncel veriyle oluşturuldu.");
              }}
            >
              <Map className="h-4 w-4" />
              Sitemap.xml Oluştur
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                window.open(`${SITE_URL}/robots.txt`, "_blank", "noopener,noreferrer");
                toast.success("Robots.txt güncel veriyle oluşturuldu.");
              }}
            >
              <Bot className="h-4 w-4" />
              Robots.txt Oluştur
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>

        <Button type="submit" disabled={updateMutation.isPending}>
          {updateMutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          Kaydet
        </Button>
      </form>
    </Form>
  );
}

const contentSchema = z.object({
  experienceYearsLabel: z.string(),
  customerCountLabel: z.string(),
  workingHoursLabel: z.string(),
  aboutText: z.string(),
  vision: z.string(),
  mission: z.string(),
  aboutSectionTitle: z.string().min(1, "Başlık zorunludur."),
  aboutSectionImageUrl: z.string().nullable(),
  featuresSectionTitle: z.string().min(1, "Başlık zorunludur."),
  featuresSectionDescription: z.string(),
  ctaTitle: z.string().min(1, "Başlık zorunludur."),
  ctaDescription: z.string(),
});
type ContentFormValues = z.infer<typeof contentSchema>;

function ContentSettingsTab() {
  const { data, isLoading } = useSiteSettingsAdmin();
  const updateMutation = useUpdateSiteSettings();

  const form = useForm<ContentFormValues>({
    resolver: zodResolver(contentSchema),
    defaultValues: {
      experienceYearsLabel: "",
      customerCountLabel: "",
      workingHoursLabel: "",
      aboutText: "",
      vision: "",
      mission: "",
      aboutSectionTitle: "",
      aboutSectionImageUrl: null,
      featuresSectionTitle: "",
      featuresSectionDescription: "",
      ctaTitle: "",
      ctaDescription: "",
    },
  });

  useEffect(() => {
    if (data) form.reset(data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  async function onSubmit(values: ContentFormValues) {
    if (!data) return;
    try {
      await updateMutation.mutateAsync({ ...data, ...values });
      toast.success("İçerik ayarları güncellendi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }

  if (isLoading) return <p className="text-sm text-muted-foreground">Yükleniyor...</p>;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Kurumsal İçerik</CardTitle>
            <CardDescription>Ana sayfa ve Kurumsal sayfada gösterilen istatistik ve metinler.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="experienceYearsLabel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deneyim Yılı</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="15+" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="customerCountLabel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Müşteri Sayısı</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="10K+" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="workingHoursLabel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Çalışma Saati</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="7/24" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="aboutText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hakkımızda Metni</FormLabel>
                  <FormControl>
                    <Textarea rows={5} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="vision"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vizyon</FormLabel>
                    <FormControl>
                      <Textarea rows={4} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mission"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Misyon</FormLabel>
                    <FormControl>
                      <Textarea rows={4} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hakkımızda Bölümü</CardTitle>
            <CardDescription>Kurumsal sayfadaki &quot;Hikayemiz&quot; bölümünün başlığı ve görseli.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="aboutSectionTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Başlık</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Yola Çıkmanın Güvencesi" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="aboutSectionImageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Görsel</FormLabel>
                  <FormControl>
                    <ImageUploadField value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Farkımızı Keşfedin Bölümü</CardTitle>
            <CardDescription>Ana sayfada özellik kartlarının üstündeki başlık ve açıklama.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="featuresSectionTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Başlık</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Farkımızı Keşfedin" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="featuresSectionDescription"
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
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alt CTA Bölümü</CardTitle>
            <CardDescription>Ürün detay sayfası altındaki &quot;bize ulaşın&quot; çağrı bölümü.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="ctaTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Başlık</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Profesyonel Çözüm Ortağınız" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="ctaDescription"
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
          </CardContent>
        </Card>

        <Button type="submit" disabled={updateMutation.isPending}>
          {updateMutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          Kaydet
        </Button>
      </form>
    </Form>
  );
}

const emailSchema = z.object({
  smtpEnabled: z.boolean(),
  smtpHost: z.string().nullable(),
  smtpPort: z.number().nullable(),
  smtpUsername: z.string().nullable(),
  smtpPassword: z.string().nullable(),
  smtpUseSsl: z.boolean(),
  smtpSenderEmail: z.string().nullable(),
  smtpSenderName: z.string().nullable(),
  smtpRecipientEmail: z.string().nullable(),
});
type EmailFormValues = z.infer<typeof emailSchema>;

function EmailSettingsTab() {
  const { data, isLoading } = useSiteSettingsAdmin();
  const updateMutation = useUpdateSiteSettings();

  const form = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      smtpEnabled: false,
      smtpHost: null,
      smtpPort: 587,
      smtpUsername: null,
      smtpPassword: null,
      smtpUseSsl: true,
      smtpSenderEmail: null,
      smtpSenderName: null,
      smtpRecipientEmail: null,
    },
  });

  useEffect(() => {
    if (data) form.reset(data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  async function onSubmit(values: EmailFormValues) {
    if (!data) return;
    try {
      await updateMutation.mutateAsync({ ...data, ...values });
      toast.success("E-posta ayarları güncellendi.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "İşlem başarısız oldu.");
    }
  }

  if (isLoading) return <p className="text-sm text-muted-foreground">Yükleniyor...</p>;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>E-posta Bildirimleri</CardTitle>
            <CardDescription>
              İletişim formu doldurulduğunda belirttiğiniz adrese SMTP üzerinden bildirim e-postası gönderilir.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="smtpEnabled"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                  <FormLabel className="mb-0">E-posta Bildirimlerini Etkinleştir</FormLabel>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="smtpHost"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>SMTP Sunucu</FormLabel>
                    <FormControl>
                      <Input
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(e.target.value || null)}
                        placeholder="smtp.gmail.com"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="smtpPort"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Port</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(e.target.value === "" ? null : e.target.valueAsNumber)}
                        placeholder="587"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="smtpUsername"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kullanıcı Adı</FormLabel>
                    <FormControl>
                      <Input value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value || null)} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="smtpPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Şifre</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(e.target.value || null)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="smtpUseSsl"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                  <FormLabel className="mb-0">SSL/TLS Kullan</FormLabel>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="smtpSenderEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gönderen E-posta</FormLabel>
                    <FormControl>
                      <Input value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value || null)} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="smtpSenderName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gönderen Adı</FormLabel>
                    <FormControl>
                      <Input
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(e.target.value || null)}
                        placeholder="Start Stop Akü"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="smtpRecipientEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alıcı E-posta</FormLabel>
                  <FormControl>
                    <Input value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value || null)} />
                  </FormControl>
                  <FormDescription>İletişim formu mesajları bu adrese gönderilir.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Button type="submit" disabled={updateMutation.isPending}>
          {updateMutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          Kaydet
        </Button>
      </form>
    </Form>
  );
}

const socialSchema = z.object({
  platform: z.string().min(1, "Platform adı zorunludur."),
  url: z.string().min(1, "URL zorunludur."),
  icon: z.string().min(1, "İkon adı zorunludur."),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
});
type SocialFormValues = z.infer<typeof socialSchema>;
const emptySocial: SocialFormValues = { platform: "", url: "", icon: "Facebook", sortOrder: 0, isActive: true };

function SocialLinksTab() {
  const { data, isLoading } = socialLinkHooks.useList();
  const createMutation = socialLinkHooks.useCreate();
  const updateMutation = socialLinkHooks.useUpdate();
  const deleteMutation = socialLinkHooks.useDelete();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<SocialLink | null>(null);
  const form = useForm<SocialFormValues>({ resolver: zodResolver(socialSchema), defaultValues: emptySocial });

  function openCreate() {
    setEditing(null);
    form.reset(emptySocial);
    setOpen(true);
  }
  function openEdit(item: SocialLink) {
    setEditing(item);
    form.reset({ ...item });
    setOpen(true);
  }
  async function onSubmit(values: SocialFormValues) {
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

  const columns: ColumnDef<SocialLink, unknown>[] = [
    { accessorKey: "platform", header: "Platform" },
    { accessorKey: "url", header: "URL" },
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
          <ConfirmDeleteButton itemLabel={row.original.platform} onConfirm={() => onDelete(row.original.id)} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Yeni Sosyal Medya
        </Button>
      </div>
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="platform" searchPlaceholder="Platform ara..." />
      )}
      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Bağlantıyı Düzenle" : "Yeni Sosyal Medya Bağlantısı"}
        onSubmit={form.handleSubmit(onSubmit)}
        submitting={createMutation.isPending || updateMutation.isPending}
      >
        <Form {...form}>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="platform"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Platform</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Instagram" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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

const scriptSchema = z.object({
  name: z.string().min(1, "İsim zorunludur."),
  code: z.string().min(1, "Kod zorunludur."),
  placement: z.enum(["Head", "Body"]),
  sortOrder: z.number().int(),
  isActive: z.boolean(),
});
type ScriptFormValues = z.infer<typeof scriptSchema>;
const emptyScript: ScriptFormValues = { name: "", code: "", placement: "Head", sortOrder: 0, isActive: true };

function CustomScriptsTab() {
  const { data, isLoading } = customScriptHooks.useList();
  const createMutation = customScriptHooks.useCreate();
  const updateMutation = customScriptHooks.useUpdate();
  const deleteMutation = customScriptHooks.useDelete();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CustomScript | null>(null);
  const form = useForm<ScriptFormValues>({ resolver: zodResolver(scriptSchema), defaultValues: emptyScript });

  function openCreate() {
    setEditing(null);
    form.reset(emptyScript);
    setOpen(true);
  }
  function openEdit(item: CustomScript) {
    setEditing(item);
    form.reset({ ...item });
    setOpen(true);
  }
  async function onSubmit(values: ScriptFormValues) {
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

  const columns: ColumnDef<CustomScript, unknown>[] = [
    { accessorKey: "name", header: "İsim" },
    {
      accessorKey: "placement",
      header: "Konum",
      cell: ({ row }) => (
        <Badge variant="outline">{row.original.placement === "Head" ? "<head>" : "<body>"}</Badge>
      ),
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
    <div className="space-y-4">
      <Card className="border-dashed bg-muted/20">
        <CardContent className="text-sm text-muted-foreground">
          Google Search Console, Meta (Facebook) İşletme Yöneticisi gibi hizmetlerin doğrulama script/meta
          etiketlerini buradan ekleyebilirsiniz. Etiketi &lt;head&gt; veya &lt;body&gt; içine ekleyebileceğinizi
          belirtin — kod, sitenin ilgili bölümüne olduğu gibi yerleştirilir.
        </CardContent>
      </Card>
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Yeni Script
        </Button>
      </div>
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Yükleniyor...</p>
      ) : (
        <DataTable columns={columns} data={data ?? []} searchKey="name" searchPlaceholder="Script ara..." />
      )}
      <EntityFormSheet
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Scripti Düzenle" : "Yeni Script"}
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
                  <FormLabel>İsim</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Google Search Console" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="placement"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Konum</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Head">&lt;head&gt; içine ekle</SelectItem>
                      <SelectItem value="Body">&lt;body&gt; başına ekle</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kod</FormLabel>
                  <FormControl>
                    <Textarea rows={8} className="font-mono text-xs" {...field} />
                  </FormControl>
                  <FormDescription>
                    Doğrulama sağlayıcısının verdiği &lt;meta&gt; veya &lt;script&gt; etiketini olduğu gibi yapıştırın.
                  </FormDescription>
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

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Mevcut şifre zorunludur."),
    newPassword: z.string().min(8, "Yeni şifre en az 8 karakter olmalıdır."),
    confirmPassword: z.string().min(1, "Şifre tekrarı zorunludur."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Şifreler eşleşmiyor.",
    path: ["confirmPassword"],
  });
type PasswordFormValues = z.infer<typeof passwordSchema>;

function AccountTab() {
  const changePassword = useChangePassword();
  const form = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  async function onSubmit(values: PasswordFormValues) {
    try {
      await changePassword.mutateAsync(values);
      toast.success("Şifreniz güncellendi.");
      form.reset();
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Şifre değiştirilemedi.");
    }
  }

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Şifre Değiştir</CardTitle>
        <CardDescription>Yönetici hesabınızın şifresini güncelleyin.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mevcut Şifre</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Yeni Şifre</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Yeni Şifre (Tekrar)</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={changePassword.isPending}>
              {changePassword.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Şifreyi Güncelle
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

export default function AyarlarPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Ayarlar" description="Site geneli ayarları ve hesap bilgilerinizi yönetin." icon={Settings} />
      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">Genel</TabsTrigger>
          <TabsTrigger value="content">İçerik</TabsTrigger>
          <TabsTrigger value="email">E-posta</TabsTrigger>
          <TabsTrigger value="social">Sosyal Medya</TabsTrigger>
          <TabsTrigger value="scripts">Özel Scriptler</TabsTrigger>
          <TabsTrigger value="account">Hesap</TabsTrigger>
        </TabsList>
        <TabsContent value="general" className="mt-4">
          <GeneralSettingsTab />
        </TabsContent>
        <TabsContent value="content" className="mt-4">
          <ContentSettingsTab />
        </TabsContent>
        <TabsContent value="email" className="mt-4">
          <EmailSettingsTab />
        </TabsContent>
        <TabsContent value="social" className="mt-4">
          <SocialLinksTab />
        </TabsContent>
        <TabsContent value="scripts" className="mt-4">
          <CustomScriptsTab />
        </TabsContent>
        <TabsContent value="account" className="mt-4">
          <AccountTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
