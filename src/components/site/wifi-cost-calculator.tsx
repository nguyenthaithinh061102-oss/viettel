"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  CheckCircle2,
  Gamepad2,
  Gift,
  Home,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { usePublicContact } from "@/components/site/package-edits-provider";
import { seedImages } from "@/lib/content/promo-images";
import { cn } from "@/lib/utils";

type NeedId = "standard" | "high-speed" | "wide-coverage";
type BillingCycle = 1 | 6 | 12;
type AreaZone = "ngoai-thanh" | "noi-thanh";

type RecommendedPlan = {
  code: string;
  slug: string;
  speed: string;
  equipment: string;
  monthlyNgoaiThanh: number;
  monthlyNoiThanh: number;
  cameraPromo?: string;
  note?: string;
};

const INSTALL_FEE_BY_CYCLE: Record<BillingCycle, number> = {
  1: 300_000,
  6: 200_000,
  12: 100_000,
};

const NEED_OPTIONS: {
  id: NeedId;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  icon: typeof Smartphone;
  plans: RecommendedPlan[];
}[] = [
  {
    id: "standard",
    title: "WiFi tiêu chuẩn",
    description: "Lướt web, xem phim, học tập, làm việc và sử dụng hàng ngày.",
    image: seedImages.wifi6Modem,
    imageAlt: "Modem ONT Wi-Fi 6 Viettel cho hộ gia đình",
    imageCaption: "Trang bị Modem ONT Wi-Fi 6 thế hệ mới",
    icon: Smartphone,
    plans: [
      {
        code: "NETVT1",
        slug: "netvt01-t",
        speed: "300 Mbps",
        equipment: "Modem ONT Wi-Fi 6",
        monthlyNgoaiThanh: 195_000,
        monthlyNoiThanh: 235_000,
        cameraPromo:
          "Đủ điều kiện ưu đãi tặng Camera trong nhà khi đăng ký kèm gói.",
      },
    ],
  },
  {
    id: "high-speed",
    title: "WiFi tốc độ cao",
    description:
      "Chơi game chuyên nghiệp, livestream, tải file lớn và sử dụng nhiều thiết bị.",
    image: seedImages.homeInternet,
    imageAlt: "Internet tốc độ cao Viettel cho làm việc và giải trí",
    imageCaption: "Băng thông tới 1 Gbps · Ổn định đa thiết bị",
    icon: Gamepad2,
    plans: [
      {
        code: "NETVT2",
        slug: "netvt2-t",
        speed: "500 Mbps – 1 Gbps",
        equipment: "Modem ONT Wi-Fi 6",
        monthlyNgoaiThanh: 240_000,
        monthlyNoiThanh: 265_000,
        cameraPromo:
          "Đủ điều kiện ưu đãi tặng Camera an ninh khi đăng ký lắp mới.",
      },
    ],
  },
  {
    id: "wide-coverage",
    title: "WiFi phủ sóng rộng",
    description:
      "Nhà nhiều tầng, nhiều phòng, cần mở rộng vùng phủ sóng WiFi.",
    image: seedImages.meshNodes,
    imageAlt: "Hệ thống Home WiFi Mesh Viettel phủ sóng toàn nhà",
    imageCaption: "ONT Wi-Fi 6 kết hợp Home WiFi Mesh xuyên tường",
    icon: Home,
    plans: [
      {
        code: "MESHVT1",
        slug: "meshvt1-t",
        speed: "300 Mbps",
        equipment: "ONT Wi-Fi 6 + 1 Home WiFi Mesh",
        monthlyNgoaiThanh: 210_000,
        monthlyNoiThanh: 255_000,
        cameraPromo: "Đủ điều kiện ưu đãi tặng Camera khi đăng ký gói Mesh.",
        note: "Phù hợp nhà 1–2 tầng, 2–3 phòng",
      },
      {
        code: "MESHVT2",
        slug: "meshvt2-t",
        speed: "500 Mbps – 1 Gbps",
        equipment: "ONT Wi-Fi 6 + 2 Home WiFi Mesh",
        monthlyNgoaiThanh: 245_000,
        monthlyNoiThanh: 289_000,
        cameraPromo: "Đủ điều kiện ưu đãi tặng Camera khi đăng ký gói Mesh.",
        note: "Phù hợp nhà 2–3 tầng, nhiều phòng",
      },
    ],
  },
];

const BILLING_OPTIONS: { value: BillingCycle; label: string }[] = [
  { value: 1, label: "Hàng tháng" },
  { value: 6, label: "6 tháng" },
  { value: 12, label: "12 tháng" },
];

const INNER_CITY_KEYWORDS = [
  "quận",
  "quan ",
  "q.",
  "nội thành",
  "noi thanh",
  "hoàn kiếm",
  "ba đình",
  "đống đa",
  "cầu giấy",
  "thanh xuân",
  "hai bà trưng",
  "tây hồ",
  "hoàng mai",
  "long biên",
  "bắc từ liêm",
  "nam từ liêm",
  "hà đông",
  "bình thạnh",
  "tân bình",
  "phú nhuận",
  "gò vấp",
  "thủ đức",
  "tân phú",
  "bình tân",
];

function inferAreaZone(address: string): AreaZone {
  const normalized = address.trim().toLowerCase();
  if (!normalized) return "ngoai-thanh";
  if (INNER_CITY_KEYWORDS.some((kw) => normalized.includes(kw))) {
    return "noi-thanh";
  }
  return "ngoai-thanh";
}

function formatVnd(amount: number) {
  return `${amount.toLocaleString("vi-VN")}đ`;
}

type WifiCostCalculatorProps = {
  id?: string;
  className?: string;
};

export function WifiCostCalculator({
  id = "tinh-chi-phi",
  className,
}: WifiCostCalculatorProps) {
  const contact = usePublicContact();
  const tel = contact.phone.replace(/\s/g, "");
  const resultRef = useRef<HTMLDivElement>(null);

  const [address, setAddress] = useState("");
  const [zoneOverride, setZoneOverride] = useState<AreaZone | null>(null);
  const [need, setNeed] = useState<NeedId>("standard");
  const [cycle, setCycle] = useState<BillingCycle>(1);
  const [highlightQuote, setHighlightQuote] = useState(false);

  const areaZone: AreaZone = zoneOverride ?? inferAreaZone(address);

  const selectedNeed = useMemo(
    () => NEED_OPTIONS.find((item) => item.id === need) ?? NEED_OPTIONS[0],
    [need]
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setHighlightQuote(true);
    window.setTimeout(() => setHighlightQuote(false), 900);
    if (window.innerWidth < 1024) {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 border-t border-line bg-[#faf7f4] py-12 sm:scroll-mt-20 sm:py-16",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1264px] px-5 md:px-12">
        <div className="mb-6 flex flex-col gap-2 sm:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#ee0033] sm:text-3xl">
              Tính chi phí lắp WiFi Viettel
            </h2>
            <p className="mt-1 text-sm text-body sm:text-base">
              Tra cứu miễn phí – Biết trước chi phí – Không đặt cọc
            </p>
          </div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-body sm:text-sm">
            <Lock className="size-3.5 text-[#ee0033]" aria-hidden />
            Không cần cung cấp số điện thoại để xem giá
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left column: 3-step form */}
          <div className="rounded-2xl border border-[#ee0033]/12 bg-white p-5 shadow-[0_14px_40px_-24px_rgba(17,17,17,0.16)] sm:p-7 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Step 1: Address */}
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor={`${id}-address`}
                    className="text-sm font-semibold text-ink"
                  >
                    1. Địa chỉ lắp đặt
                  </label>
                  <div className="inline-flex rounded-full bg-[#f5f3f0] p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setZoneOverride("ngoai-thanh")}
                      className={cn(
                        "rounded-full px-2.5 py-1 font-medium transition",
                        areaZone === "ngoai-thanh"
                          ? "bg-white text-ink shadow-xs"
                          : "text-body hover:text-ink"
                      )}
                    >
                      Ngoại thành / Xã
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoneOverride("noi-thanh")}
                      className={cn(
                        "rounded-full px-2.5 py-1 font-medium transition",
                        areaZone === "noi-thanh"
                          ? "bg-white text-ink shadow-xs"
                          : "text-body hover:text-ink"
                      )}
                    >
                      Nội thành / Quận
                    </button>
                  </div>
                </div>
                <div className="relative">
                  <MapPin
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#ee0033]"
                  />
                  <input
                    id={`${id}-address`}
                    type="text"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      setZoneOverride(null);
                    }}
                    placeholder="Nhập địa chỉ nhà bạn..."
                    className="h-11 w-full rounded-xl border border-line bg-[#fcfbfa] pr-4 pl-10 text-sm text-ink placeholder:text-body/60 focus:border-[#ee0033] focus:bg-white focus:ring-2 focus:ring-[#ee0033]/15 focus:outline-none"
                  />
                </div>
              </div>

              {/* Step 2: Need */}
              <div>
                <p className="mb-2.5 text-sm font-semibold text-ink">
                  2. Bạn cần WiFi để làm gì?
                </p>
                <div
                  className="space-y-2.5"
                  role="radiogroup"
                  aria-label="Nhu cầu sử dụng WiFi"
                >
                  {NEED_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const active = need === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setNeed(option.id)}
                        className={cn(
                          "flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition sm:p-4",
                          active
                            ? "border-[#ee0033]/70 bg-[#fff5f7] shadow-[0_6px_20px_-14px_rgba(238,0,51,0.45)]"
                            : "border-line bg-white hover:border-[#ee0033]/30 hover:bg-[#fcfbfa]"
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-10 shrink-0 items-center justify-center rounded-xl transition",
                            active
                              ? "bg-[#ffe4ea] text-[#ee0033]"
                              : "bg-[#fff1f4] text-[#ee0033]/80"
                          )}
                        >
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-ink sm:text-[15px]">
                            {option.title}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-body sm:text-sm">
                            {option.description}
                          </span>
                        </span>
                        <span
                          aria-hidden
                          className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition",
                            active
                              ? "border-[#ee0033] bg-[#ee0033]"
                              : "border-gray-300 bg-gray-200/70"
                          )}
                        >
                          {active ? (
                            <span className="size-2 rounded-full bg-white" />
                          ) : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Billing Cycle */}
              <div>
                <p className="mb-2.5 text-sm font-semibold text-ink">
                  3. Hình thức đóng cước
                </p>
                <div className="flex flex-wrap gap-2">
                  {BILLING_OPTIONS.map((opt) => {
                    const active = cycle === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setCycle(opt.value)}
                        className={cn(
                          "rounded-full px-4 py-2 text-sm font-medium transition",
                          active
                            ? "bg-[#111] text-white shadow-xs"
                            : "bg-[#f3f1ee] text-body hover:bg-[#e8e4df] hover:text-ink"
                        )}
                      >
                        {opt.label}
                        {opt.value === 12 ? (
                          <span
                            className={cn(
                              "ml-1.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                              active
                                ? "bg-[#ee0033] text-white"
                                : "bg-[#ffe4ea] text-[#ee0033]"
                            )}
                          >
                            +1 tháng
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit button */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#ee0033] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d4002d] active:scale-[0.99] sm:text-base"
                >
                  <Sparkles className="size-4" aria-hidden />
                  Tính chi phí lắp đặt ngay
                </button>
              </div>
            </form>
          </div>

          {/* Right column: Live quote preview + device illustration */}
          <div
            ref={resultRef}
            className={cn(
              "scroll-mt-24 overflow-hidden rounded-2xl border bg-white shadow-[0_14px_40px_-24px_rgba(17,17,17,0.16)] transition lg:col-span-5",
              highlightQuote
                ? "border-[#ee0033] ring-2 ring-[#ee0033]/25"
                : "border-[#ee0033]/15"
            )}
          >
            {/* Dynamic device/lifestyle visual */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#18181b]">
              <Image
                src={selectedNeed.image}
                alt={selectedNeed.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute right-4 bottom-3 left-4 flex flex-wrap items-end justify-between gap-2 text-white">
                <div>
                  <span className="inline-block rounded-full bg-[#ee0033] px-2.5 py-0.5 text-[11px] font-semibold">
                    {selectedNeed.title}
                  </span>
                  <p className="mt-1 text-xs text-white/90 sm:text-sm">
                    {selectedNeed.imageCaption}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#ee0033] uppercase">
                    Báo giá dự kiến
                  </p>
                  <p className="mt-0.5 text-xs text-body sm:text-sm">
                    <strong className="text-ink">
                      {areaZone === "noi-thanh"
                        ? "Nội thành / Quận"
                        : "Ngoại thành / Xã"}
                    </strong>
                    {address.trim() ? ` · ${address.trim()}` : ""}
                  </p>
                </div>
                <span className="rounded-full bg-[#fff1f4] px-2.5 py-1 text-xs font-semibold text-[#ee0033]">
                  {cycle === 1
                    ? "Hàng tháng"
                    : cycle === 6
                      ? "Đóng 6 tháng"
                      : "Đóng 12 tháng (+1T)"}
                </span>
              </div>

              <div className="space-y-4">
                {selectedNeed.plans.map((plan) => {
                  const monthly =
                    areaZone === "noi-thanh"
                      ? plan.monthlyNoiThanh
                      : plan.monthlyNgoaiThanh;
                  const prepayTotal = monthly * cycle;
                  const installFee = INSTALL_FEE_BY_CYCLE[cycle];
                  const grandTotal = prepayTotal + installFee;

                  return (
                    <div
                      key={plan.code}
                      className="rounded-xl border border-[#ee0033]/20 bg-[#fffafa] p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-flex items-center rounded-md bg-[#ee0033] px-2 py-0.5 text-xs font-bold text-white">
                            {plan.code}
                          </span>
                          <p className="mt-1 text-base font-bold text-ink">
                            {plan.speed}
                          </p>
                          <p className="text-xs text-body">{plan.equipment}</p>
                          {plan.note ? (
                            <p className="mt-0.5 text-xs font-medium text-[#ee0033]">
                              {plan.note}
                            </p>
                          ) : null}
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-[#ee0033]">
                            {formatVnd(monthly)}
                          </p>
                          <p className="text-[11px] text-body">
                            /tháng (đã VAT)
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 space-y-1.5 border-t border-line/80 pt-3 text-xs sm:text-sm">
                        <div className="flex justify-between text-body">
                          <span>Tiền cước ({cycle} tháng)</span>
                          <span className="font-medium text-ink">
                            {formatVnd(prepayTotal)}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2 text-body">
                          <span>
                            Phí hòa mạng
                            {cycle > 1 ? " (ưu đãi đóng trước)" : " lắp đặt"}
                          </span>
                          <span className="font-medium text-ink">
                            {formatVnd(installFee)}
                          </span>
                        </div>
                        {cycle === 12 ? (
                          <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                            <Gift className="size-3.5 shrink-0" aria-hidden />
                            Tặng thêm 1 tháng sử dụng (tổng 13 tháng)
                          </div>
                        ) : null}
                        <div className="flex items-baseline justify-between border-t border-dashed border-line pt-2">
                          <span className="font-semibold text-ink">
                            Tổng chi phí dự kiến
                          </span>
                          <span className="text-base font-bold text-[#ee0033]">
                            {formatVnd(grandTotal)}
                          </span>
                        </div>
                      </div>

                      {plan.cameraPromo ? (
                        <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs text-amber-900">
                          <Camera
                            className="mt-0.5 size-4 shrink-0 text-amber-700"
                            aria-hidden
                          />
                          <span>
                            <strong>Ưu đãi tặng Camera:</strong>{" "}
                            {plan.cameraPromo}
                          </span>
                        </div>
                      ) : null}

                      <div className="mt-3.5 flex flex-wrap items-center gap-2">
                        <Link
                          href={`/goi-cuoc/${plan.slug}`}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-ink transition hover:border-[#ee0033]/40 hover:text-[#ee0033]"
                        >
                          <CheckCircle2 className="size-3.5" aria-hidden />
                          Chi tiết
                        </Link>
                        <a
                          href={`tel:${tel}`}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#ee0033] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#d4002d]"
                        >
                          <Phone className="size-3.5" aria-hidden />
                          Gọi đăng ký
                        </a>
                        <a
                          href={`https://zalo.me/${contact.zalo}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#0068ff]/25 bg-[#0068ff]/5 px-3 py-2 text-xs font-semibold text-[#0068ff] transition hover:bg-[#0068ff]/10"
                        >
                          <MessageCircle className="size-3.5" aria-hidden />
                          Zalo
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
