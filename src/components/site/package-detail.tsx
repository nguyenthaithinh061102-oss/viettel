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
  InstallPromoGrid,
  isPromoArticle,
} from "@/components/site/install-promo-grid";
import { PromoOfferCards } from "@/components/site/promo-posts-section";
import {
  PackageCardMedia,
  packageCardVisual,
} from "@/components/site/package-card";
import {
  useInstallPromos,
  usePublicContact,
} from "@/components/site/package-edits-provider";
import {
  getInstallPromosForPackage,
  getPackagePromoLine,
  type InstallPromoLine,
  type ServicePackage,
} from "@/lib/content";

type PackageDetailProps = {
  item: ServicePackage;
};

function promoLineFor(item: ServicePackage): InstallPromoLine {
  if (item.category === "truyen-hinh") return "tv";
  if (item.category === "camera") return "camera";
  return getPackagePromoLine(item) ?? "wifi6";
}

export function PackageDetail({ item }: PackageDetailProps) {
  const contactInfo = usePublicContact();
  const tel = contactInfo.phone.replace(/\s/g, "");
  const pricing = item.category === "internet" ? item.internetPricing : undefined;
  const visual = packageCardVisual(item);
  const hasCombo = Boolean(
    pricing?.comboEntertainment && pricing?.comboPremium
  );
  const promoLine = promoLineFor(item);
  const savedPromos = useInstallPromos(promoLine);
  const promos = savedPromos?.length
    ? savedPromos
    : getInstallPromosForPackage(item);
  const promoTitle =
    promoLine === "tv"
      ? "Ưu đãi truyền hình"
      : promoLine === "camera"
        ? "Ưu đãi camera"
        : promoLine === "business"
          ? "Ghi chú bảng báo giá doanh nghiệp"
          : promoLine === "wifi7"
            ? "Ưu đãi khi lắp đặt (Modem Wi-Fi 7)"
            : "Ưu đãi khi lắp đặt (Wi-Fi 6 · xã/ngoại thành)";
  const specTitle =
    promoLine === "business"
      ? "Thông tin gói doanh nghiệp"
      : "Thông tin gói Modem";

  return (
    <div className="grid min-w-0 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="min-w-0 space-y-6">
        <div>
          {item.promo ? (
            <Badge className="mb-3 bg-[#ee0033] text-white">{item.promo}</Badge>
          ) : null}
          <h2 className="text-2xl font-semibold tracking-tight">{item.name}</h2>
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
                    <TableCell>{pricing.comboEntertainment!.app}</TableCell>
                    <TableCell>{pricing.comboEntertainment!.box}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">
                      Internet + TV Đẳng cấp
                    </TableCell>
                    <TableCell>{pricing.comboPremium!.app}</TableCell>
                    <TableCell>{pricing.comboPremium!.box}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ) : null}

        {pricing && !hasCombo ? (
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
          <div className="space-y-3">
            <h3 className="text-lg font-semibold tracking-tight">{promoTitle}</h3>
            <PromoOfferCards items={promos.filter(isPromoArticle)} />
            <InstallPromoGrid
              line={promoLine}
              items={promos.filter((promo) => !isPromoArticle(promo))}
            />
          </div>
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

      <Card className="h-fit min-w-0 overflow-hidden lg:sticky lg:top-24">
        <div className="p-3 pb-0">
          <PackageCardMedia
            iconSrc={visual.iconSrc}
            imageAlt={visual.imageAlt}
            mediaVariant={visual.mediaVariant}
          />
        </div>
        <CardHeader>
          <CardDescription>
            {hasCombo ? "Giá FTTH đơn lẻ" : "Giá gói / tháng"}
          </CardDescription>
          <CardTitle className="text-3xl text-[#ee0033]">{item.price}</CardTitle>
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
            Gọi {contactInfo.phone}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
