"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="name">Họ và tên</Label>
        <Input id="name" name="name" placeholder="Nguyễn Văn A" />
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
        <Label htmlFor="phone">Số điện thoại</Label>
        <Input id="phone" name="phone" placeholder="09xx xxx xxx" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Nội dung</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tôi muốn tư vấn gói Fiber..."
          rows={4}
        />
      </div>
      <Button
        type="submit"
        className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
      >
        Gửi liên hệ
      </Button>
    </form>
  );
}
