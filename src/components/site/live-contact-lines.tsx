"use client";

import Link from "next/link";
import { useSiteSettings } from "@/components/site/package-edits-provider";
import { Button } from "@/components/ui/button";

export function LiveContactLines() {
  const settings = useSiteSettings();
  const tel = settings.phone.replace(/\s/g, "");
  const zalo = settings.zalo.replace(/\s/g, "");

  return (
    <>
      <p>
        <span className="text-muted-foreground">Hotline: </span>
        <a href={`tel:${tel}`} className="font-medium underline">
          {settings.phone}
        </a>
      </p>
      {zalo ? (
        <p>
          <span className="text-muted-foreground">Zalo: </span>
          <a
            href={`https://zalo.me/${zalo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline"
          >
            {settings.zalo}
          </a>
        </p>
      ) : null}
      {settings.email ? (
        <p>
          <span className="text-muted-foreground">Email: </span>
          <a href={`mailto:${settings.email}`} className="font-medium underline">
            {settings.email}
          </a>
        </p>
      ) : null}
      {settings.address ? (
        <p>
          <span className="text-muted-foreground">Địa chỉ: </span>
          <span className="font-medium">{settings.address}</span>
        </p>
      ) : null}
    </>
  );
}

export function LiveContactActions() {
  const settings = useSiteSettings();
  const tel = settings.phone.replace(/\s/g, "");
  const zalo = settings.zalo.replace(/\s/g, "");

  return (
    <div className="flex flex-wrap gap-2 pt-2">
      <Button
        nativeButton={false}
        render={<Link href={`tel:${tel}`} />}
        className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
      >
        Gọi ngay
      </Button>
      {zalo ? (
        <Button
          nativeButton={false}
          render={
            <Link
              href={`https://zalo.me/${zalo}`}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          variant="outline"
        >
          Chat Zalo
        </Button>
      ) : null}
    </div>
  );
}
