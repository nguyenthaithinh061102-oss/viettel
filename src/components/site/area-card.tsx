import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { Area } from "@/lib/content";

type AreaCardProps = {
  area: Area;
};

export function AreaCard({ area }: AreaCardProps) {
  return (
    <Link
      href={`/khu-vuc/${area.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-[#0b1220]/8 bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#ee0033]/35 hover:shadow-[0_14px_36px_-24px_rgba(238,0,51,0.4)] sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-9 items-center justify-center rounded-xl bg-[#ee0033]/10 text-[#ee0033] transition group-hover:bg-[#ee0033] group-hover:text-white">
          <MapPin className="size-4" />
        </span>
        <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-[#ee0033]" />
      </div>
      <p className="mt-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {area.district}
      </p>
      <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#0b1220]">
        {area.name}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
        {area.intro}
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        {area.wards.slice(0, 3).join(", ")}
        {area.wards.length > 3 ? "…" : ""}
      </p>
      <p className="mt-auto pt-4 text-sm font-semibold text-[#ee0033]">
        Xem khu vực
      </p>
    </Link>
  );
}
