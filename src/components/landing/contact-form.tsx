"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  contactMessageErrorMessage,
  submitContactMessage,
} from "@/lib/contact-messages";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setPending(true);
        setError(null);
        const { error: saveError } = await submitContactMessage({
          name: String(form.get("name") ?? ""),
          phone: String(form.get("phone") ?? ""),
          email: "",
          packageSlug: "",
          packageName: "",
          areaSlug: "",
          areaName: "",
          address: "",
          message: "",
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
        </p>
      ) : null}
      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="name">Họ và tên</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Nguyễn Văn A"
          required
        />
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
