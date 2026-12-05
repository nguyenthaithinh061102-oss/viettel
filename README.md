# Viettel Website

Website dịch vụ Viettel: Internet, Truyền hình, Camera, khu vực, tin tức/hỏi đáp và tư vấn lắp đặt.

**Tài liệu dựng UI / panel / page:** [`docs/LIBRARIES_AND_UI_GUIDE.md`](./docs/LIBRARIES_AND_UI_GUIDE.md)

## Công nghệ

- **Next.js + TypeScript** - Framework (SSG trên Vercel)
- **Tailwind CSS + shadcn/ui** - UI
- **Framer Motion** - Hiệu ứng landing
- **Supabase Auth** - Đăng ký / đăng nhập (client-side)
- **Vercel** - Deploy

## Trang public

| Route | Nội dung |
|---|---|
| `/` | Trang chủ |
| `/internet`, `/truyen-hinh`, `/camera` | Danh sách gói theo nhóm |
| `/goi-cuoc/[slug]` | Chi tiết gói cước |
| `/khu-vuc`, `/khu-vuc/[slug]` | Dịch vụ theo khu vực (SEO địa phương) |
| `/tin-tuc`, `/tin-tuc/[slug]` | Tin tức & hỏi đáp |
| `/lien-he` | Giới thiệu + form tư vấn |

Nội dung sửa tại `src/lib/content/` (`packages.ts`, `areas.ts`, `posts.ts`, `faqs.ts`, `contact.ts`).

## Chạy local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Deploy (Vercel)

Repo có `vercel.json` (framework Next.js). Trên dashboard:

1. **Framework Preset:** Next.js  
2. **Output Directory:** tắt Override (không dùng `out`)  
3. Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`  
4. Production Site URL ví dụ: `https://www.lapdatwifiviettelgiare.com`

## Authentication (Supabase)

Routes: `/login`, `/register`, `/forgot-password`, `/reset-password`, `/auth/callback`, `/dashboard`.

1. Copy `.env.example` → `.env.local`
2. Supabase → Authentication → Sign In / Providers → cấu hình Email / Confirm email
3. URL Configuration: Site URL + Redirect URLs tới `/auth/callback`
4. Vercel: thêm `NEXT_PUBLIC_*`

> AuthGuard chỉ bảo vệ UI client. Dữ liệu nhạy cảm cần RLS trên Supabase.
