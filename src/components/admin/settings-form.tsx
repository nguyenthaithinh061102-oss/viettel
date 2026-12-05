"use client";

import { useMemo } from "react";
import { AdminImageField } from "@/components/admin/admin-image-field";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminPreviewButton } from "@/components/admin/admin-preview-button";
import { showSavePreview } from "@/components/admin/admin-save-preview";
import { toast } from "@/components/admin/admin-toast";
import { useAdminFormState } from "@/components/admin/use-admin-form-state";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactInfo } from "@/lib/content";

const initialSettings = {
  siteName: "Viettel",
  tagline: "Kết nối thông minh cho mọi khoảnh khắc",
  logoUrl: "/brand/viettel-wordmark.png",
  faviconUrl: "/favicon.ico",
  phone: contactInfo.phone,
  zalo: contactInfo.zalo,
  email: contactInfo.email,
  address: "TP. Hồ Chí Minh",
  seoTitle: "%s | Viettel",
  seoDescription:
    "Đăng ký Internet, truyền hình và camera Viettel — tư vấn lắp đặt khu vực của bạn.",
  ogImageUrl: "/og-default.jpg",
  leadNotifyEmail: contactInfo.email,
  notifyLeads: "true",
  notifyToast: "true",
  adminDisplayName: "Nguyễn Văn A",
  adminPassword: "",
  adminPasswordConfirm: "",
};

export function SettingsForm() {
  const initial = useMemo(() => initialSettings, []);
  const { values, setField, dirty, saved, setSaved } = useAdminFormState(
    initial,
    "admin-settings"
  );

  function openPreview() {
    if (
      values.adminPassword &&
      values.adminPassword !== values.adminPasswordConfirm
    ) {
      toast({
        title: "Mật khẩu không khớp",
        description: "Vui lòng nhập lại mật khẩu xác nhận.",
        tone: "destructive",
      });
      return;
    }

    showSavePreview({
      headline: "Xem trước cài đặt",
      caption: values.siteName.trim() || "Viettel",
      imageUrl: values.ogImageUrl.trim() || values.logoUrl.trim(),
      slot: values.ogImageUrl.trim() ? "og" : "logo",
      href: "/",
      hrefLabel: "Xem trang chủ",
      settings: {
        siteName: values.siteName.trim(),
        tagline: values.tagline.trim(),
        logoUrl: values.logoUrl.trim() || undefined,
        ogImageUrl: values.ogImageUrl.trim() || undefined,
        phone: values.phone.trim(),
        email: values.email.trim(),
      },
      confirmLabel: dirty ? "Lưu thay đổi" : undefined,
      onConfirm: dirty
        ? () => {
            setSaved(true);
            toast({
              title: "Đã lưu cài đặt",
              description: "Đã ghi nhận cấu hình trên giao diện quản trị.",
            });
          }
        : undefined,
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openPreview();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <AdminListHeader
        title="Cài đặt"
        description="Cấu hình website — xem trước ảnh rồi mới lưu."
        action={
          <AdminPreviewButton
            dirty={dirty}
            saved={saved}
            allowWhenClean
            onClick={openPreview}
          />
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-transparent bg-white/80 ring-[#ee0033]/10">
          <CardHeader>
            <CardTitle>Thông tin website</CardTitle>
            <CardDescription>
              Tên, khẩu hiệu và hình ảnh thương hiệu.
            </CardDescription>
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
              <Label htmlFor="site-tagline">Khẩu hiệu</Label>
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
            <div className="space-y-2">
              <Label htmlFor="favicon-url">URL favicon</Label>
              <Input
                id="favicon-url"
                value={values.faviconUrl}
                onChange={(event) => setField("faviconUrl", event.target.value)}
                placeholder="/favicon.ico"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-transparent bg-white/80 ring-[#ee0033]/10">
          <CardHeader>
            <CardTitle>Liên hệ / hotline</CardTitle>
            <CardDescription>
              Thông tin hiển thị trên trang liên hệ và footer.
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
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-zalo">Zalo</Label>
                <Input
                  id="contact-zalo"
                  value={values.zalo}
                  onChange={(event) => setField("zalo", event.target.value)}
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

        <Card className="border-transparent bg-white/80 ring-[#ee0033]/10">
          <CardHeader>
            <CardTitle>SEO mặc định</CardTitle>
            <CardDescription>
              Tiêu đề, mô tả và ảnh chia sẻ khi trang không có SEO riêng.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="seo-title">Mẫu tiêu đề</Label>
              <Input
                id="seo-title"
                value={values.seoTitle}
                onChange={(event) => setField("seoTitle", event.target.value)}
                placeholder="%s | Viettel"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seo-description">Meta description</Label>
              <Textarea
                id="seo-description"
                value={values.seoDescription}
                onChange={(event) =>
                  setField("seoDescription", event.target.value)
                }
                rows={3}
              />
            </div>
            <AdminImageField
              id="og-image"
              label="Ảnh Open Graph"
              slot="og"
              value={values.ogImageUrl}
              onChange={(value) => setField("ogImageUrl", value)}
            />
          </CardContent>
        </Card>

        <Card className="border-transparent bg-white/80 ring-[#ee0033]/10">
          <CardHeader>
            <CardTitle>Thông báo</CardTitle>
            <CardDescription>
              Nhận lead mới và hiển thị toast trên admin.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="lead-notify-email">Email nhận khách đăng ký</Label>
              <Input
                id="lead-notify-email"
                type="email"
                value={values.leadNotifyEmail}
                onChange={(event) =>
                  setField("leadNotifyEmail", event.target.value)
                }
              />
            </div>
            <label className="flex items-start gap-3 rounded-lg border border-[#ee0033]/10 bg-[#fff7f8] px-3 py-3 text-sm">
              <Checkbox
                checked={values.notifyLeads === "true"}
                onCheckedChange={(checked) =>
                  setField("notifyLeads", checked ? "true" : "false")
                }
                aria-label="Gửi email khi có khách đăng ký mới"
                className="mt-0.5"
              />
              <span>
                <span className="font-medium">Email khi có lead mới</span>
                <span className="mt-0.5 block text-muted-foreground">
                  Gửi thông báo tới địa chỉ ở trên.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3 rounded-lg border border-[#ee0033]/10 bg-[#fff7f8] px-3 py-3 text-sm">
              <Checkbox
                checked={values.notifyToast === "true"}
                onCheckedChange={(checked) =>
                  setField("notifyToast", checked ? "true" : "false")
                }
                aria-label="Bật toast thông báo trên admin"
                className="mt-0.5"
              />
              <span>
                <span className="font-medium">Toast trên admin</span>
                <span className="mt-0.5 block text-muted-foreground">
                  Hiện thông báo góc màn hình khi thêm / sửa / xóa.
                </span>
              </span>
            </label>
          </CardContent>
        </Card>

        <Card className="border-transparent bg-white/80 ring-[#ee0033]/10 lg:col-span-2">
          <CardHeader>
            <CardTitle>Tài khoản quản trị</CardTitle>
            <CardDescription>
              Tên hiển thị và đổi mật khẩu giả lập — không kết nối đăng nhập thật.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="admin-name">Tên hiển thị</Label>
              <Input
                id="admin-name"
                value={values.adminDisplayName}
                onChange={(event) =>
                  setField("adminDisplayName", event.target.value)
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-password">Mật khẩu mới</Label>
              <Input
                id="admin-password"
                type="password"
                value={values.adminPassword}
                onChange={(event) =>
                  setField("adminPassword", event.target.value)
                }
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-password-confirm">Xác nhận mật khẩu</Label>
              <Input
                id="admin-password-confirm"
                type="password"
                value={values.adminPasswordConfirm}
                onChange={(event) =>
                  setField("adminPasswordConfirm", event.target.value)
                }
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </form>
  );
}
