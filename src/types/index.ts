export type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  status: "dang-ban" | "nhap" | "luu-tru";
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: "quan-tri-vien" | "quan-tri-xem" | "bien-tap-vien" | "nguoi-xem";
  status: "hoat-dong" | "tam-khoa";
  createdAt: string;
  updatedAt: string;
};

export type LeadStatus = "moi" | "da-lien-he";

export type Lead = {
  id: string;
  name: string;
  phone: string;
  email: string;
  packageName: string;
  areaName: string;
  note: string;
  submittedAt: string;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
};

export type AdminPromoGroup =
  | "wifi-6"
  | "wifi-7"
  | "doanh-nghiep"
  | "truyen-hinh"
  | "camera"
  | "cam-bien-khoi";

export type AdminPromo = {
  id: string;
  title: string;
  description: string;
  group: AdminPromoGroup;
  imageUrl: string;
  content?: string;
  createdAt: string;
  updatedAt: string;
};

export type NavItem = {
  title: string;
  href: string;
};

/** Danh mục / loại dùng chung trong admin forms & filters */
export type AdminTypeDomain =
  | "product-category"
  | "product-status"
  | "package-category"
  | "post-category"
  | "promo-group"
  | "lead-status"
  | "user-role"
  | "user-status";

export type AdminType = {
  id: string;
  domain: AdminTypeDomain;
  value: string;
  label: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};
