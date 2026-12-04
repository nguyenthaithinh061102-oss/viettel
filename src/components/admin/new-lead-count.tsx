"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { countNewContactMessages } from "@/lib/contact-messages";

const EVENT = "viettel:new-leads-changed";

let pending: Promise<number | null> | null = null;

function loadNewLeadCount() {
  if (!pending) {
    pending = countNewContactMessages()
      .then(({ count, error }) => (error ? null : (count ?? 0)))
      .finally(() => {
        pending = null;
      });
  }
  return pending;
}

export function notifyNewLeadCountChanged() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(EVENT));
}

export function useNewLeadCount() {
  const pathname = usePathname();
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      const next = await loadNewLeadCount();
      if (!mounted || next === null) return;
      setCount(next);
    }

    void load();
    window.addEventListener(EVENT, load);
    return () => {
      mounted = false;
      window.removeEventListener(EVENT, load);
    };
  }, [pathname]);

  return count;
}

export function NewLeadCount() {
  const count = useNewLeadCount();
  if (!count) return null;

  return (
    <span
      className="ml-auto inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-[#ee0033] px-1.5 text-[11px] font-semibold leading-none text-white"
      aria-label={`${count} khách đăng ký mới`}
    >
      {count}
    </span>
  );
}
