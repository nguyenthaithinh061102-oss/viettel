"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useAdminAccess } from "@/components/admin/admin-access";
import { AdminImageField } from "@/components/admin/admin-image-field";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminPreviewButton } from "@/components/admin/admin-preview-button";
import { showSavePreview } from "@/components/admin/admin-save-preview";
import { toast } from "@/components/admin/admin-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { packageEditErrorMessage } from "@/lib/package-edits";
import {
  defaultSiteSettings,
  loadSiteSettings,
  saveSiteSettings,
  settingsError,
  type SiteSettings,
} from "@/lib/site-settings";

export function SettingsForm() {
  const { canEdit } = useAdminAccess();
  const [values, setValues] = useState<SiteSettings>(defaultSiteSettings);
  const [baseline, setBaseline] = useState(JSON.stringify(defaultSiteSettings));
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(values) !== baseline;

  useEffect(() => {
    let mounted = true;
    loadSiteSettings().then(({ settings }) => {
      if (!mounted) return;
      setValues(settings);
      setBaseline(JSON.stringify(settings));
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  function setField<K extends keyof SiteSettings>(key: K, value: string) {
    setSaved(false);
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function persist() {
    if (saving) return;
    const invalid = settingsError(values);
    if (invalid) {
      toast({ title: "Chưa lưu được", description: invalid, tone: "destructive" });
      return;
    }
    setSaving(true);
    const result = await saveSiteSettings(values);
    setSaving(false);
    if (result.error) {
      toast({
        title: "Chưa lưu được",
        description: packageEditErrorMessage(result.error),
        tone: "destructive",
      });
      return;
    }
    setBaseline(JSON.stringify(values));
    setSaved(true);
    toast({
      title: "Đã lưu",
      description: "Số điện thoại, email và tên website đã cập nhật trên trang web.",
    });
  }

  function openPreview() {
    showSavePreview({
      headline: "Xem trước thông tin liên hệ",
      caption: values.siteName.trim() || "Viettel",
      imageUrl: values.logoUrl.trim(),
      slot: "logo",
      href: "/lien-he",
      hrefLabel: "Xem trang liên hệ",
      settings: {
        siteName: values.siteName.trim(),
        tagline: values.tagline.trim(),
        logoUrl: values.logoUrl.trim() || undefined,
        phone: values.phone.trim(),
        email: values.email.trim(),
      },
      confirmLabel: dirty ? "Lưu lên website" : undefined,
      onConfirm: dirty ? () => void persist() : undefined,
    });
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (dirty) void persist();
      }}
      className="space-y-6"
    >
      <AdminListHeader
        title="Cài đặt"
        description="Số điện thoại, email và tên website hiện trên trang liên hệ và chân trang."
        action={
          canEdit ? (
            <>
              {dirty ? (
                <Button
                  type="submit"
                  disabled={saving || loading}
                  className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
                >
                  {saving ? "Đang lưu..." : "Lưu"}
                </Button>
              ) : null}
              <AdminPreviewButton
                dirty={dirty}
                saved={saved}
                allowWhenClean={!loading}
                onClick={openPreview}
              />
            </>
          ) : undefined
        }
      />

      <fieldset disabled={!canEdit || loading} className="grid min-w-0 gap-4 border-0 p-0 lg:grid-cols-2">
        <Card className="border-transparent bg-white/80 ring-[#ee0033]/10">
          <CardHeader>
            <CardTitle>Thông tin website</CardTitle>
            <CardDescription>Tên và câu giới thiệu ngắn.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="site-name">Tên website</Label>
              <Input
                id="site-name"
                value={values.siteName}
                onChange={(event) => setField("siteName", event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="site-tagline">Câu giới thiệu</Label>
              <Input
                id="site-tagline"
                value={values.tagline}
                onChange={(event) => setField("tagline", event.target.value)}
              />
            </div>
            <AdminImageField
              id="logo-url"
              label="Logo"
              slot="logo"
              value={values.logoUrl}
              onChange={(value) => setField("logoUrl", value)}
            />
          </CardContent>
        </Card>

        <Card className="border-transparent bg-white/80 ring-[#ee0033]/10">
          <CardHeader>
            <CardTitle>Liên hệ</CardTitle>
            <CardDescription>
              Hiện ở chân trang, nút gọi và trang liên hệ.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-phone">Số điện thoại</Label>
                <Input
                  id="contact-phone"
                  value={values.phone}
                  onChange={(event) => setField("phone", event.target.value)}
                  placeholder="0979 243 365"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-zalo">Zalo</Label>
                <Input
                  id="contact-zalo"
                  value={values.zalo}
                  onChange={(event) => setField("zalo", event.target.value)}
                  placeholder="0979 243 365"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                type="email"
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
                placeholder="Để trống nếu chưa có email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-address">Địa chỉ</Label>
              <Input
                id="contact-address"
                value={values.address}
                onChange={(event) => setField("address", event.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </fieldset>
    </form>
  );
}
