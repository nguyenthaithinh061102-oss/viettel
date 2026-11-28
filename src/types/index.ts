export type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  status: "active" | "draft" | "archived";
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  status: "active" | "inactive";
};

export type NavItem = {
  title: string;
  href: string;
};
