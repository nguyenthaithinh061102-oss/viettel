"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  contactMessageErrorMessage,
  submitContactMessage,
} from "@/lib/contact-messages";
import {
  areas,
  getAreaBySlug,
  getPackageBySlug,
  getPackageDisplayName,
  packages,
} from "@/lib/content";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialPackage = searchParams.get("goi") ?? "";
  const initialArea = searchParams.get("khu-vuc") ?? "";

  const [packageSlug, setPackageSlug] = useState(initialPackage);
  const [areaSlug, setAreaSlug] = useState(initialArea);
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedPackage = useMemo(
    () => (packageSlug ? getPackageBySlug(packageSlug) : undefined),
    [packageSlug]
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const selectedArea = areaSlug ? getAreaBySlug(areaSlug) : undefined;

    setPending(true);
    setError(null);
    setSubmitted(false);

    try {
      const { error: submitError } = await submitContactMessage({
        name: String(data.get("name") ?? ""),
        phone: String(data.get("phone") ?? ""),
        email: String(data.get("email") ?? ""),
        packageSlug,
        packageName: selectedPackage
          ? getPackageDisplayName(selectedPackage)
          : "",
        areaSlug,
        areaName: selectedArea
          ? `${selectedArea.name} — ${selectedArea.district}`
          : "",
        message: String(data.get("message") ?? ""),
      });

      if (submitError) {
        setError(contactMessageErrorMessage(submitError));
        return;
      }

      form.reset();
      setPackageSlug("");
      setAreaSlug("");
      setSubmitted(true);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Không gửi được yêu cầu. Thử lại sau."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      {submitted ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          Đã ghi nhận yêu cầu. Chúng tôi sẽ liên hệ lại sớm.
        </p>
      ) : null}
      {error ? (
        <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="name">Họ và tên</Label>
        <Input id="name" name="name" placeholder="Nguyễn Văn A" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Số điện thoại</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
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
          placeholder="ban@email.com"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="package">Gói quan tâm</Label>
        <select
          id="package"
          name="package"
          value={packageSlug}
          onChange={(event) => setPackageSlug(event.target.value)}
          className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="">Chưa chọn</option>
          {packages.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name} — {item.price}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="area">Khu vực</Label>
        <select
          id="area"
          name="area"
          value={areaSlug}
          onChange={(event) => setAreaSlug(event.target.value)}
          className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="">Chưa chọn</option>
          {areas.map((area) => (
            <option key={area.slug} value={area.slug}>
              {area.name} — {area.district}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Nội dung</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Địa chỉ lắp đặt, thời gian thuận tiện..."
          rows={4}
        />
      </div>
      <Button
        type="submit"
        disabled={pending}
        className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
      >
        {pending ? "Đang gửi..." : "Gửi yêu cầu tư vấn"}
      </Button>
    </form>
  );
}
