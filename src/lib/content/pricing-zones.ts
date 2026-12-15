import { provinces } from "@/lib/content/provinces";

export type AreaZone = "ngoai-thanh" | "noi-thanh";

export type PricingZoneResult =
  | {
      ok: true;
      zone: AreaZone;
      provinceCode?: string;
      displayAddress: string;
      zoneLabel: string;
    }
  | {
      ok: false;
      error: string;
    };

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

const HANOI_CODE = "01";
const HCM_CODE = "79";
const DANANG_CODE = "48";
const HAIPHONG_CODE = "31";
const CANTHO_CODE = "92";

/** Tên khu vực đô thị cũ (quận) — fallback khi người dùng không ghi chữ "Phường". */
const LEGACY_URBAN_KEYWORDS = [
  // Hà Nội
  "ba dinh",
  "hoan kiem",
  "dong da",
  "hai ba trung",
  "cau giay",
  "thanh xuan",
  "tay ho",
  "hoang mai",
  "long bien",
  "bac tu liem",
  "nam tu liem",
  "ha dong",
  // TP.HCM
  "quan 1",
  "quan 2",
  "quan 3",
  "quan 4",
  "quan 5",
  "quan 6",
  "quan 7",
  "quan 8",
  "quan 9",
  "quan 10",
  "quan 11",
  "quan 12",
  "q1",
  "q2",
  "q3",
  "q4",
  "q5",
  "q6",
  "q7",
  "q8",
  "q9",
  "q10",
  "q11",
  "q12",
  "q.1",
  "q.2",
  "q.3",
  "q.4",
  "q.5",
  "q.6",
  "q.7",
  "q.8",
  "q.9",
  "q.10",
  "q.11",
  "q.12",
  "binh thanh",
  "tan binh",
  "tan phu",
  "phu nhuan",
  "go vap",
  "binh tan",
  "thu duc",
  // Đà Nẵng / Hải Phòng / Cần Thơ (khu đô thị cũ)
  "hai chau",
  "thanh khe",
  "son tra",
  "ngu hanh son",
  "lien chieu",
  "cam le",
  "hong bang",
  "ngo quyen",
  "le chan",
  "hai an",
  "kien an",
  "do son",
  "duong kinh",
  "ninh kieu",
  "binh thuy",
  "cai rang",
  "o mon",
  "thot not",
];

/**
 * Rule B (kênh bán): Bình Dương + Bà Rịa – Vũng Tàu (đã sáp nhập HCM)
 * → báo giá Nội thành / đô thị HCM mở rộng.
 */
const SALES_HCM_NOI_THANH_KEYWORDS = [
  "binh duong",
  "thu dau mot",
  "di an",
  "thuan an",
  "tan uyen",
  "ben cat",
  "bau bang",
  "bac tan uyen",
  "phu giao",
  "dau tieng",
  "ba ria",
  "vung tau",
  "ba ria vung tau",
  "long dien",
  "dat do",
  "xuyen moc",
  "chau duc",
  "phu my",
  "con dao",
];

/** Tên khu vực nông thôn / ngoại ô cũ (huyện) — fallback → ngoại thành. */
const LEGACY_RURAL_KEYWORDS = [
  // Hà Nội
  "dong anh",
  "gia lam",
  "soc son",
  "thanh tri",
  "hoai duc",
  "dan phuong",
  "chuong my",
  "quoc oai",
  "thach that",
  "thuong tin",
  "phu xuyen",
  "ung hoa",
  "my duc",
  "ba vi",
  "phuc tho",
  "me linh",
  "son tay",
  "thanh oai",
  // Ngoại ô HCM (không gồm BD / BR-VT — xem SALES_HCM_NOI_THANH)
  "binh chanh",
  "hoc mon",
  "cu chi",
  "nha be",
  "can gio",
  // Đà Nẵng / Hải Phòng / Cần Thơ ngoại ô cũ
  "hoa vang",
  "thuy nguyen",
  "an duong",
  "an lao",
  "kien thuy",
  "phong dien",
  "co do",
  "thoi lai",
  "vinh thanh",
];

const HCM_LOCALITY_KEYWORDS = [
  "quan 1",
  "quan 2",
  "quan 3",
  "quan 4",
  "quan 5",
  "quan 6",
  "quan 7",
  "quan 8",
  "quan 9",
  "quan 10",
  "quan 11",
  "quan 12",
  "binh thanh",
  "tan binh",
  "tan phu",
  "phu nhuan",
  "go vap",
  "binh tan",
  "thu duc",
  "binh chanh",
  "hoc mon",
  "cu chi",
  "nha be",
  "can gio",
  "binh duong",
  "thu dau mot",
  "di an",
  "thuan an",
  "ba ria",
  "vung tau",
  "ben nghe",
  "ben thanh",
  "tan phong",
  "hiep phu",
  "thao dien",
];

const HANOI_LOCALITY_KEYWORDS = [
  "ba dinh",
  "hoan kiem",
  "dong da",
  "hai ba trung",
  "cau giay",
  "thanh xuan",
  "tay ho",
  "hoang mai",
  "long bien",
  "bac tu liem",
  "nam tu liem",
  "ha dong",
  "dong anh",
  "gia lam",
  "soc son",
  "dich vong",
  "my dinh",
];

const DANANG_KEYWORDS = [
  "hai chau",
  "thanh khe",
  "son tra",
  "ngu hanh son",
  "lien chieu",
  "cam le",
  "hoa vang",
  "quang nam",
  "tam ky",
  "hoi an",
  "dien ban",
  "nui thanh",
];

const HAIPHONG_KEYWORDS = [
  "hong bang",
  "ngo quyen",
  "le chan",
  "hai an",
  "kien an",
  "do son",
  "duong kinh",
  "thuy nguyen",
  "an duong",
  "an lao",
  "kien thuy",
  "hai duong",
  "chi linh",
  "kinh mon",
];

const CANTHO_KEYWORDS = [
  "ninh kieu",
  "binh thuy",
  "cai rang",
  "o mon",
  "thot not",
  "phong dien",
  "co do",
  "thoi lai",
  "vinh thanh",
  "hau giang",
  "soc trang",
  "vi thanh",
  "nga bay",
];

const HANOI_ALIASES = ["ha noi", "hn", "tp ha noi", "thanh pho ha noi"];
const HCM_ALIASES = [
  "ho chi minh",
  "tp hcm",
  "tphcm",
  "hcm",
  "sai gon",
  "thanh pho ho chi minh",
  "tp ho chi minh",
];

const PROVINCE_MATCH_LIST: { code: string; alias: string }[] = [
  ...provinces.flatMap((p) => [
    { code: p.code, alias: normalizeText(p.name) },
    ...(p.formerNames ?? []).map((name) => ({
      code: p.code,
      alias: normalizeText(name),
    })),
  ]),
  { code: HCM_CODE, alias: "tp hcm" },
  { code: HCM_CODE, alias: "tphcm" },
  { code: HCM_CODE, alias: "hcm" },
  { code: HCM_CODE, alias: "sai gon" },
  { code: HANOI_CODE, alias: "hn" },
  { code: HANOI_CODE, alias: "tp ha noi" },
];

/**
 * Phân vùng giá theo kênh bán (rule B) + địa giới:
 * 1) Bình Dương / BR-VT → Nội thành (HCM mở rộng)
 * 2) Phường / quận → nội; Xã / huyện / đặc khu → ngoại
 * 3) Fallback tên khu vực đô thị / ngoại ô cũ
 */
export function detectAdminZone(normalized: string): AreaZone | null {
  // 1) Kênh bán: BD + BR-VT = nội thành
  if (
    SALES_HCM_NOI_THANH_KEYWORDS.some((kw) => matchesKeyword(normalized, kw))
  ) {
    return "noi-thanh";
  }

  // 2) Theo loại đơn vị hành chính
  if (matchesKeyword(normalized, "phuong")) return "noi-thanh";
  if (matchesKeyword(normalized, "dac khu")) return "ngoai-thanh";
  if (matchesKeyword(normalized, "thi tran")) return "ngoai-thanh";
  if (matchesKeyword(normalized, "xa")) return "ngoai-thanh";

  // 3) Legacy: "quận" → đô thị; "huyện" → nông thôn
  if (
    matchesKeyword(normalized, "quan") ||
    /\bq\.?\s*\d{1,2}\b/.test(normalized) ||
    /\bq\d{1,2}\b/.test(normalized)
  ) {
    return "noi-thanh";
  }
  if (matchesKeyword(normalized, "huyen")) return "ngoai-thanh";

  // 4) Fallback tên khu vực cũ
  if (LEGACY_URBAN_KEYWORDS.some((kw) => matchesKeyword(normalized, kw))) {
    return "noi-thanh";
  }
  if (LEGACY_RURAL_KEYWORDS.some((kw) => matchesKeyword(normalized, kw))) {
    return "ngoai-thanh";
  }

  return null;
}

export function detectProvinceFromAddress(rawAddress: string): string | null {
  const normalized = normalizeText(rawAddress);
  if (normalized.length < 3) return null;

  for (const item of PROVINCE_MATCH_LIST) {
    if (matchesKeyword(normalized, item.alias)) {
      return item.code;
    }
  }

  if (HCM_LOCALITY_KEYWORDS.some((kw) => matchesKeyword(normalized, kw))) {
    return HCM_CODE;
  }

  if (HANOI_LOCALITY_KEYWORDS.some((kw) => matchesKeyword(normalized, kw))) {
    return HANOI_CODE;
  }

  if (DANANG_KEYWORDS.some((kw) => matchesKeyword(normalized, kw))) {
    return DANANG_CODE;
  }
  if (HAIPHONG_KEYWORDS.some((kw) => matchesKeyword(normalized, kw))) {
    return HAIPHONG_CODE;
  }
  if (CANTHO_KEYWORDS.some((kw) => matchesKeyword(normalized, kw))) {
    return CANTHO_CODE;
  }

  return null;
}

function zoneLabelFor(zone: AreaZone, provinceName: string): string {
  if (zone === "noi-thanh") {
    return `Nội thành (${provinceName})`;
  }
  return `Ngoại thành (${provinceName})`;
}

export function resolvePricingZone(
  provinceCode: string,
  rawAddress: string
): PricingZoneResult {
  const cleaned = rawAddress.trim().replace(/\s+/g, " ");
  const normalized = normalizeText(cleaned);

  if (!cleaned) {
    return {
      ok: false,
      error:
        "Vui lòng nhập địa chỉ lắp đặt cụ thể (VD: Bình Dương, Thủ Đức hoặc Phường Tân Phong, Hồ Chí Minh).",
    };
  }

  const words = normalized.split(" ").filter((w) => w.length >= 2);
  const detectedFromText = detectProvinceFromAddress(cleaned);
  // Cho phép 1 từ nếu đã nhận ra tỉnh/TP (VD: "Pleiku", "Vinh") hoặc đã chọn dropdown
  if (
    cleaned.length < 3 ||
    (words.length < 2 && !provinceCode && !detectedFromText)
  ) {
    return {
      ok: false,
      error:
        "Địa chỉ chưa đầy đủ. Vui lòng nhập rõ khu vực (VD: Bình Dương, Quận 7, Xã Củ Chi…).",
    };
  }

  const effectiveProvinceCode = provinceCode || detectedFromText || "";
  const selectedProvince = provinces.find(
    (p) => p.code === effectiveProvinceCode
  );

  if (!selectedProvince) {
    return {
      ok: false,
      error:
        "Chưa nhận diện được tỉnh/thành. Vui lòng chọn Tỉnh/TP hoặc nhập rõ Phường/Xã theo 34 tỉnh/thành.",
    };
  }

  const alreadyHasProvince =
    matchesKeyword(normalized, normalizeText(selectedProvince.name)) ||
    (selectedProvince.formerNames ?? []).some((name) =>
      matchesKeyword(normalized, normalizeText(name))
    ) ||
    (selectedProvince.code === HCM_CODE &&
      HCM_ALIASES.some((a) => matchesKeyword(normalized, a))) ||
    (selectedProvince.code === HANOI_CODE &&
      HANOI_ALIASES.some((a) => matchesKeyword(normalized, a)));

  const displayAddress = alreadyHasProvince
    ? cleaned
    : `${cleaned}, ${selectedProvince.name}`;

  let zone = detectAdminZone(normalized);

  // Tỉnh/TP ngoài Hà Nội & HCM: mặc định ngoại thành (nhóm 32 tỉnh Viettel)
  if (
    !zone &&
    selectedProvince.code !== HANOI_CODE &&
    selectedProvince.code !== HCM_CODE
  ) {
    zone = "ngoai-thanh";
  }

  if (!zone) {
    return {
      ok: false,
      error:
        "Chưa xác định nội/ngoại thành. Thử ghi rõ hơn (VD: Bình Dương, Phường Tân Phong, Quận 7 hoặc Xã Củ Chi).",
    };
  }

  const provinceDisplay =
    selectedProvince.code === HCM_CODE
      ? "TP. Hồ Chí Minh"
      : selectedProvince.name;

  return {
    ok: true,
    zone,
    provinceCode: selectedProvince.code,
    displayAddress,
    zoneLabel: zoneLabelFor(zone, provinceDisplay),
  };
}
