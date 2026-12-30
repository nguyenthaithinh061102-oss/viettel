"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { postCategories } from "@/lib/content/post-categories";
import type { PostCategory } from "@/lib/content/types";
import { cn } from "@/lib/utils";

/** Always open beside the posts on desktop, collapsible above them on phones. */
export function NewsCategoryMenu({ active }: { active?: PostCategory }) {
  const [open, setOpen] = useState(false);
  const Icon = open ? X : Menu;

  return (
    <nav aria-label="Danh mục tin tức">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="news-category-list"
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-12 w-full items-center justify-between rounded-lg bg-brand px-4 text-base font-bold text-white uppercase lg:hidden"
      >
        Tin tức
        <Icon className="size-6" aria-hidden />
      </button>
      <p className="hidden min-h-12 items-center rounded-lg bg-brand px-4 text-base font-bold text-white uppercase lg:flex">
        Tin tức
      </p>
      <ul
        id="news-category-list"
        className={cn("divide-y divide-line lg:block", !open && "hidden")}
      >
        {postCategories.map((item) => (
          <li key={item.slug}>
            <Link
              href={item.href}
              aria-current={item.slug === active ? "page" : undefined}
              className={cn(
                "flex min-h-12 items-center px-4 py-2.5 text-sm leading-snug font-medium uppercase transition-colors hover:text-brand",
                item.slug === active ? "text-brand" : "text-ink"
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
