"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CircleUser, Phone } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { canViewAdmin } from "@/lib/admin-role";
import { Button } from "@/components/ui/button";
import { usePublicContact } from "@/components/site/package-edits-provider";
import { primaryNav, supportNav } from "@/lib/data";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tel: string;
  phone: string;
  user: boolean;
  showAdmin: boolean;
};

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [MobileNav, setMobileNav] = useState<ComponentType<MobileNavProps> | null>(
    null
  );
  const { user, loading, ensureAuth } = useAuth();
  const [role, setRole] = useState<string | null>(null);
  const contactInfo = usePublicContact();
  const tel = contactInfo.phone.replace(/\s/g, "");
  const showAdmin = canViewAdmin(role);

  useEffect(() => {
    if (!user) {
      setRole(null);
      return;
    }
    let mounted = true;
    void import("@/lib/profiles").then(({ fetchOwnRole }) => {
      fetchOwnRole(user.id).then(({ data, error }) => {
        if (!mounted) return;
        setRole(error ? null : (data?.role ?? null));
      });
    });
    return () => {
      mounted = false;
    };
  }, [user]);

  const openMenu = useCallback(async () => {
    ensureAuth();
    if (!MobileNav) {
      const mod = await import("@/components/layout/site-mobile-nav");
      setMobileNav(() => mod.SiteMobileNav);
    }
    setOpen(true);
  }, [MobileNav, ensureAuth]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 shadow-[0_4px_18px_-12px_rgba(20,24,31,0.12)] backdrop-blur-md max-lg:pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-16 w-full max-w-[1264px] items-center justify-between gap-3 px-5 md:px-12">
        <Link href="/" className="mr-2 flex shrink-0 items-center lg:mr-4">
          <Image
            src="/brand/viettel-wordmark.webp"
            alt="Viettel"
            width={150}
            height={32}
            className="h-8 w-auto"
            priority={false}
          />
        </Link>

        <nav className="hidden flex-1 items-center lg:flex">
          <div className="flex items-center gap-0.5">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-brand-soft text-brand"
                    : "text-ink hover:bg-brand-soft hover:text-brand"
                )}
              >
                {item.title}
              </Link>
            ))}
          </div>

          <span aria-hidden className="mx-2 h-4 w-px bg-line" />

          <div className="flex items-center gap-0.5">
            {supportNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-2.5 py-2 text-sm transition-colors",
                  pathname === item.href
                    ? "font-medium text-brand"
                    : "text-body hover:bg-brand-soft hover:text-brand"
                )}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <Button
              nativeButton={false}
              render={<Link href={`tel:${tel}`} />}
              className="bg-brand text-white hover:bg-brand-hover"
            >
              <Phone className="size-4" />
              Gọi {contactInfo.phone}
            </Button>
          </div>

          <div
            className="hidden shrink-0 items-center md:flex"
            onFocusCapture={ensureAuth}
            onPointerEnter={ensureAuth}
          >
            {!loading && user ? (
              <AccountMenu email={user.email ?? ""} showAdmin={showAdmin} />
            ) : !loading ? (
              <Button
                nativeButton={false}
                render={<Link href="/login" />}
                variant="outline"
                className="border-line bg-white text-ink hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
                onClick={ensureAuth}
              >
                Đăng nhập
              </Button>
            ) : null}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-expanded={open}
            aria-controls="site-mobile-nav"
            className="text-ink hover:bg-brand-soft hover:text-brand active:bg-brand-soft lg:hidden"
            onClick={openMenu}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
              aria-hidden
            >
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
            <span className="sr-only">Mở menu</span>
          </Button>
          {MobileNav ? (
            <MobileNav
              open={open}
              onOpenChange={(next) => {
                if (next) ensureAuth();
                setOpen(next);
              }}
              tel={tel}
              phone={contactInfo.phone}
              user={Boolean(user)}
              showAdmin={showAdmin}
            />
          ) : null}
        </div>
      </div>
    </header>
  );
}

function AccountMenu({
  email,
  showAdmin,
}: {
  email: string;
  showAdmin: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Tài khoản"
        aria-expanded={open}
        className="size-10 rounded-md border border-line bg-white text-ink shadow-none hover:border-brand/40 hover:bg-brand-soft hover:text-brand aria-expanded:bg-white aria-expanded:text-ink"
        onClick={() => setOpen((value) => !value)}
      >
        <CircleUser className="size-5" />
      </Button>
      {open ? (
        <div className="absolute right-0 z-50 mt-2 w-56 rounded-lg border border-line bg-white p-1 shadow-lg">
          {email ? (
            <p className="truncate px-3 py-2 text-sm text-ink">{email}</p>
          ) : null}
          {showAdmin ? (
            <Link
              href="/admin"
              className="block rounded-md px-3 py-2 text-sm font-medium text-brand hover:bg-brand-soft"
              onClick={() => setOpen(false)}
            >
              Quản trị
            </Link>
          ) : null}
          <button
            type="button"
            className="block w-full rounded-md px-3 py-2 text-left text-sm text-ink hover:bg-brand-soft disabled:opacity-60"
            disabled={pending}
            onClick={async () => {
              setPending(true);
              try {
                await signOut();
                router.replace("/login");
              } finally {
                setPending(false);
              }
            }}
          >
            {pending ? "Đang thoát..." : "Đăng xuất"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
