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

const HANOI_INNER_DISTRICTS = [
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
  "noi thanh",
];

const HANOI_INNER_WARDS = [
  // Ba Đình
  "cong vi", "dien bien", "doi can", "giang vo", "kim ma", "lieu giai",
  "ngoc ha", "ngoc khanh", "nguyen trung truc", "phuc xa", "quan thanh",
  "thanh cong", "truc bach", "vinh phuc",
  // Hoàn Kiếm
  "chuong duong", "cua dong", "cua nam", "dong xuan", "hang bac", "hang bai",
  "hang bo", "hang bong", "hang buom", "hang dao", "hang gai", "hang ma",
  "hang trong", "ly thai to", "phan chu trinh", "phuc tan", "tran hung dao",
  "trang tien",
  // Đống Đa
  "cat linh", "hang bot", "kham thien", "khuong thuong", "kim lien",
  "lang ha", "lang thuong", "nam dong", "nga tu so", "o cho dua",
  "phuong lien", "phuong mai", "quoc tu giam", "thinh quang", "tho quan",
  "trung liet", "trung phung", "trung tu", "van chuong", "van mieu",
  // Hai Bà Trưng
  "bach dang", "bach khoa", "bach mai", "cau den", "dong mac", "dong nhan",
  "dong tam", "le dai hanh", "minh khai", "ngo thi nham", "nguyen du",
  "pham dinh ho", "pho hue", "quynh loi", "quynh mai", "thanh luong",
  "thanh nhan", "truong dinh", "vinh tuy",
  // Cầu Giấy
  "dich vong", "dich vong hau", "mai dich", "nghia do", "nghia tan",
  "quan hoa", "trung hoa", "yen hoa",
  // Thanh Xuân
  "ha dinh", "khuong dinh", "khuong mai", "khuong trung", "kim giang",
  "nhan chinh", "phuong liet", "thanh xuan bac", "thanh xuan nam",
  "thanh xuan trung", "thuong dinh",
  // Tây Hồ
  "buoi", "nhat tan", "phu thuong", "quang an", "thuy khue", "tu lien",
  "xuan la", "yen phu",
  // Hoàng Mai
  "dai kim", "dinh cong", "giap bat", "hoang liet", "hoang van thu",
  "linh nam", "mai dong", "tan mai", "thinh liet", "tuong mai", "vinh hung",
  "yen so",
  // Long Biên
  "bo de", "cu khoi", "duc giang", "gia thuy", "giang bien", "ngoc lam",
  "ngoc thuy", "phuc dong", "phuc loi", "sai dong", "thach ban",
  "thuong thanh", "viet hung",
  // Bắc Từ Liêm
  "co nhue", "dong ngac", "duc thang", "lien mac", "phu dien", "phuc dien",
  "tay tuu", "thuong cat", "thuy phuong", "xuan dinh", "xuan tao",
  // Nam Từ Liêm
  "cau dien", "dai mo", "me tri", "my dinh", "phu do", "phuong canh",
  "tay mo", "trung van", "xuan phuong",
  // Hà Đông
  "bien giang", "dong mai", "duong noi", "ha cau", "kien hung", "la khe",
  "mo lao", "phu la", "phu lam", "phu luong", "phuc la", "van phuc",
  "van quan", "yen nghia", "yet kieu",
];

const HANOI_OUTER_DISTRICTS = [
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
  "ngoai thanh",
  "huyen",
  "xa",
  "thi tran",
];

const HCM_INNER_DISTRICTS = [
  "quan 1", "quan 2", "quan 3", "quan 4", "quan 5", "quan 6",
  "quan 7", "quan 8", "quan 9", "quan 10", "quan 11", "quan 12",
  "q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "q10", "q11", "q12",
  "q.1", "q.2", "q.3", "q.4", "q.5", "q.6", "q.7", "q.8", "q.9", "q.10", "q.11", "q.12",
  "binh thanh", "tan binh", "tan phu", "phu nhuan", "go vap", "binh tan",
  "thu duc", "noi thanh",
];

const HCM_INNER_WARDS = [
  // Quận 1
  "ben nghe", "ben thanh", "cau kho", "cau ong lanh", "co giang", "da kao",
  "nguyen cu trinh", "nguyen thai binh", "pham ngu lao", "tan dinh",
  // Quận 3
  "vo thi sau", "ban co", "xuan hoa", "nhieu loc",
  // Quận 4, 5, 6, 8, 10, 11
  "xom chieu", "khanh hoi", "vinh hoi", "cho quan", "an dong", "cho lon",
  "binh tay", "binh tien", "binh phu", "phu lam", "chanh hung", "binh dong",
  "phu dinh", "dien hong", "vuon lai", "hoa hung", "minh phung", "binh thoi",
  "hoa binh", "phu tho",
  // Quận 7
  "binh thuan", "phu my", "phu thuan", "tan hung", "tan kieng", "tan phong",
  "tan phu", "tan quy", "tan thuan dong", "tan thuan tay", "phu my hung",
  // Quận 12
  "an phu dong", "dong hung thuan", "hiep thanh", "tan chanh hiep",
  "tan hung thuan", "tan thoi hiep", "tan thoi nhat", "thanh loc",
  "thanh xuan", "thoi an", "trung my tay",
  // TP. Thủ Đức (Q2, Q9, Thủ Đức cũ)
  "an khanh", "an loi dong", "an phu", "binh chieu", "binh tho",
  "binh trung dong", "binh trung tay", "cat lai", "hiep binh chanh",
  "hiep binh phuoc", "hiep phu", "linh chieu", "linh dong", "linh tay",
  "linh trung", "linh xuan", "long binh", "long phuoc", "long thanh my",
  "long truong", "phu huu", "phuoc binh", "phuoc long", "phuoc long a",
  "phuoc long b", "tam binh", "tam phu", "tang nhon phu", "tang nhon phu a",
  "tang nhon phu b", "thao dien", "thanh my loi", "thu thiem", "truong thanh",
  "truong tho",
  // Bình Thạnh
  "gia dinh", "binh loi trung", "binh quoi", "thanh da",
  // Gò Vấp
  "hanh thong", "an nhon", "thong tay hoi", "an hoi dong", "an hoi tay",
  // Tân Bình
  "tan son hoa", "tan son nhat", "bay hien", "tan hoa", "tan son",
  // Tân Phú
  "hiep tan", "hoa thanh", "phu thanh", "phu tho hoa", "phu trung",
  "son ky", "tan quy", "tan son nhi", "tan thanh", "tan thoi hoa", "tay thanh",
  // Bình Tân
  "an lac", "an lac a", "binh hung hoa", "binh hung hoa a", "binh hung hoa b",
  "binh tri dong", "binh tri dong a", "binh tri dong b", "tan tao", "tan tao a",
  // Phú Nhuận
  "duc nhuan", "cau kieu",
];

const HCM_OUTER_DISTRICTS = [
  "binh chanh", "hoc mon", "cu chi", "nha be", "can gio",
  "vinh loc", "tan kien", "tan tuc", "phong phu", "binh hung", "da phuoc",
  "ba diem", "xuan thoi", "thoi tam thon", "dong thanh", "nhi binh",
  "phuoc kien", "nhon duc", "hiep phuoc", "long thoi",
  "ngoai thanh", "huyen", "xa", "thi tran",
];

const DANANG_KEYWORDS = [
  "hai chau", "thanh khe", "son tra", "ngu hanh son", "lien chieu",
  "cam le", "hoa vang", "my an", "an hai", "hoa khanh", "hoa xuan",
];

const HAIPHONG_KEYWORDS = [
  "hong bang", "ngo quyen", "le chan", "hai an", "kien an", "do son",
  "duong kinh", "thuy nguyen", "an duong", "an lao", "kien thuy",
];

const CANTHO_KEYWORDS = [
  "ninh kieu", "binh thuy", "cai rang", "o mon", "thot not",
  "phong dien", "co do", "thoi lai", "vinh thanh",
];

const HANOI_ALIASES = ["ha noi", "hn", "tp ha noi"];
const HCM_ALIASES = ["ho chi minh", "tp hcm", "tphcm", "hcm", "sai gon"];

const PROVINCE_MATCH_LIST = [
  ...provinces.map((p) => ({ code: p.code, alias: normalizeText(p.name) })),
  { code: HCM_CODE, alias: "tp hcm" },
  { code: HCM_CODE, alias: "tphcm" },
  { code: HCM_CODE, alias: "hcm" },
  { code: HCM_CODE, alias: "sai gon" },
  { code: HANOI_CODE, alias: "hn" },
  { code: HANOI_CODE, alias: "tp ha noi" },
  { code: "75", alias: "binh duong" },
  { code: "79", alias: "ba ria" },
  { code: "79", alias: "vung tau" },
  { code: "80", alias: "long an" },
  { code: "82", alias: "tien giang" },
  { code: "86", alias: "ben tre" },
  { code: "86", alias: "tra vinh" },
  { code: "91", alias: "kien giang" },
  { code: "92", alias: "hau giang" },
  { code: "92", alias: "soc trang" },
  { code: "96", alias: "bac lieu" },
  { code: "37", alias: "nam dinh" },
  { code: "33", alias: "thai binh" },
  { code: "37", alias: "ha nam" },
  { code: "31", alias: "hai duong" },
  { code: "24", alias: "bac giang" },
  { code: "25", alias: "vinh phuc" },
  { code: "25", alias: "hoa binh" },
  { code: "15", alias: "yen bai" },
  { code: "08", alias: "ha giang" },
  { code: "19", alias: "bac kan" },
  { code: "44", alias: "quang binh" },
  { code: "48", alias: "quang nam" },
  { code: "52", alias: "binh dinh" },
  { code: "66", alias: "phu yen" },
  { code: "56", alias: "ninh thuan" },
  { code: "68", alias: "binh thuan" },
  { code: "51", alias: "kon tum" },
  { code: "68", alias: "dak nong" },
];

/**
 * Automatically detect province code from ward / district / province text.
 */
export function detectProvinceFromAddress(rawAddress: string): string | null {
  const normalized = normalizeText(rawAddress);
  if (normalized.length < 3) return null;

  // 1. Direct province name / alias match
  for (const item of PROVINCE_MATCH_LIST) {
    if (matchesKeyword(normalized, item.alias)) {
      return item.code;
    }
  }

  // 2. Match HCM districts / wards
  if (
    HCM_INNER_DISTRICTS.some(
      (kw) => kw !== "noi thanh" && matchesKeyword(normalized, kw)
    ) ||
    HCM_INNER_WARDS.some((kw) => matchesKeyword(normalized, kw)) ||
    HCM_OUTER_DISTRICTS.some(
      (kw) =>
        !["ngoai thanh", "huyen", "xa", "thi tran"].includes(kw) &&
        matchesKeyword(normalized, kw)
    )
  ) {
    return HCM_CODE;
  }

  // 3. Match Hanoi districts / wards
  if (
    HANOI_INNER_DISTRICTS.some(
      (kw) => kw !== "noi thanh" && matchesKeyword(normalized, kw)
    ) ||
    HANOI_INNER_WARDS.some((kw) => matchesKeyword(normalized, kw)) ||
    HANOI_OUTER_DISTRICTS.some(
      (kw) =>
        !["ngoai thanh", "huyen", "xa", "thi tran"].includes(kw) &&
        matchesKeyword(normalized, kw)
    )
  ) {
    return HANOI_CODE;
  }

  // 4. Match Da Nang / Hai Phong / Can Tho districts & wards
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
        "Vui lòng nhập địa chỉ lắp đặt cụ thể (VD: Phường Hiệp Phú, Thủ Đức hoặc Phường Mỹ Đình, Hà Nội).",
    };
  }

  const words = normalized.split(" ").filter((w) => w.length >= 2);
  if (cleaned.length < 4 || words.length < 2) {
    return {
      ok: false,
      error:
        "Địa chỉ chưa đầy đủ. Vui lòng nhập rõ Phường/Xã, Quận/Huyện để xác định đúng vùng giá.",
    };
  }

  const effectiveProvinceCode =
    provinceCode || detectProvinceFromAddress(cleaned) || "";
  const selectedProvince = provinces.find(
    (p) => p.code === effectiveProvinceCode
  );

  if (selectedProvince) {
    const alreadyHasProvince =
      matchesKeyword(normalized, normalizeText(selectedProvince.name)) ||
      (selectedProvince.code === HCM_CODE &&
        HCM_ALIASES.some((a) => matchesKeyword(normalized, a))) ||
      (selectedProvince.code === HANOI_CODE &&
        HANOI_ALIASES.some((a) => matchesKeyword(normalized, a)));

    const displayAddress = alreadyHasProvince
      ? cleaned
      : `${cleaned}, ${selectedProvince.name}`;

    if (selectedProvince.code === HANOI_CODE) {
      if (
        HANOI_INNER_DISTRICTS.some((kw) => matchesKeyword(normalized, kw)) ||
        HANOI_INNER_WARDS.some((kw) => matchesKeyword(normalized, kw))
      ) {
        return {
          ok: true,
          zone: "noi-thanh",
          provinceCode: HANOI_CODE,
          displayAddress,
          zoneLabel: "Nội thành (Hà Nội)",
        };
      }
      if (HANOI_OUTER_DISTRICTS.some((kw) => matchesKeyword(normalized, kw))) {
        return {
          ok: true,
          zone: "ngoai-thanh",
          provinceCode: HANOI_CODE,
          displayAddress,
          zoneLabel: "Ngoại thành (Hà Nội)",
        };
      }
      return {
        ok: false,
        error:
          "Tại Hà Nội, vui lòng nhập rõ tên Phường/Xã hoặc Quận/Huyện (VD: Phường Dịch Vọng, Cầu Giấy hoặc Xã Đông Anh) để phân biệt giá Nội thành / Ngoại thành.",
      };
    }

    if (selectedProvince.code === HCM_CODE) {
      if (
        HCM_INNER_DISTRICTS.some((kw) => matchesKeyword(normalized, kw)) ||
        HCM_INNER_WARDS.some((kw) => matchesKeyword(normalized, kw))
      ) {
        return {
          ok: true,
          zone: "noi-thanh",
          provinceCode: HCM_CODE,
          displayAddress,
          zoneLabel: "Nội thành (TP. Hồ Chí Minh)",
        };
      }
      if (HCM_OUTER_DISTRICTS.some((kw) => matchesKeyword(normalized, kw))) {
        return {
          ok: true,
          zone: "ngoai-thanh",
          provinceCode: HCM_CODE,
          displayAddress,
          zoneLabel: "Ngoại thành (TP. Hồ Chí Minh)",
        };
      }
      return {
        ok: false,
        error:
          "Tại TP. Hồ Chí Minh, vui lòng nhập rõ tên Phường/Xã hoặc Quận/Huyện (VD: Phường Hiệp Phú, Quận 7 hoặc Huyện Bình Chánh) để phân biệt giá Nội thành / Ngoại thành.",
      };
    }

    // All other provinces apply Ngoại thành / Tỉnh pricing
    return {
      ok: true,
      zone: "ngoai-thanh",
      provinceCode: selectedProvince.code,
      displayAddress,
      zoneLabel: `Ngoại thành / Tỉnh (${selectedProvince.name})`,
    };
  }

  return {
    ok: false,
    error:
      "Chưa nhận diện được tỉnh/thành. Vui lòng chọn Tỉnh/TP hoặc nhập rõ Phường/Xã, Quận/Huyện.",
  };
}
