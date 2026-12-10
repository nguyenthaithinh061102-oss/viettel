"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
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
import { provinces } from "@/lib/content/provinces";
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
    image: seedImages.wifiLanding,
    imageAlt: "Module Modem ONT Wi-Fi 6 Viettel",
    imageCaption: "Module Modem ONT Wi-Fi 6 thế hệ mới",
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
    image: seedImages.wifiLanding,
    imageAlt: "Module Modem ONT Wi-Fi 6 Viettel băng thông tới 1 Gbps",
    imageCaption: "Modem ONT Wi-Fi 6 · Băng thông 500 Mbps – 1 Gbps",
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
    imageAlt: "Module Home WiFi Mesh Viettel phủ sóng toàn nhà",
    imageCaption: "Module ONT Wi-Fi 6 kết hợp Home WiFi Mesh",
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

function normalizeText(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function matchesKeyword(normalized: string, keyword: string) {
  const escaped = keyword.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(^|[\\s,./(-])${escaped}($|[\\s,./)-])`, "i");
  return pattern.test(normalized);
}

const INNER_CITY_KEYWORDS = [
  "quan",
  "q.",
  "q1",
  "q3",
  "q4",
  "q5",
  "q6",
  "q7",
  "q8",
  "q10",
  "q11",
  "q12",
  "noi thanh",
  "hoan kiem",
  "ba dinh",
  "dong da",
  "cau giay",
  "thanh xuan",
  "hai ba trung",
  "tay ho",
  "hoang mai",
  "long bien",
  "bac tu liem",
  "nam tu liem",
  "ha dong",
  "binh thanh",
  "tan binh",
  "phu nhuan",
  "go vap",
  "thu duc",
  "tan phu",
  "binh tan",
];

const OUTER_ADMIN_KEYWORDS = [
  "xa",
  "huyen",
  "thi tran",
  "thi xa",
  "ngoai thanh",
  "thon",
  "ap",
  "phuong",
  "p.",
  "tp",
  "tp.",
  "thanh pho",
];

const NORMALIZED_PROVINCES = [
  ...provinces.map((p) => normalizeText(p.name)),
  "tp hcm",
  "tphcm",
  "hcm",
  "sai gon",
  "ha noi",
  "binh duong",
  "ba ria",
  "vung tau",
  "long an",
  "tien giang",
  "ben tre",
  "tra vinh",
  "kien giang",
  "hau giang",
  "soc trang",
  "bac lieu",
  "nam dinh",
  "thai binh",
  "ha nam",
  "hai duong",
  "bac giang",
  "vinh phuc",
  "hoa binh",
  "yen bai",
  "ha giang",
  "bac kan",
  "quang binh",
  "quang nam",
  "binh dinh",
  "phu yen",
  "ninh thuan",
  "binh thuan",
  "kon tum",
  "dak nong",
];

type AddressVerifyResult =
  | { ok: true; zone: AreaZone; normalizedAddress: string }
  | { ok: false; error: string };

function verifyAddress(rawAddress: string): AddressVerifyResult {
  const cleaned = rawAddress.trim().replace(/\s+/g, " ");
  if (!cleaned) {
    return {
      ok: false,
      error:
        "Vui lòng nhập địa chỉ lắp đặt cụ thể (VD: Phường Cầu Giấy, Hà Nội hoặc Xã Đông Anh, Hà Nội).",
    };
  }

  const normalized = normalizeText(cleaned);
  const words = normalized.split(" ").filter((w) => w.length >= 2);
  if (cleaned.length < 6 || words.length < 2) {
    return {
      ok: false,
      error:
        "Địa chỉ chưa đầy đủ. Vui lòng ghi rõ Xã/Phường, Quận/Huyện hoặc Tỉnh/Thành phố.",
    };
  }

  const isInnerCity = INNER_CITY_KEYWORDS.some((kw) =>
    matchesKeyword(normalized, kw)
  );
  if (isInnerCity) {
    return { ok: true, zone: "noi-thanh", normalizedAddress: cleaned };
  }

  const hasOuterAdmin = OUTER_ADMIN_KEYWORDS.some((kw) =>
    matchesKeyword(normalized, kw)
  );
  const hasProvince = NORMALIZED_PROVINCES.some((p) =>
    matchesKeyword(normalized, p)
  );

  if (hasOuterAdmin || hasProvince) {
    return { ok: true, zone: "ngoai-thanh", normalizedAddress: cleaned };
  }

  return {
    ok: false,
    error:
      "Không nhận diện được khu vực. Vui lòng nhập kèm Xã/Phường, Quận/Huyện hoặc Tỉnh/Thành phố để báo giá chính xác.",
  };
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
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const [address, setAddress] = useState("");
  const [verifiedZone, setVerifiedZone] = useState<AreaZone | null>(null);
  const [verifiedAddress, setVerifiedAddress] = useState("");
  const [addressError, setAddressError] = useState<string | null>(null);
  const [need, setNeed] = useState<NeedId>("standard");
  const [cycle, setCycle] = useState<BillingCycle>(1);
  const [highlightQuote, setHighlightQuote] = useState(false);

  const selectedNeed = useMemo(
    () => NEED_OPTIONS.find((item) => item.id === need) ?? NEED_OPTIONS[0],
    [need]
  );

  function handleAddressChange(value: string) {
    setAddress(value);
    setAddressError(null);
    if (verifiedZone !== null) {
      setVerifiedZone(null);
      setVerifiedAddress("");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = verifyAddress(address);
    if (!result.ok) {
      setVerifiedZone(null);
      setVerifiedAddress("");
      setAddressError(result.error);
      return;
    }

    setAddressError(null);
    setVerifiedZone(result.zone);
    setVerifiedAddress(result.normalizedAddress);
    setHighlightQuote(true);
    window.setTimeout(() => setHighlightQuote(false), 900);
    if (window.innerWidth < 768) {
      requestAnimationFrame(() => {
        const container = scrollContainerRef.current;
        const target = resultRef.current;
        if (container && target) {
          container.scrollTo({
            left: target.offsetLeft - container.offsetLeft,
            behavior: "smooth",
          });
          target.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }
  }

  function handleBackToForm() {
    const container = scrollContainerRef.current;
    const formEl = formRef.current;
    if (container && formEl) {
      container.scrollTo({
        left: 0,
        behavior: "smooth",
      });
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

        <div
          ref={scrollContainerRef}
          className="phone-h-scroll grid items-start gap-6 scroll-smooth md:grid-cols-12"
        >
          {/* Left column: 3-step form */}
          <div
            ref={formRef}
            className="rounded-2xl border border-[#ee0033]/12 bg-white p-5 shadow-[0_14px_40px_-24px_rgba(17,17,17,0.16)] sm:p-7 md:col-span-7"
          >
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
                  <div
                    className="inline-flex rounded-full bg-[#f5f3f0] p-0.5 text-xs"
                    aria-label="Khu vực tự động xác định theo địa chỉ"
                  >
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 font-medium transition",
                        verifiedZone === "ngoai-thanh"
                          ? "bg-[#ee0033] text-white shadow-xs"
                          : "text-body/70"
                      )}
                    >
                      Ngoại thành / Xã
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 font-medium transition",
                        verifiedZone === "noi-thanh"
                          ? "bg-[#ee0033] text-white shadow-xs"
                          : "text-body/70"
                      )}
                    >
                      Nội thành / Quận
                    </span>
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
                    onChange={(e) => handleAddressChange(e.target.value)}
                    placeholder="VD: Phường Cầu Giấy, Hà Nội hoặc Xã Đông Anh, Hà Nội..."
                    aria-invalid={Boolean(addressError)}
                    className={cn(
                      "h-11 w-full rounded-xl border bg-[#fcfbfa] pr-4 pl-10 text-sm text-ink placeholder:text-body/60 focus:bg-white focus:ring-2 focus:outline-none",
                      addressError
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
                        : "border-line focus:border-[#ee0033] focus:ring-[#ee0033]/15"
                    )}
                  />
                </div>
                {addressError ? (
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
                    <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                    <span>{addressError}</span>
                  </p>
                ) : (
                  <p className="mt-1.5 text-xs text-body">
                    Hệ thống sẽ tự xác định khu vực Nội thành / Ngoại thành sau
                    khi bạn bấm tính chi phí.
                  </p>
                )}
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

          {/* Right column: Module WiFi visual + verified quote */}
          <div
            ref={resultRef}
            className={cn(
              "scroll-mt-24 overflow-hidden rounded-2xl border bg-white shadow-[0_14px_40px_-24px_rgba(17,17,17,0.16)] transition-all duration-500 ease-out md:col-span-5",
              highlightQuote
                ? "scale-[1.01] border-[#ee0033] ring-2 ring-[#ee0033]/25"
                : "border-[#ee0033]/15"
            )}
          >
            {/* Module WiFi visual */}
            <div className="border-b border-line bg-gradient-to-b from-[#fff7f8] to-white px-5 pt-5 pb-4">
              <div className="relative mx-auto aspect-[16/10] w-full max-w-[300px]">
                <Image
                  src={selectedNeed.image}
                  alt={selectedNeed.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 300px"
                  className={cn(
                    "object-contain",
                    selectedNeed.id === "wide-coverage"
                      ? "mix-blend-multiply brightness-[1.12] contrast-[1.05]"
                      : "drop-shadow-[0_14px_20px_rgba(17,17,17,0.14)]"
                  )}
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-block rounded-full bg-[#ee0033] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  {selectedNeed.title}
                </span>
                <p className="text-xs font-medium text-body">
                  {selectedNeed.imageCaption}
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              {verifiedZone ? (
                <div className="animate-in fade-in slide-in-from-right-3 duration-300">
                  <div className="mb-3 flex items-center justify-between md:hidden">
                    <button
                      type="button"
                      onClick={handleBackToForm}
                      className="text-xs font-semibold text-[#ee0033] hover:underline"
                    >
                      ← Quay lại chỉnh sửa
                    </button>
                  </div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#ee0033] uppercase">
                        Báo giá dự kiến
                      </p>
                      <p className="mt-0.5 text-xs text-body sm:text-sm">
                        <strong className="text-ink">
                          {verifiedZone === "noi-thanh"
                            ? "Nội thành / Quận"
                            : "Ngoại thành / Xã"}
                        </strong>
                        {verifiedAddress ? ` · ${verifiedAddress}` : ""}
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
                        verifiedZone === "noi-thanh"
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
                              <p className="text-xs text-body">
                                {plan.equipment}
                              </p>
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
                                {cycle > 1
                                  ? " (ưu đãi đóng trước)"
                                  : " lắp đặt"}
                              </span>
                              <span className="font-medium text-ink">
                                {formatVnd(installFee)}
                              </span>
                            </div>
                            {cycle === 12 ? (
                              <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                                <Gift
                                  className="size-3.5 shrink-0"
                                  aria-hidden
                                />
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
                              <CheckCircle2
                                className="size-3.5"
                                aria-hidden
                              />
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
                              <MessageCircle
                                className="size-3.5"
                                aria-hidden
                              />
                              Zalo
                            </a>
                          </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-xl border border-dashed border-[#ee0033]/30 bg-[#fff8f9] p-4">
                    <p className="text-sm font-semibold text-ink">
                      Nhập địa chỉ để xem báo giá chính xác
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-body sm:text-sm">
                      Giá cước Internet Viettel khác nhau giữa khu vực{" "}
                      <strong className="text-ink">Nội thành / Quận</strong> và{" "}
                      <strong className="text-ink">Ngoại thành / Xã</strong>.
                      Hãy nhập địa chỉ lắp đặt ở cột bên trái và bấm{" "}
                      <strong className="text-[#ee0033]">
                        Tính chi phí lắp đặt ngay
                      </strong>
                      .
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs text-body sm:text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-[#ee0033]"
                        aria-hidden
                      />
                      <span>
                        Tự động nhận diện khu vực và đề xuất gói{" "}
                        <strong className="text-ink">
                          {selectedNeed.plans.map((p) => p.code).join(", ")}
                        </strong>{" "}
                        phù hợp nhu cầu.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-[#ee0033]"
                        aria-hidden
                      />
                      <span>
                        Hiển thị chi tiết tiền cước, phí hòa mạng ưu đãi đóng
                        trước và ưu đãi tặng Camera (nếu có).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-[#ee0033]"
                        aria-hidden
                      />
                      <span>
                        Không cần nhập số điện thoại để tra cứu giá dự kiến.
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
