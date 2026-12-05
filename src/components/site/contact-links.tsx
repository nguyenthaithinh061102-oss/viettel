"use client";

import Link from "next/link";
import { usePublicContact } from "@/components/site/package-edits-provider";
import { Button } from "@/components/ui/button";

export function ContactLinks() {
  const contact = usePublicContact();
  const tel = contact.phone.replace(/\s/g, "");

  return (
    <>
      <p>
        <span className="text-muted-foreground">Hotline: </span>
        <a href={`tel:${tel}`} className="font-medium underline">
          {contact.phone}
        </a>
      </p>
      <p>
        <span className="text-muted-foreground">Zalo: </span>
        <a
          href={`https://zalo.me/${contact.zalo}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium underline"
        >
          {contact.zalo}
        </a>
      </p>
      {contact.email ? (
        <p>
          <span className="text-muted-foreground">Email: </span>
          <a href={`mailto:${contact.email}`} className="font-medium underline">
            {contact.email}
          </a>
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2 pt-2">
        <Button
          nativeButton={false}
          render={<Link href={`tel:${tel}`} />}
          className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
        >
          Gọi ngay
        </Button>
        <Button
          nativeButton={false}
          render={
            <Link
              href={`https://zalo.me/${contact.zalo}`}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          variant="outline"
        >
          Chat Zalo
        </Button>
      </div>
    </>
  );
}
