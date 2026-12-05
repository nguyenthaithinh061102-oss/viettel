import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import { whyUsPoints } from "@/lib/content/landing";

export function WhyUs() {
  return (
    <SectionShell
      id="vi-sao"
      tone="muted"
      title="Cam kết khi đăng ký"
      description="Lịch lắp sau khảo sát, hỗ trợ sau bàn giao, điều kiện gói trao đổi trước khi ký."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {whyUsPoints.map((point, index) => (
          <BlurFade key={point.title} delay={0.06 * (index + 1)}>
            <div className="h-full rounded-2xl border border-line bg-white p-5 sm:p-6">
              <p className="text-base font-semibold text-ink">{point.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {point.description}
              </p>
            </div>
          </BlurFade>
        ))}
      </div>
    </SectionShell>
  );
}
