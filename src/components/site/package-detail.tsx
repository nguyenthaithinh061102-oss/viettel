"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useInstallPromos,
  usePackageEdit,
  useSiteSettings,
} from "@/components/site/package-edits-provider";
import { formatPublicPrice } from "@/lib/money";
import {
  getPackageDisplayName,
  getPackagePromoLine,
  type ServicePackage,
} from "@/lib/content";
import { applyPackageEdit } from "@/lib/package-edits";

type PackageDetailProps = {
  item: ServicePackage;
};

export function PackageDetail({ item: source }: PackageDetailProps) {
  const edit = usePackageEdit(source.slug);
  const item = applyPackageEdit(source, edit);
  const promoLine = getPackagePromoLine(item);
  const savedPromos = useInstallPromos(promoLine ?? "wifi6");
  const displayName = getPackageDisplayName(item);
  const settings = useSiteSettings();
  const tel = settings.phone.replace(/\s/g, "");
  const pricing = item.internetPricing;
  const hasCombo = Boolean(
    pricing?.comboEntertainment?.app ||
      pricing?.comboEntertainment?.box ||
      pricing?.comboPremium?.app ||
      pricing?.comboPremium?.box
  );
  const promos = promoLine ? (savedPromos ?? []) : [];
  const promoTitle =
    promoLine === "business"
      ? "Ghi chú bảng báo giá doanh nghiệp"
      : promoLine === "wifi7"
        ? "Ưu đãi khi lắp Wi-Fi 7"
        : promoLine === "tv"
          ? "Ưu đãi truyền hình"
          : promoLine === "camera"
            ? "Ưu đãi combo camera"
            : "Ưu đãi khi lắp Wi-Fi 6";
  const specTitle =
    promoLine === "business"
      ? "Thông tin gói doanh nghiệp"
      : "Thông tin gói Modem";

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-6">
        <div>
          {item.promo ? (
            <Badge className="mb-3 bg-[#ee0033] text-white">{item.promo}</Badge>
          ) : null}
          <h2 className="text-2xl font-semibold tracking-tight">{displayName}</h2>
          {displayName !== item.name ? (
            <p className="mt-1 text-xs text-muted-foreground">Mã gói: {item.name}</p>
          ) : null}
          <p className="mt-2 text-muted-foreground">{item.description}</p>
        </div>

        {pricing && hasCombo ? (
          <Card>
            <CardHeader>
              <CardTitle>Bảng giá chi tiết</CardTitle>
              <CardDescription>
                {pricing.areaZone
                  ? `Khu vực ${pricing.areaZone} · `
                  : ""}
                thiết bị {pricing.equipment}
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Loại gói</TableHead>
                    <TableHead>TV App</TableHead>
                    <TableHead>TV Box</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Chỉ Internet</TableCell>
                    <TableCell colSpan={2}>{pricing.standalone}/tháng</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">
                      Internet + TV Giải trí
                    </TableCell>
                    <TableCell>{pricing.comboEntertainment?.app}</TableCell>
                    <TableCell>{pricing.comboEntertainment?.box}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">
                      Internet + TV Đẳng cấp
                    </TableCell>
                    <TableCell>{pricing.comboPremium?.app}</TableCell>
                    <TableCell>{pricing.comboPremium?.box}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ) : null}

        {pricing && !hasCombo && item.category !== "truyen-hinh" ? (
          <Card>
            <CardHeader>
              <CardTitle>{specTitle}</CardTitle>
              <CardDescription>
                {pricing.series ?? "Internet Viettel"}
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Hạng mục</TableHead>
                    <TableHead>Chi tiết</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Giá / tháng</TableCell>
                    <TableCell>{pricing.standalone}</TableCell>
                  </TableRow>
                  {pricing.domesticBandwidth ? (
                    <TableRow>
                      <TableCell className="font-medium">
                        Băng thông trong nước
                      </TableCell>
                      <TableCell>{pricing.domesticBandwidth}</TableCell>
                    </TableRow>
                  ) : null}
                  {pricing.internationalBandwidth ? (
                    <TableRow>
                      <TableCell className="font-medium">
                        {pricing.domesticBandwidth
                          ? "Băng thông quốc tế"
                          : "Cam kết QT tối thiểu"}
                      </TableCell>
                      <TableCell>{pricing.internationalBandwidth}</TableCell>
                    </TableRow>
                  ) : null}
                  {pricing.equipment ? (
                    <TableRow>
                      <TableCell className="font-medium">
                        {promoLine === "business" && pricing.deviceCount
                          ? "Số thiết bị"
                          : promoLine === "business"
                            ? "IP / cấu hình"
                            : "Thiết bị"}
                      </TableCell>
                      <TableCell>{pricing.equipment}</TableCell>
                    </TableRow>
                  ) : null}
                  {pricing.ipType && promoLine !== "business" ? (
                    <TableRow>
                      <TableCell className="font-medium">Loại IP</TableCell>
                      <TableCell>{pricing.ipType}</TableCell>
                    </TableRow>
                  ) : null}
                  {pricing.ipType &&
                  promoLine === "business" &&
                  pricing.deviceCount ? (
                    <TableRow>
                      <TableCell className="font-medium">Loại IP</TableCell>
                      <TableCell>{pricing.ipType}</TableCell>
                    </TableRow>
                  ) : null}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ) : null}

        {item.features.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Thông số & quyền lợi</CardTitle>
              <CardDescription>Chi tiết gói cho khách hàng lắp mới.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {item.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#ee0033]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ) : null}

        {promos.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>{promoTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-3 sm:grid-cols-2">
                {promos.map((promo) => (
                  <li
                    key={promo.id}
                    className="rounded-lg border bg-muted/40 px-3 py-3 text-sm"
                  >
                    <p className="font-medium">{promo.title}</p>
                    <p className="mt-1 text-muted-foreground">
                      {promo.description}
                    </p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ) : null}

        {item.conditions.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Điều kiện áp dụng</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {item.conditions.map((condition) => (
                  <li key={condition}>{condition}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ) : null}
      </div>

      <Card className="h-fit lg:sticky lg:top-24">
        {item.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.imageUrl}
            alt={displayName}
            className="aspect-[16/10] w-full object-cover"
          />
        ) : null}
        <CardHeader>
          <CardDescription>
            {hasCombo ? "Giá FTTH đơn lẻ" : "Giá gói / tháng"}
          </CardDescription>
          <CardTitle className="text-3xl text-[#ee0033]">{formatPublicPrice(item.price)}</CardTitle>
          {item.priceNote ? (
            <CardDescription>{item.priceNote}</CardDescription>
          ) : null}
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-muted/60 p-3 text-sm">
            <p className="font-medium">{item.headline}</p>
            {pricing ? (
              <p className="mt-1 text-muted-foreground">
                Thiết bị: {pricing.equipment}
              </p>
            ) : null}
            {pricing?.ipType ? (
              <p className="mt-1 text-muted-foreground">{pricing.ipType}</p>
            ) : null}
            <p className="mt-1 text-muted-foreground">
              Phí lắp đặt: {item.installFee}
            </p>
          </div>
          <Button
            nativeButton={false}
            render={<Link href={`/lien-he?goi=${item.slug}`} />}
            className="w-full bg-[#ee0033] text-white hover:bg-[#d4002d]"
            size="lg"
          >
            Đăng ký tư vấn
          </Button>
          <Button
            nativeButton={false}
            render={<Link href={`tel:${tel}`} />}
            variant="outline"
            className="w-full"
          >
            Gọi {settings.phone}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
