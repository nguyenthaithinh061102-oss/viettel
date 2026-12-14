import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import { processSteps } from "@/lib/content/landing";

export function ProcessSteps() {
  return (
    <SectionShell
      id="quy-trinh"
      tone="white"
      title="Quy trình lắp đặt"
      description="Tiếp nhận → khảo sát hạ tầng → báo giá & hợp đồng → lắp đặt, nghiệm thu."
    >
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, index) => (
          <li key={step.step} className="h-full border-t-2 border-brand pt-4">
            <BlurFade delay={0.06 * (index + 1)}>
              <p className="text-xs font-semibold tracking-wider text-brand uppercase">
                Bước {step.step}
              </p>
              <h3 className="mt-2 text-base font-semibold text-ink sm:text-lg">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {step.description}
              </p>
            </BlurFade>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
