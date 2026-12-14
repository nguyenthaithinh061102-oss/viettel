"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Gamepad2,
  Gift,
  Home,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { usePublicContact } from "@/components/site/package-edits-provider";
import {
  detectProvinceFromAddress,
  resolvePricingZone,
  type AreaZone,
} from "@/lib/content/pricing-zones";
import { seedImages } from "@/lib/content/promo-images";
import { provinces } from "@/lib/content/provinces";
import { cn } from "@/lib/utils";

type NeedId = "standard" | "high-speed" | "wide-coverage";
type BillingCycle = 1 | 6 | 12;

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
          "Bạn sẽ được tặng Camera miễn phí khi đăng ký gói cước này.",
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
          "Bạn sẽ được tặng Camera miễn phí khi đăng ký gói cước này.",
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
        cameraPromo:
          "Bạn sẽ được tặng Camera miễn phí khi đăng ký gói cước này.",
        note: "Phù hợp nhà 1–2 tầng, 2–3 phòng",
      },
      {
        code: "MESHVT2",
        slug: "meshvt2-t",
        speed: "500 Mbps – 1 Gbps",
        equipment: "ONT Wi-Fi 6 + 2 Home WiFi Mesh",
        monthlyNgoaiThanh: 245_000,
        monthlyNoiThanh: 289_000,
        cameraPromo:
          "Bạn sẽ được tặng Camera miễn phí khi đăng ký gói cước này.",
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

function formatVnd(amount: number) {
  return `${amount.toLocaleString("vi-VN")}đ`;
}

function normalizeSearch(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .trim();
}

const FEATURED_PROVINCE_CODES = ["01", "79", "48", "92"];

function ProvinceDropdown({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (code: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selected = useMemo(
    () => provinces.find((p) => p.code === value) ?? null,
    [value]
  );

  const filtered = useMemo(() => {
    const q = normalizeSearch(query);
    if (!q) return provinces;
    return provinces.filter((p) => normalizeSearch(p.name).includes(q));
  }, [query]);

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();

    function handleOutside(e: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  function selectProvince(code: string) {
    onChange(code);
    setOpen(false);
    setQuery("");
  }

  return (
    <div ref={wrapperRef} className="relative sm:col-span-5">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex h-11 w-full items-center justify-between gap-2 rounded-xl border bg-[#fcfbfa] px-3.5 text-left text-sm transition focus:outline-none",
          open
            ? "border-[#ee0033] bg-white ring-2 ring-[#ee0033]/15"
            : "border-line hover:border-[#ee0033]/40 hover:bg-white"
        )}
      >
        <span
          className={cn(
            "truncate",
            selected ? "font-medium text-ink" : "text-body/70"
          )}
        >
          {selected ? selected.name : "Chọn Tỉnh / TP..."}
        </span>
        <span className="flex shrink-0 items-center gap-1">
          {selected ? (
            <span
              role="button"
              tabIndex={0}
              aria-label="Xóa Tỉnh / TP đã chọn"
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.stopPropagation();
                  onChange("");
                }
              }}
              className="rounded-full p-0.5 text-body/70 transition hover:bg-[#f3f1ee] hover:text-ink"
            >
              <X className="size-3.5" aria-hidden />
            </span>
          ) : null}
          <ChevronDown
            aria-hidden
            className={cn(
              "size-4 text-body/70 transition-transform duration-200",
              open && "rotate-180 text-[#ee0033]"
            )}
          />
        </span>
      </button>

      {open ? (
        <div
          role="listbox"
          aria-label="Danh sách Tỉnh / Thành phố"
          className="animate-in fade-in zoom-in-95 absolute top-[calc(100%+6px)] right-0 left-0 z-40 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_18px_40px_-16px_rgba(17,17,17,0.22)] duration-150"
        >
          <div className="border-b border-line p-2.5">
            <div className="relative">
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-body/60"
              />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm tỉnh / thành phố..."
                className="h-9 w-full rounded-lg border border-line bg-[#fcfbfa] pr-3 pl-8 text-xs text-ink placeholder:text-body/60 focus:border-[#ee0033] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>

            {!query.trim() ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {FEATURED_PROVINCE_CODES.map((code) => {
                  const item = provinces.find((p) => p.code === code);
                  if (!item) return null;
                  const active = value === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => selectProvince(item.code)}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-medium transition",
                        active
                          ? "bg-[#ee0033] text-white"
                          : "bg-[#f5f3f0] text-ink hover:bg-[#ffe4ea] hover:text-[#ee0033]"
                      )}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="max-h-56 overflow-y-auto p-1.5">
            {filtered.length > 0 ? (
              filtered.map((item) => {
                const active = value === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => selectProvince(item.code)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition",
                      active
                        ? "bg-[#fff1f4] font-semibold text-[#ee0033]"
                        : "text-ink hover:bg-[#f7f5f2]"
                    )}
                  >
                    <span className="truncate">{item.name}</span>
                    {active ? (
                      <Check
                        className="size-4 shrink-0 text-[#ee0033]"
                        aria-hidden
                      />
                    ) : null}
                  </button>
                );
              })
            ) : (
              <p className="px-3 py-4 text-center text-xs text-body">
                Không tìm thấy tỉnh/thành phù hợp.
              </p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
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

  const [provinceCode, setProvinceCode] = useState("");
  const [provinceManual, setProvinceManual] = useState(false);
  const [address, setAddress] = useState("");
  const [verifiedZone, setVerifiedZone] = useState<AreaZone | null>(null);
  const [verifiedZoneLabel, setVerifiedZoneLabel] = useState("");
  const [verifiedAddress, setVerifiedAddress] = useState("");
  const [addressError, setAddressError] = useState<string | null>(null);
  const [need, setNeed] = useState<NeedId>("standard");
  const [cycle, setCycle] = useState<BillingCycle>(1);
  const [highlightQuote, setHighlightQuote] = useState(false);

  const selectedNeed = useMemo(
    () => NEED_OPTIONS.find((item) => item.id === need) ?? NEED_OPTIONS[0],
    [need]
  );

  function resetVerified() {
    setAddressError(null);
    if (verifiedZone !== null) {
      setVerifiedZone(null);
      setVerifiedZoneLabel("");
      setVerifiedAddress("");
    }
  }

  function handleProvinceChange(value: string) {
    setProvinceCode(value);
    setProvinceManual(Boolean(value));
    resetVerified();
  }

  function handleAddressChange(value: string) {
    setAddress(value);
    resetVerified();
    if (!provinceManual) {
      const detected = detectProvinceFromAddress(value);
      if (detected) {
        setProvinceCode(detected);
      } else if (!value.trim()) {
        setProvinceCode("");
      }
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = resolvePricingZone(provinceCode, address);
    if (!result.ok) {
      setVerifiedZone(null);
      setVerifiedZoneLabel("");
      setVerifiedAddress("");
      setAddressError(result.error);
      return;
    }

    if (result.provinceCode && result.provinceCode !== provinceCode) {
      setProvinceCode(result.provinceCode);
    }

    setAddressError(null);
    setVerifiedZone(result.zone);
    setVerifiedZoneLabel(result.zoneLabel);
    setVerifiedAddress(result.displayAddress);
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
        "scroll-mt-24 border-t border-line bg-[#faf7f4] py-10 sm:scroll-mt-20 sm:py-16",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1264px] px-4 md:px-12">
        <div className="mb-5 flex flex-col gap-1.5 sm:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#ee0033] sm:text-3xl">
              Tính chi phí lắp WiFi Viettel
            </h2>
            <p className="mt-1 text-sm text-body sm:text-base">
              Tra cứu miễn phí – Biết trước chi phí – Không đặt cọc
            </p>
          </div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-body sm:text-sm">
            <Lock className="size-3.5 shrink-0 text-[#ee0033]" aria-hidden />
            Không cần cung cấp số điện thoại để xem giá
          </p>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex flex-nowrap items-start gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-12 md:gap-6 md:overflow-visible"
        >
          {/* Left column: 3-step form */}
          <div
            ref={formRef}
            className="w-full shrink-0 snap-start rounded-2xl border border-[#ee0033]/12 bg-white p-4 shadow-[0_14px_40px_-24px_rgba(17,17,17,0.16)] sm:p-7 md:col-span-7 md:w-auto"
          >
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Step 1: Address */}
              <div>
                <div className="mb-2 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                  <label
                    htmlFor={`${id}-address`}
                    className="text-sm font-semibold text-ink"
                  >
                    1. Địa chỉ lắp đặt
                  </label>
                  <div
                    className="inline-flex w-fit rounded-full bg-[#f5f3f0] p-0.5 text-[11px] sm:text-xs"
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
                      Ngoại thành / Tỉnh
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 font-medium transition",
                        verifiedZone === "noi-thanh"
                          ? "bg-[#ee0033] text-white shadow-xs"
                          : "text-body/70"
                      )}
                    >
                      Nội thành (HN & HCM)
                    </span>
                  </div>
                </div>
                <div className="grid gap-2 sm:grid-cols-12">
                  <ProvinceDropdown
                    id={`${id}-province`}
                    value={provinceCode}
                    onChange={handleProvinceChange}
                  />
                  <div className="relative sm:col-span-7">
                    <MapPin
                      aria-hidden
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#ee0033]"
                    />
                    <input
                      id={`${id}-address`}
                      type="text"
                      value={address}
                      onChange={(e) => handleAddressChange(e.target.value)}
                      placeholder="VD: Phường Hiệp Phú, Thủ Đức..."
                      aria-invalid={Boolean(addressError)}
                      className={cn(
                        "h-11 w-full rounded-xl border bg-[#fcfbfa] pr-4 pl-10 text-sm text-ink placeholder:text-body/60 focus:bg-white focus:ring-2 focus:outline-none",
                        addressError
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
                          : "border-line focus:border-[#ee0033] focus:ring-[#ee0033]/15"
                      )}
                    />
                  </div>
                </div>
                {addressError ? (
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
                    <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                    <span>{addressError}</span>
                  </p>
                ) : (
                  <p className="mt-1.5 text-xs text-body">
                    Bảng giá Nội thành chỉ áp dụng cho các quận nội thành Hà Nội
                    & TP.HCM; các khu vực khác áp dụng giá Ngoại thành / Tỉnh.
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
                          "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition sm:gap-3.5 sm:p-4",
                          active
                            ? "border-[#ee0033]/70 bg-[#fff5f7] shadow-[0_6px_20px_-14px_rgba(238,0,51,0.45)]"
                            : "border-line bg-white hover:border-[#ee0033]/30 hover:bg-[#fcfbfa]"
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-xl transition sm:size-10",
                            active
                              ? "bg-[#ffe4ea] text-[#ee0033]"
                              : "bg-[#fff1f4] text-[#ee0033]/80"
                          )}
                        >
                          <Icon className="size-4 sm:size-5" aria-hidden />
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
                <p className="mb-2 text-sm font-semibold text-ink sm:mb-2.5">
                  3. Hình thức đóng cước
                </p>
                <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
                  {BILLING_OPTIONS.map((opt) => {
                    const active = cycle === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setCycle(opt.value)}
                        className={cn(
                          "flex items-center justify-center gap-1 rounded-full px-2 py-2 text-xs font-medium whitespace-nowrap transition sm:px-4 sm:text-sm",
                          active
                            ? "bg-[#111] text-white shadow-xs"
                            : "bg-[#f3f1ee] text-body hover:bg-[#e8e4df] hover:text-ink"
                        )}
                      >
                        <span>{opt.label}</span>
                        {opt.value === 12 ? (
                          <span
                            className={cn(
                              "rounded-full px-1.5 py-0.5 text-[10px] font-semibold sm:text-[11px]",
                              active
                                ? "bg-[#ee0033] text-white"
                                : "bg-[#ffe4ea] text-[#ee0033]"
                            )}
                          >
                            +1T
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
                <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="size-3.5 shrink-0" aria-hidden />
                  Cam kết không phát sinh bất kỳ chi phí nào khác
                </p>
              </div>
            </form>
          </div>

          {/* Right column: Module WiFi visual + verified quote */}
          <div
            ref={resultRef}
            className={cn(
              "w-full shrink-0 snap-start scroll-mt-24 overflow-hidden rounded-2xl border bg-white shadow-[0_14px_40px_-24px_rgba(17,17,17,0.16)] transition-all duration-500 ease-out md:col-span-5 md:w-auto",
              highlightQuote
                ? "scale-[1.01] border-[#ee0033] ring-2 ring-[#ee0033]/25"
                : "border-[#ee0033]/15"
            )}
          >
            {/* Module WiFi visual */}
            <div className="border-b border-line bg-gradient-to-b from-[#fff7f8] to-white px-4 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4">
              <div className="relative mx-auto aspect-[16/9] w-full max-w-[200px] sm:aspect-[16/10] sm:max-w-[300px]">
                <Image
                  src={selectedNeed.image}
                  alt={selectedNeed.imageAlt}
                  fill
                  sizes="(max-width: 768px) 200px, 300px"
                  className={cn(
                    "object-contain",
                    selectedNeed.id === "wide-coverage"
                      ? "mix-blend-multiply brightness-[1.12] contrast-[1.05]"
                      : "drop-shadow-[0_14px_20px_rgba(17,17,17,0.14)]"
                  )}
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5 sm:mt-3 sm:gap-2">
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
                <div className="animate-in fade-in slide-in-from-right-3 space-y-5 duration-300">
                  <div className="flex items-center justify-between md:hidden">
                    <button
                      type="button"
                      onClick={handleBackToForm}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#fff1f4] px-2.5 py-1.5 text-xs font-semibold text-[#ee0033] transition hover:bg-[#ffe4ea]"
                    >
                      ← Sửa thông tin
                    </button>
                  </div>

                  <div className="space-y-3 border-b border-line pb-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1.5">
                        <p className="text-xs font-semibold tracking-wide text-[#ee0033] uppercase">
                          Báo giá dự kiến
                        </p>
                        <p className="text-sm font-semibold text-ink">
                          {verifiedZoneLabel ||
                            (verifiedZone === "noi-thanh"
                              ? "Nội thành (HN & HCM)"
                              : "Ngoại thành / Tỉnh")}
                        </p>
                        {verifiedAddress ? (
                          <p className="text-xs leading-relaxed text-body sm:text-sm">
                            {verifiedAddress}
                          </p>
                        ) : null}
                      </div>
                      <span className="shrink-0 rounded-full bg-[#fff1f4] px-3 py-1.5 text-xs font-semibold text-[#ee0033]">
                        {cycle === 1
                          ? "Hàng tháng"
                          : cycle === 6
                            ? "Đóng 6 tháng"
                            : "Đóng 12 tháng (+1T)"}
                      </span>
                    </div>

                    {verifiedZone === "noi-thanh" ? (
                      <p className="rounded-xl border border-line bg-[#fcfbfa] px-3.5 py-3 text-xs leading-relaxed text-body">
                        Áp dụng bảng giá{" "}
                        <strong className="text-ink">
                          Nội thành Hà Nội / TP.HCM
                        </strong>{" "}
                        theo chính sách hạ tầng niêm yết của Viettel (đã gồm
                        VAT).
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-5">
                    {selectedNeed.plans.map((plan) => {
                      const monthly =
                        verifiedZone === "noi-thanh"
                          ? plan.monthlyNoiThanh
                          : plan.monthlyNgoaiThanh;
                      const prepayTotal = monthly * cycle;
                      const installFee = INSTALL_FEE_BY_CYCLE[cycle];
                      const firstPayment = prepayTotal + installFee;
                      const firstPaymentLabel =
                        cycle === 1
                          ? "Chi phí tháng đầu"
                          : `Chi phí đóng trước lần đầu (${cycle} tháng)`;
                      const nextMonthsLabel =
                        cycle === 1
                          ? "Các tháng sau"
                          : "Các tháng sau khi hết kỳ";

                      return (
                        <div
                          key={plan.code}
                          className="space-y-4 rounded-2xl border border-[#ee0033]/20 bg-[#fffafa] p-4 sm:p-5"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0 space-y-1.5">
                              <span className="inline-flex items-center rounded-md bg-[#ee0033] px-2 py-0.5 text-xs font-bold text-white">
                                {plan.code}
                              </span>
                              <p className="text-base font-bold text-ink sm:text-lg">
                                {plan.speed}
                              </p>
                              <p className="text-xs leading-relaxed text-body sm:text-sm">
                                {plan.equipment}
                              </p>
                              {plan.note ? (
                                <p className="text-xs font-medium text-[#ee0033]">
                                  {plan.note}
                                </p>
                              ) : null}
                            </div>
                            <div className="shrink-0 text-right">
                              <p className="text-xl font-bold text-[#ee0033]">
                                {formatVnd(monthly)}
                              </p>
                              <p className="mt-0.5 text-[11px] text-body">
                                /tháng (đã VAT)
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2.5 rounded-xl border border-line/80 bg-white px-3.5 py-3.5 text-xs sm:px-4 sm:text-sm">
                            <p className="text-[11px] font-semibold tracking-wide text-body uppercase">
                              Chi tiết thanh toán
                            </p>
                            <div className="flex justify-between gap-3 text-body">
                              <span>Tiền cước ({cycle} tháng)</span>
                              <span className="shrink-0 font-medium text-ink">
                                {formatVnd(prepayTotal)}
                              </span>
                            </div>
                            <div className="flex justify-between gap-3 text-body">
                              <span>
                                Phí hòa mạng
                                {cycle > 1
                                  ? " (ưu đãi đóng trước)"
                                  : " lắp đặt"}
                              </span>
                              <span className="shrink-0 font-medium text-ink">
                                {formatVnd(installFee)}
                              </span>
                            </div>
                            {cycle === 12 ? (
                              <div className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-2 text-xs font-medium text-emerald-700">
                                <Gift
                                  className="size-3.5 shrink-0"
                                  aria-hidden
                                />
                                Tặng thêm 1 tháng sử dụng (tổng 13 tháng)
                              </div>
                            ) : null}
                          </div>

                          <div className="space-y-3 rounded-xl border border-[#ee0033]/15 bg-white px-3.5 py-3.5 sm:px-4">
                            <div className="flex items-baseline justify-between gap-3">
                              <span className="text-sm font-semibold text-ink">
                                {firstPaymentLabel}
                              </span>
                              <span className="shrink-0 text-lg font-bold text-[#ee0033]">
                                {formatVnd(firstPayment)}
                              </span>
                            </div>
                            <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-line pt-3 text-sm text-body">
                              <span>{nextMonthsLabel}</span>
                              <span className="shrink-0 font-semibold text-ink">
                                {formatVnd(monthly)}
                                <span className="text-[11px] font-normal text-body">
                                  /tháng
                                </span>
                              </span>
                            </div>
                            <p className="flex items-start gap-2 rounded-lg bg-emerald-50 px-3 py-2.5 text-xs font-medium leading-relaxed text-emerald-700">
                              <CheckCircle2
                                className="mt-0.5 size-3.5 shrink-0"
                                aria-hidden
                              />
                              Cam kết không phát sinh bất kỳ chi phí nào khác
                            </p>
                          </div>

                          {plan.cameraPromo ? (
                            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-3 text-xs leading-relaxed text-amber-900">
                              <Camera
                                className="mt-0.5 size-4 shrink-0 text-amber-700"
                                aria-hidden
                              />
                              <span>
                                <strong>Bạn sẽ được tặng Camera miễn phí</strong>
                                {" khi đăng ký gói cước này."}
                              </span>
                            </div>
                          ) : null}

                          <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            <a
                              href={`tel:${tel}`}
                              className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#ee0033] px-3 text-sm font-semibold text-white transition hover:bg-[#d4002d]"
                            >
                              <Phone className="size-3.5" aria-hidden />
                              Gọi đăng ký
                            </a>
                            <a
                              href={`https://zalo.me/${contact.zalo}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#0068ff]/25 bg-[#0068ff]/5 px-3 text-sm font-semibold text-[#0068ff] transition hover:bg-[#0068ff]/10"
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
