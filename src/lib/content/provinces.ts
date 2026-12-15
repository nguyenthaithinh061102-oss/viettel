import { slugifyTitle } from "@/lib/post-body";

export type ProvinceRegion = "mien-bac" | "mien-trung" | "mien-nam";

export type Province = {
  code: string;
  name: string;
  region: ProvinceRegion;
  /** Tên tỉnh/thành cũ đã sáp nhập (để nhận diện địa chỉ người dùng còn gõ theo tên cũ). */
  formerNames?: string[];
};

/**
 * 34 đơn vị hành chính cấp tỉnh theo Nghị quyết 202/2025/QH15
 * (hiệu lực từ 12/6/2025).
 */
export const provinces: Province[] = [
  // Miền Bắc
  { code: "01", name: "Hà Nội", region: "mien-bac" },
  { code: "04", name: "Cao Bằng", region: "mien-bac" },
  {
    code: "08",
    name: "Tuyên Quang",
    region: "mien-bac",
    formerNames: ["Hà Giang"],
  },
  { code: "11", name: "Điện Biên", region: "mien-bac" },
  { code: "12", name: "Lai Châu", region: "mien-bac" },
  { code: "14", name: "Sơn La", region: "mien-bac" },
  {
    code: "15",
    name: "Lào Cai",
    region: "mien-bac",
    formerNames: ["Yên Bái"],
  },
  {
    code: "19",
    name: "Thái Nguyên",
    region: "mien-bac",
    formerNames: ["Bắc Kạn"],
  },
  { code: "20", name: "Lạng Sơn", region: "mien-bac" },
  { code: "22", name: "Quảng Ninh", region: "mien-bac" },
  {
    code: "24",
    name: "Bắc Ninh",
    region: "mien-bac",
    formerNames: ["Bắc Giang"],
  },
  {
    code: "25",
    name: "Phú Thọ",
    region: "mien-bac",
    formerNames: ["Vĩnh Phúc", "Hòa Bình"],
  },
  {
    code: "31",
    name: "Hải Phòng",
    region: "mien-bac",
    formerNames: ["Hải Dương"],
  },
  {
    code: "33",
    name: "Hưng Yên",
    region: "mien-bac",
    formerNames: ["Thái Bình"],
  },
  {
    code: "37",
    name: "Ninh Bình",
    region: "mien-bac",
    formerNames: ["Hà Nam", "Nam Định"],
  },

  // Miền Trung
  { code: "38", name: "Thanh Hóa", region: "mien-trung" },
  {
    code: "40",
    name: "Nghệ An",
    region: "mien-trung",
    formerNames: ["Vinh"],
  },
  { code: "42", name: "Hà Tĩnh", region: "mien-trung" },
  {
    code: "44",
    name: "Quảng Trị",
    region: "mien-trung",
    formerNames: ["Quảng Bình", "Đồng Hới", "Dong Hoi"],
  },
  {
    code: "46",
    name: "Huế",
    region: "mien-trung",
    formerNames: ["Thừa Thiên Huế", "Thua Thien Hue"],
  },
  {
    code: "48",
    name: "Đà Nẵng",
    region: "mien-trung",
    formerNames: ["Quảng Nam", "Hội An", "Tam Kỳ", "Tam Ky"],
  },
  {
    code: "51",
    name: "Quảng Ngãi",
    region: "mien-trung",
    formerNames: ["Kon Tum"],
  },
  {
    code: "52",
    name: "Gia Lai",
    region: "mien-trung",
    formerNames: [
      "Bình Định",
      "Pleiku",
      "Plei Ku",
      "Quy Nhơn",
      "Qui Nhơn",
      "Quy Nhon",
    ],
  },
  {
    code: "56",
    name: "Khánh Hòa",
    region: "mien-trung",
    formerNames: ["Ninh Thuận", "Nha Trang", "Phan Rang", "Tháp Chàm"],
  },
  {
    code: "66",
    name: "Đắk Lắk",
    region: "mien-trung",
    formerNames: ["Phú Yên", "Dak Lak", "Buôn Ma Thuột", "Buon Ma Thuot", "Tuy Hòa"],
  },
  {
    code: "68",
    name: "Lâm Đồng",
    region: "mien-trung",
    formerNames: [
      "Đắk Nông",
      "Bình Thuận",
      "Dak Nong",
      "Đà Lạt",
      "Da Lat",
      "Phan Thiết",
      "Phan Thiet",
      "Bảo Lộc",
    ],
  },

  // Miền Nam
  {
    code: "75",
    name: "Đồng Nai",
    region: "mien-nam",
    formerNames: ["Bình Phước"],
  },
  {
    code: "79",
    name: "Hồ Chí Minh",
    region: "mien-nam",
    formerNames: [
      "Bình Dương",
      "Bà Rịa - Vũng Tàu",
      "Bà Rịa – Vũng Tàu",
      "Bà Rịa Vũng Tàu",
      "Vũng Tàu",
      "Bà Rịa",
    ],
  },
  {
    code: "80",
    name: "Tây Ninh",
    region: "mien-nam",
    formerNames: ["Long An"],
  },
  {
    code: "82",
    name: "Đồng Tháp",
    region: "mien-nam",
    formerNames: ["Tiền Giang"],
  },
  {
    code: "86",
    name: "Vĩnh Long",
    region: "mien-nam",
    formerNames: ["Bến Tre", "Trà Vinh"],
  },
  {
    code: "91",
    name: "An Giang",
    region: "mien-nam",
    formerNames: ["Kiên Giang"],
  },
  {
    code: "92",
    name: "Cần Thơ",
    region: "mien-nam",
    formerNames: ["Hậu Giang", "Sóc Trăng"],
  },
  {
    code: "96",
    name: "Cà Mau",
    region: "mien-nam",
    formerNames: ["Bạc Liêu"],
  },
];

export function provinceByValue(value: string) {
  const clean = value.trim();
  if (!clean) return undefined;
  return (
    provinces.find((item) => item.code === clean) ??
    provinces.find((item) => slugifyTitle(item.name) === slugifyTitle(clean))
  );
}

export function provincesByRegion(region: ProvinceRegion) {
  return provinces.filter((item) => item.region === region);
}
