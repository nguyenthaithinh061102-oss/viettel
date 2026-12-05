# Hướng dẫn thư viện & dựng UI

Tài liệu này mô tả các thư viện đã tích hợp trong repo và cách dùng chúng để dựng **page**, **panel**, **form**, **dashboard**.

Mục tiêu: khi cần làm tính năng UI mới, mở file này và chọn đúng thư viện / component / pattern có sẵn - tránh thêm stack trùng lặp.

---

## 1. Tóm tắt stack

| Thư viện | Vai trò trong repo | Khi nào dùng |
|---|---|---|
| **Next.js 16 (App Router) + TypeScript** | Framework, routing, pages | Mọi page/route mới |
| **React 19** | UI runtime | Component, hooks |
| **Tailwind CSS 4** | Styling utility | Layout, spacing, màu, responsive |
| **shadcn/ui (style `base-nova`)** | Component UI gốc | Button, Card, Input, Table, Sheet… |
| **@base-ui/react** | Primitive dưới shadcn | Không import trực tiếp trừ khi cần API đặc biệt |
| **lucide-react** | Icon | Icon trong sidebar, button, card |
| **framer-motion** | Animation | Landing, fade/slide khi scroll |
| **class-variance-authority (cva)** | Variant class | Tạo variant cho component custom |
| **cn** (`@/lib/utils`) | Merge className | Kết hợp Tailwind class có điều kiện |
| **@supabase/supabase-js** | Auth + API client | Login, session, dữ liệu (kèm RLS) |
| **tw-animate-css** | Animation CSS helper | Đã gắn qua shadcn/`globals.css` |

### Ràng buộc quan trọng

- Project dùng **Static Export**: `output: "export"` trong `next.config.ts`.
- **Không dùng**: Middleware auth, Server Actions, Route Handlers động, server-only session.
- Auth UI chạy **client-side** với Supabase SDK.
- `AuthGuard` chỉ bảo vệ UI - **không** thay bảo mật server. Dữ liệu nhạy cảm cần **RLS** trên Supabase.

---

## 2. Cấu trúc thư mục (đặt file đúng chỗ)

```
src/
├── app/
│   ├── (user)/          # Public: /, /internet, /truyen-hinh, /camera,
│   │                    # /goi-cuoc/[slug], /khu-vuc, /tin-tuc, /lien-he, /dashboard
│   ├── (auth)/          # Login / register / forgot / reset
│   ├── auth/callback/   # Callback Supabase
│   └── admin/           # Admin panel demo
├── components/
│   ├── ui/              # shadcn primitives
│   ├── site/            # PackageCard, PageHero, FaqAccordion, ContactCta…
│   ├── layout/          # Header, footer, admin sidebar
│   ├── landing/         # Hero, FeatureGrid, BlurFade
│   ├── auth/            # Auth forms + AuthGuard
│   └── admin/           # Widget admin demo
├── lib/
│   ├── content/         # Dữ liệu tĩnh: packages, areas, posts, faqs, contact
│   ├── supabase/        # Supabase browser client
│   └── data.ts          # Nav + dữ liệu admin demo
└── types/
```

### Quy ước đặt code

| Loại | Đặt ở đâu |
|---|---|
| Page route | `src/app/.../page.tsx` |
| Layout theo nhóm route | `src/app/(group)/layout.tsx` |
| Component UI thuần (shadcn) | `src/components/ui/` |
| Component marketing / gói cước | `src/components/site/` |
| Nội dung tĩnh (gói, khu vực, tin) | `src/lib/content/` |
| Form / panel theo domain | `src/components/<domain>/` |
| Client gọi Supabase | `src/lib/supabase/` |
| Types dùng chung | `src/types/` |

### Thêm gói cước / khu vực mới

1. Sửa file tương ứng trong `src/lib/content/` (`packages.ts`, `areas.ts`, `posts.ts`, `faqs.ts`, `contact.ts`).
2. Route động (`/goi-cuoc/[slug]`, `/khu-vuc/[slug]`, `/tin-tuc/[slug]`) dùng `generateStaticParams` - chỉ cần thêm object mới vào mảng, rồi `npm run build`.
3. Không cần tạo file page mới cho từng slug.

---

## 3. Chi tiết từng thư viện

### 3.1 Next.js App Router

**Package:** `next`

**Dùng để:** tạo route, metadata, layout lồng nhau.

**Pattern page mới (public):**

```tsx
// src/app/(user)/bao-cao/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Báo cáo",
};

export default function BaoCaoPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Báo cáo</h1>
    </div>
  );
}
```

**Pattern page cần interactive (form, auth, state):** tách phần `"use client"` ra component riêng; page giữ Server Component nếu có thể.

**Route groups hiện có:**

| Group | URL prefix | Layout |
|---|---|---|
| `(user)` | `/`, `/gioi-thieu`, `/san-pham`, `/lien-he`, `/dashboard` | Header + Footer |
| `(auth)` | `/login`, `/register`, `/forgot-password`, `/reset-password` | Auth shell tối |
| `admin` | `/admin/*` | Sidebar admin |
| `auth/callback` | `/auth/callback` | Tối giản, client-only |

**Static export checklist khi thêm page:**

1. Không dùng dynamic server features.
2. Không cần `generateStaticParams` nếu không có dynamic segment `[id]`.
3. Nếu dùng `useSearchParams`, bọc `Suspense`.
4. Chạy `npm run build` - route phải xuất hiện trong danh sách static.

---

### 3.2 Tailwind CSS 4

**Package:** `tailwindcss`, `@tailwindcss/turbopack`

**Cấu hình màu / theme:** `src/app/globals.css` (`:root`, `@theme inline`).

**Brand color dùng trong repo:** `#ee0033` (Viettel red), nền dark landing `#0b1220`.

**Pattern layout panel:**

```tsx
<div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10 sm:px-6">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <h1 className="text-2xl font-semibold tracking-tight">Tiêu đề panel</h1>
    {/* actions */}
  </div>
  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
    {/* cards */}
  </div>
</div>
```

**Responsive nhanh:**

- Mobile-first: class mặc định cho mobile, thêm `sm:`, `md:`, `lg:`.
- Grid panel: `grid gap-4 sm:grid-cols-2 xl:grid-cols-4`.

**Token semantic (ưu tiên hơn hardcode màu khi làm form/admin):**

- `bg-background`, `text-foreground`
- `bg-muted`, `text-muted-foreground`
- `bg-primary`, `text-primary-foreground`
- `border-border`, `ring-ring`

---

### 3.3 shadcn/ui + Base UI

**Cài sẵn:** style `base-nova`, icon `lucide`, alias `@/components/ui`.

**Components đã có trong repo:**

| Component | File | Dùng cho |
|---|---|---|
| `Button` | `ui/button.tsx` | CTA, submit, link-as-button |
| `Card` (+ Header/Title/Description/Content/Footer) | `ui/card.tsx` | Panel, widget, form shell |
| `Input` | `ui/input.tsx` | Text/email/password |
| `Textarea` | `ui/textarea.tsx` | Nội dung dài |
| `Label` | `ui/label.tsx` | Label form (a11y) |
| `Badge` | `ui/badge.tsx` | Trạng thái, tag |
| `Alert` | `ui/alert.tsx` | Success/error message |
| `Skeleton` | `ui/skeleton.tsx` | Loading placeholder |
| `Separator` | `ui/separator.tsx` | Divider |
| `Table` | `ui/table.tsx` | Danh sách admin |
| `Sheet` | `ui/sheet.tsx` | Drawer mobile / menu |

**Thêm component shadcn mới:**

```bash
npx shadcn@latest add dialog select dropdown-menu checkbox switch tabs -y
```

File sẽ xuất hiện trong `src/components/ui/`. Không copy tay từ docs cũ (Radix) - repo này dùng **Base UI** primitives.

#### Button đặc biệt (quan trọng)

shadcn `base-nova` dùng Base UI. Khi `Button` render thành `Link` (`<a>`), **bắt buộc** `nativeButton={false}`:

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

<Button
  nativeButton={false}
  render={<Link href="/dashboard" />}
  className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
>
  Vào dashboard
</Button>
```

Nếu không, console sẽ báo lỗi `nativeButton` / accessibility.

#### Card panel mẫu

```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ReportPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Báo cáo tháng</CardTitle>
        <CardDescription>Tổng quan số liệu demo.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">Nội dung panel…</p>
        <Button>Xuất báo cáo</Button>
      </CardContent>
    </Card>
  );
}
```

#### Form mẫu (shadcn)

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function SimpleForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setPending(true);
        // gọi API / Supabase
        setPending(false);
      }}
    >
      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Lỗi</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="title">Tiêu đề</Label>
        <Input id="title" name="title" disabled={pending} />
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? "Đang lưu..." : "Lưu"}
      </Button>
    </form>
  );
}
```

Tham khảo form thật trong repo: `src/components/auth/*-form.tsx`, `src/components/landing/contact-form.tsx`.

#### Table admin mẫu

Xem: `src/components/admin/users-table.tsx`, `products-table.tsx`.

Pattern:

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
```

#### Sheet (mobile drawer)

Xem: `src/components/layout/site-header.tsx`, `admin-mobile-nav.tsx`.

Dùng khi cần menu/panel trượt trên mobile thay vì sidebar cố định.

---

### 3.4 lucide-react (Icons)

**Package:** `lucide-react`

```tsx
import { LayoutDashboard, Package, Users, Settings } from "lucide-react";

<Users className="size-4 text-muted-foreground" />
```

**Quy ước size trong repo:** `size-4` (16px) cho nav/table, `size-5` cho feature card.

Tìm icon: https://lucide.dev/icons

---

### 3.5 framer-motion + BlurFade (Magic UI style)

**Package:** `framer-motion`

**Component có sẵn:** `src/components/landing/blur-fade.tsx`

Dùng cho landing / section xuất hiện khi scroll:

```tsx
import { BlurFade } from "@/components/landing/blur-fade";

<BlurFade delay={0.1}>
  <h2 className="text-3xl font-semibold">Tiêu đề section</h2>
</BlurFade>
```

**Khi nào dùng motion:**

- Landing, marketing sections, hero.
- Không lạm dụng trong form/admin dày dữ liệu.

**Tự viết motion đơn giản:**

```tsx
"use client";
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
  ...
</motion.div>
```

---

### 3.6 `cn` + `cva`

**Merge class:**

```tsx
import { cn } from "@/lib/utils";

<div className={cn("rounded-md px-3 py-2", active && "bg-muted font-medium")} />
```

**Tạo variant (khi custom component lớn):** dùng `class-variance-authority` giống `button.tsx`.

---

### 3.7 Supabase Auth / Client

**Package:** `@supabase/supabase-js`

**Client singleton:** `src/lib/supabase/client.ts`

```tsx
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const supabase = createSupabaseBrowserClient();
```

**Env (không commit secret):**

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`NEXT_PUBLIC_SITE_URL` = URL website của bạn (local hoặc domain Vercel), **không** lấy từ Supabase Dashboard.

**Auth state:**

```tsx
"use client";
import { useAuth } from "@/components/auth/auth-provider";

const { user, session, loading, signOut, configError } = useAuth();
```

**Bảo vệ page/panel:**

```tsx
import { AuthGuard } from "@/components/auth/auth-guard";

export default function PrivatePage() {
  return (
    <AuthGuard>
      {/* nội dung chỉ hiện khi đã login */}
    </AuthGuard>
  );
}
```

**Component auth sẵn dùng:**

| Component | Mục đích |
|---|---|
| `AuthProvider` | Session + `onAuthStateChange` (đã wrap ở root) |
| `useAuth` | Hook lấy user/session |
| `AuthGuard` | Redirect `/login` nếu chưa login |
| `LoginForm` / `RegisterForm` | Auth forms |
| `ForgotPasswordForm` / `ResetPasswordForm` | Reset flow |
| `LogoutButton` | Đăng xuất |
| `UserProfile` | Hiển thị thông tin user |
| `AuthCard` | Card shell cho trang auth |

**Gọi dữ liệu (sau này):** dùng `supabase.from('table').select()` **chỉ khi đã có RLS**. Tham khảo SQL mẫu: `supabase/migrations/001_profiles_rls.sql`.

---

## 4. Playbook: dựng một Page mới

### A. Page marketing / nội dung (public)

1. Tạo `src/app/(user)/ten-trang/page.tsx`.
2. Dùng layout `(user)` sẵn (header/footer).
3. Style bằng Tailwind + `Card` / `Button` / `BlurFade` nếu cần.
4. Thêm link vào `src/lib/data.ts` → `userNav` nếu muốn hiện trên menu.

### B. Page auth

1. Đặt trong `src/app/(auth)/...` để dùng layout auth.
2. Tái sử dụng `AuthCard` + form trong `components/auth`.
3. Không nhét header marketing trừ khi chủ đích.

### C. Page user đã login

1. Tạo dưới `src/app/(user)/...`.
2. Bọc nội dung bằng `AuthGuard`.
3. Dùng `useAuth` / `UserProfile` / `LogoutButton` khi cần.

### D. Admin panel / trang quản trị

1. Tạo `src/app/admin/ten-trang/page.tsx` (layout sidebar sẵn).
2. Widget đặt ở `src/components/admin/`.
3. Pattern tham khảo:
   - Stats: `stat-cards.tsx`
   - Danh sách: `users-table.tsx`, `products-table.tsx`
   - Settings form: `admin/settings/page.tsx`
4. Thêm mục vào `adminNav` trong `src/lib/data.ts` + icon trong `admin-sidebar.tsx`.

> Admin hiện là **UI demo**. Nếu gắn dữ liệu thật + phân quyền: dùng Supabase + RLS; không tin client-only guard.

---

## 5. Playbook: dựng một Panel / Widget

### Panel thống kê

Reuse pattern `StatCards`:

```tsx
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

<Card>
  <CardHeader className="flex flex-row items-start justify-between">
    <div>
      <CardDescription>Doanh thu</CardDescription>
      <CardTitle className="mt-1 text-2xl">2.4 tỷ</CardTitle>
    </div>
    <TrendingUp className="size-4 text-muted-foreground" />
  </CardHeader>
</Card>
```

### Panel danh sách + CTA

```tsx
<div className="flex items-center justify-between gap-3">
  <div>
    <h2 className="text-xl font-semibold">Sản phẩm</h2>
    <p className="text-sm text-muted-foreground">Quản lý danh mục</p>
  </div>
  <Button className="bg-[#ee0033] text-white hover:bg-[#d4002d]">
    Thêm mới
  </Button>
</div>
{/* Table hoặc grid Card */}
```

### Panel loading

```tsx
import { Skeleton } from "@/components/ui/skeleton";

<div className="space-y-3">
  <Skeleton className="h-8 w-48" />
  <Skeleton className="h-24 w-full" />
</div>
```

### Panel lỗi / thông báo

```tsx
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

<Alert variant="destructive">
  <AlertTitle>Thất bại</AlertTitle>
  <AlertDescription>Không tải được dữ liệu.</AlertDescription>
</Alert>
```

---

## 6. Checklist trước khi merge tính năng UI

- [ ] Component đặt đúng thư mục (`ui` / `layout` / domain).
- [ ] Prefer shadcn có sẵn trước khi tự viết HTML thuần.
- [ ] `"use client"` chỉ khi thật sự cần (hooks, browser API, event).
- [ ] `Button` + `Link` có `nativeButton={false}`.
- [ ] Form có `Label`, disabled khi pending, hiện error rõ.
- [ ] Page private có `AuthGuard` (hiểu rõ đây là client guard).
- [ ] Không hardcode secret; chỉ dùng `NEXT_PUBLIC_*`.
- [ ] `npm run lint` + `npm run build` pass (static export còn hoạt động).

---

## 7. Lệnh thường dùng

```bash
# Dev
npm run dev

# Lint / typecheck / static build
npm run lint
npx tsc --noEmit
npm run build

# Thêm shadcn component
npx shadcn@latest add <component-name> -y
```

---

## 8. Map “muốn làm X → dùng gì”

| Muốn làm | Dùng |
|---|---|
| Trang chủ dịch vụ | `Hero`, `ServiceTiles`, `PromoBanner`, `PackageGrid`, `AreaList`, `FaqAccordion` |
| Trang Internet / TV / Camera | `PageHero` + `PackageGrid` + `FaqAccordion` + `ContactCta` |
| Chi tiết gói cước | `PackageDetail`, dữ liệu `lib/content/packages.ts` |
| SEO khu vực | `lib/content/areas.ts` + `/khu-vuc/[slug]` |
| Tin tức / FAQ | `NewsTabs`, `PostCard`, `FaqAccordion` (`ui/accordion`, `ui/tabs`) |
| Form tư vấn | `ContactForm` (`?goi=`, `?khu-vuc=`), `ContactCta`, `FloatingContact` |
| Trang đăng nhập / đăng ký | `components/auth/*`, `(auth)` layout, Supabase |
| Dashboard user | `AuthGuard`, `UserProfile`, `Card`, `LogoutButton` |
| Admin list CRUD UI | `admin` layout, `Table`, `Badge`, `Button`, `Sheet` |
| Icon | `lucide-react` |
| Animation nhẹ | `BlurFade` / `framer-motion` |
| Class có điều kiện | `cn()` từ `@/lib/utils` |

---

## 9. File tham chiếu nhanh trong repo

| Mục đích | File |
|---|---|
| Config Next + static export | `next.config.ts` |
| Theme / CSS variables | `src/app/globals.css` |
| shadcn config | `components.json` |
| Supabase client | `src/lib/supabase/client.ts` |
| Auth provider | `src/components/auth/auth-provider.tsx` |
| Header + auth CTA | `src/components/layout/site-header.tsx` |
| Admin shell | `src/app/admin/layout.tsx` |
| Nav data | `src/lib/data.ts` |
| RLS mẫu | `supabase/migrations/001_profiles_rls.sql` |
| Env mẫu | `.env.example` |

---

*Cập nhật tài liệu này khi thêm thư viện hoặc component UI mới vào repo.*
