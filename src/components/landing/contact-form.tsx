"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDbPackages } from "@/components/site/package-edits-provider";
import { getPackageDisplayName, packages } from "@/lib/content";
import { provinceByValue, provinces } from "@/lib/content/provinces";
import {
  contactMessageErrorMessage,
  submitContactMessage,
} from "@/lib/contact-messages";

function DownSelect({
  id,
  value,
  placeholder,
  options,
  onChange,
}: {
  id: string;
  value: string;
  placeholder: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const selected = options.find((item) => item.value === value);

  useEffect(() => {
    setMounted(true);
  }, []);

  function place(allowScroll = false) {
    const anchor = rootRef.current;
    const menu = menuRef.current;
    if (!anchor || !menu) return;
    const menuHeight = 240;
    let rect = anchor.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    if (allowScroll && spaceBelow < menuHeight + 12) {
      window.scrollBy(0, menuHeight + 12 - spaceBelow);
      rect = anchor.getBoundingClientRect();
    }
    menu.style.left = `${rect.left}px`;
    menu.style.top = `${rect.bottom + 4}px`;
    menu.style.width = `${rect.width}px`;
  }

  useEffect(() => {
    if (!open) return;

    function onPointer(event: MouseEvent) {
      const target = event.target as Node;
      if (
        rootRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    place(true);
    const follow = () => place(false);
    window.addEventListener("resize", follow);
    window.addEventListener("scroll", follow, true);
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", follow);
      window.removeEventListener("scroll", follow, true);
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choices = [{ value: "", label: placeholder }, ...options];

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex h-8 w-full items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-2.5 text-left text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className={selected ? "truncate" : "truncate text-muted-foreground"}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
      </button>
      {open && mounted
        ? createPortal(
            <ul
              ref={(node) => {
                menuRef.current = node;
                if (!node) return;
                place(true);
              }}
              role="listbox"
              aria-labelledby={id}
              className="fixed z-50 max-h-60 overflow-y-auto rounded-lg border border-input bg-white py-1 shadow-md"
            >
              {choices.map((item) => {
                const active = item.value === value;
                return (
                  <li key={item.value || "empty"} role="presentation">
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      className={`block w-full px-2.5 py-1.5 text-left text-sm hover:bg-muted ${
                        active ? "bg-muted font-medium" : ""
                      }`}
                      onClick={() => {
                        onChange(item.value);
                        setOpen(false);
                      }}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>,
            document.body
          )
        : null}
    </div>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialPackage = searchParams.get("goi") ?? "";
  const initialArea = searchParams.get("khu-vuc") ?? "";

  const [packageSlug, setPackageSlug] = useState(initialPackage);
  const [areaSlug, setAreaSlug] = useState(
    () => provinceByValue(initialArea)?.code ?? ""
  );
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const liveInternet = useDbPackages("internet");
  const liveTv = useDbPackages("truyen-hinh");
  const liveCamera = useDbPackages("camera");

  const packageOptions = useMemo(() => {
    const live = [
      ...(liveInternet ?? []),
      ...(liveTv ?? []),
      ...(liveCamera ?? []),
    ];
    if (live.length > 0) return live;
    return packages;
  }, [liveInternet, liveTv, liveCamera]);

  const selectedPackage = packageOptions.find((item) => item.slug === packageSlug);

  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const area = provinceByValue(areaSlug);
        setPending(true);
        setError(null);
        const { error: saveError } = await submitContactMessage({
          name: String(form.get("name") ?? ""),
          phone: String(form.get("phone") ?? ""),
          email: String(form.get("email") ?? ""),
          packageSlug,
          packageName: selectedPackage
            ? getPackageDisplayName(selectedPackage)
            : "",
          areaSlug,
          areaName: area?.name ?? "",
          address: String(form.get("address") ?? ""),
          message: String(form.get("message") ?? ""),
        });
        setPending(false);
        if (saveError) {
          setError(contactMessageErrorMessage(saveError));
          return;
        }
        setSubmitted(true);
      }}
    >
      {submitted ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          Đã gửi yêu cầu. Tư vấn viên sẽ liên hệ lại sớm.
          {selectedPackage
            ? ` Gói quan tâm: ${getPackageDisplayName(selectedPackage)}.`
            : ""}
        </p>
      ) : null}
      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="name">Họ và tên</Label>
        <Input id="name" name="name" autoComplete="name" placeholder="Nguyễn Văn A" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Số điện thoại</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="09xx xxx xxx"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="ban@email.com"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="package">Gói quan tâm</Label>
        <DownSelect
          id="package"
          value={packageSlug}
          placeholder="Chưa chọn"
          options={packageOptions.map((item) => ({
            value: item.slug,
            label: `${getPackageDisplayName(item)} - ${item.price}`,
          }))}
          onChange={setPackageSlug}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="area">Khu vực</Label>
        <DownSelect
          id="area"
          value={areaSlug}
          placeholder="Chưa chọn"
          options={provinces.map((area) => ({
            value: area.code,
            label: area.name,
          }))}
          onChange={setAreaSlug}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="address">Địa chỉ chi tiết</Label>
        <Input
          id="address"
          name="address"
          placeholder="Số nhà, tên đường, phường/xã"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Nội dung</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Thời gian thuận tiện, ghi chú thêm..."
          rows={4}
        />
      </div>
      <Button
        type="submit"
        className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
        disabled={pending || submitted}
      >
        {pending ? "Đang gửi..." : "Gửi yêu cầu tư vấn"}
      </Button>
    </form>
  );
}
