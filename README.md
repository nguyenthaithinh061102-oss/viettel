# Viettel Website (Static Export)

Website demo với Next.js, TypeScript, Tailwind CSS, shadcn/ui và hiệu ứng landing (Magic UI style).

## Công nghệ

- **Next.js + TypeScript** — Framework
- **Tailwind CSS + shadcn/ui** — UI
- **Framer Motion** — Hiệu ứng landing
- **Vercel** — Deploy (sau khi push GitHub)

## Cấu trúc

```
src/
├── app/
│   ├── (user)/          # Trang chủ, giới thiệu, sản phẩm, liên hệ
│   └── admin/           # Dashboard, users, products, settings
├── components/
│   ├── ui/
│   ├── layout/
│   ├── landing/
│   └── admin/
├── features/
├── lib/
└── types/
```

## Chạy local

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Static export

`next.config.ts` đã bật `output: "export"`. Build tạo thư mục `out/`:

```bash
npm run build
```

## Deploy Vercel

1. Push code lên GitHub
2. Import repository vào Vercel
3. Mỗi lần push, Vercel tự động cập nhật

> **Lưu ý:** Static export phù hợp UI tĩnh. Admin hiện dùng dữ liệu demo. Auth, phân quyền và CRUD thật cần backend hoặc dịch vụ ngoài.
